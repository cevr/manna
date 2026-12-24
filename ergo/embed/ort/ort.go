// Package ort runs one ONNX model through onnxruntime's C API, without cgo:
// purego loads the shared library and calls it, so a CGO_ENABLED=0 build (the
// Ergo Go route's) works. onnxruntime exports one function, OrtGetApiBase;
// every other call is a member of the OrtApi struct it returns, addressed here
// by position. The struct only grows at its end, so a position holds for every
// release from the version asked for on.
package ort

import (
	"errors"
	"fmt"
	"runtime"
	"unsafe"

	"github.com/ebitengine/purego"
)

// apiVersion is the ORT_API_VERSION the positions below are read at.
const apiVersion = 16

// Positions of the members of OrtApi (onnxruntime_c_api.h).
const (
	getErrorMessage                  = 2
	createEnv                        = 3
	createSession                    = 7
	run                              = 9
	createSessionOptions             = 10
	setSessionGraphOptimizationLevel = 23
	setIntraOpNumThreads             = 24
	setInterOpNumThreads             = 25
	createTensorWithDataAsOrtValue   = 49
	getTensorMutableData             = 51
	getTensorShapeElementCount       = 64
	getTensorTypeAndShape            = 65
	createCpuMemoryInfo              = 69
	releaseEnv                       = 92
	releaseStatus                    = 93
	releaseMemoryInfo                = 94
	releaseSession                   = 95
	releaseValue                     = 96
	releaseTensorTypeAndShapeInfo    = 99
	releaseSessionOptions            = 100
	apiMembers                       = 101
)

// Values of the C enums the calls take.
const (
	logWarning         = 2
	optimizeAll        = 99
	tensorInt64        = 7
	arenaAllocator     = 1
	memTypeDefault     = 0
	interOpThreadCount = 1
)

// Session is a loaded model. One goroutine uses it at a time.
type Session struct {
	api     *[apiMembers]uintptr
	env     uintptr
	memory  uintptr
	session uintptr
}

// Open loads the onnxruntime shared library at library and the model at model,
// run on threads CPU threads (0: as many as onnxruntime chooses).
func Open(library, model string, threads int) (*Session, error) {
	handle, err := purego.Dlopen(library, purego.RTLD_NOW|purego.RTLD_LOCAL)
	if err != nil {
		return nil, err
	}
	getBase, err := purego.Dlsym(handle, "OrtGetApiBase")
	if err != nil {
		return nil, err
	}
	base, _, _ := purego.SyscallN(getBase)
	// OrtApiBase's first member is GetApi(version).
	getAPI := **(**uintptr)(unsafe.Pointer(&base))
	table, _, _ := purego.SyscallN(getAPI, apiVersion)
	if table == 0 {
		return nil, fmt.Errorf("%s does not offer onnxruntime API version %d", library, apiVersion)
	}
	s := &Session{api: *(**[apiMembers]uintptr)(unsafe.Pointer(&table))}
	if err := s.load(model, threads); err != nil {
		s.Shutdown()
		return nil, err
	}
	return s, nil
}

func (s *Session) load(model string, threads int) error {
	var mem pinned
	defer mem.release()
	if err := s.try(createEnv, logWarning, mem.text("manna"), mem.word(&s.env)); err != nil {
		return err
	}
	if err := s.try(createCpuMemoryInfo, arenaAllocator, memTypeDefault, mem.word(&s.memory)); err != nil {
		return err
	}
	options := new(uintptr)
	if err := s.try(createSessionOptions, mem.word(options)); err != nil {
		return err
	}
	defer s.call(releaseSessionOptions, *options)
	if err := s.try(setSessionGraphOptimizationLevel, *options, optimizeAll); err != nil {
		return err
	}
	if threads > 0 {
		if err := s.try(setIntraOpNumThreads, *options, uintptr(threads)); err != nil {
			return err
		}
		if err := s.try(setInterOpNumThreads, *options, interOpThreadCount); err != nil {
			return err
		}
	}
	return s.try(createSession, s.env, mem.text(model), *options, mem.word(&s.session))
}

// Run feeds the model a batch of rows token rows of one length (ids and mask,
// row after row) and answers its output named output, row after row.
func (s *Session) Run(rows int, ids, mask []int64, output string) ([]float32, error) {
	if rows <= 0 || len(ids) == 0 || len(ids) != len(mask) || len(ids)%rows != 0 {
		return nil, fmt.Errorf("a batch of %d rows cannot hold %d ids and %d mask values", rows, len(ids), len(mask))
	}
	if s.session == 0 {
		return nil, errors.New("the session is shut down")
	}
	var mem pinned
	defer mem.release()
	shape := mem.words([]uintptr{uintptr(rows), uintptr(len(ids) / rows)})
	inputs := make([]uintptr, 2)
	defer func() {
		for _, value := range inputs {
			if value != 0 {
				s.call(releaseValue, value)
			}
		}
	}()
	for at, data := range [][]int64{ids, mask} {
		mem.pins.Pin(&data[0])
		if err := s.try(createTensorWithDataAsOrtValue, s.memory,
			uintptr(unsafe.Pointer(&data[0])), uintptr(len(data)*8),
			shape, 2, tensorInt64, mem.word(&inputs[at])); err != nil {
			return nil, err
		}
	}
	inputNames := mem.words([]uintptr{mem.text("input_ids"), mem.text("attention_mask")})
	outputNames := mem.words([]uintptr{mem.text(output)})
	value := new(uintptr)
	if err := s.try(run, s.session, 0,
		inputNames, mem.words(inputs), uintptr(len(inputs)),
		outputNames, 1, mem.word(value)); err != nil {
		return nil, err
	}
	defer s.call(releaseValue, *value)
	return s.floats(*value)
}

// floats copies a float tensor's data out of onnxruntime's memory.
func (s *Session) floats(value uintptr) ([]float32, error) {
	var mem pinned
	defer mem.release()
	info, count, data := new(uintptr), new(uintptr), new(uintptr)
	if err := s.try(getTensorTypeAndShape, value, mem.word(info)); err != nil {
		return nil, err
	}
	defer s.call(releaseTensorTypeAndShapeInfo, *info)
	if err := s.try(getTensorShapeElementCount, *info, mem.word(count)); err != nil {
		return nil, err
	}
	if err := s.try(getTensorMutableData, value, mem.word(data)); err != nil {
		return nil, err
	}
	copied := make([]float32, *count)
	copy(copied, unsafe.Slice(*(**float32)(unsafe.Pointer(data)), *count))
	return copied, nil
}

// Shutdown frees the model. A session that is shut down refuses to run.
func (s *Session) Shutdown() {
	for _, held := range []struct {
		release int
		handle  *uintptr
	}{{releaseSession, &s.session}, {releaseMemoryInfo, &s.memory}, {releaseEnv, &s.env}} {
		if *held.handle != 0 {
			s.call(held.release, *held.handle)
			*held.handle = 0
		}
	}
}

// call calls the member of OrtApi at position member. An address among args
// is one pinned keeps.
func (s *Session) call(member int, args ...uintptr) uintptr {
	result, _, _ := purego.SyscallN(s.api[member], args...)
	return result
}

// try is call for the members that answer an OrtStatus: nil is success.
func (s *Session) try(member int, args ...uintptr) error {
	status := s.call(member, args...)
	if status == 0 {
		return nil
	}
	defer s.call(releaseStatus, status)
	return errors.New(goString(s.call(getErrorMessage, status)))
}

// pinned is the Go memory C reads or writes during a call. Pinning a value moves
// it to the heap and keeps it at its address until release.
type pinned struct{ pins runtime.Pinner }

func (p *pinned) release() { p.pins.Unpin() }

// word is the address of a slot C writes.
func (p *pinned) word(slot *uintptr) uintptr {
	p.pins.Pin(slot)
	return uintptr(unsafe.Pointer(slot))
}

// words is the address of an array of C words: handles, addresses or int64s.
func (p *pinned) words(array []uintptr) uintptr { return p.word(&array[0]) }

// text is the address of a NUL-terminated copy of s.
func (p *pinned) text(s string) uintptr {
	chars := append([]byte(s), 0)
	p.pins.Pin(&chars[0])
	return uintptr(unsafe.Pointer(&chars[0]))
}

func goString(chars uintptr) string {
	first := *(**byte)(unsafe.Pointer(&chars))
	length := 0
	for *(*byte)(unsafe.Add(unsafe.Pointer(first), length)) != 0 {
		length++
	}
	return string(unsafe.Slice(first, length))
}
