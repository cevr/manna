// Package line sends one line over a Unix socket and waits for the line that
// answers it. It stands on syscall: Go's net, for the one line manna sends, adds
// 400 KB to the program and 4% to the instructions every command starts with.
package line

import (
	"bytes"
	"syscall"
	"time"
)

// Ask sends text to the socket at path and reads up to the end of a line. It
// takes so many milliseconds at most, and tells whether the line came.
func Ask(path string, text string, within int) bool {
	until := time.Now().Add(time.Duration(within) * time.Millisecond)
	syscall.ForkLock.RLock()
	fd, err := syscall.Socket(syscall.AF_UNIX, syscall.SOCK_STREAM, 0)
	if err == nil {
		syscall.CloseOnExec(fd)
	}
	syscall.ForkLock.RUnlock()
	if err != nil {
		return false
	}
	defer syscall.Close(fd)
	left := func(option int) bool {
		rest := time.Until(until)
		if rest < time.Millisecond {
			return false
		}
		wait := syscall.NsecToTimeval(rest.Nanoseconds())
		return syscall.SetsockoptTimeval(fd, syscall.SOL_SOCKET, option, &wait) == nil
	}
	if !left(syscall.SO_SNDTIMEO) || syscall.Connect(fd, &syscall.SockaddrUnix{Name: path}) != nil {
		return false
	}
	for rest := []byte(text); len(rest) > 0; {
		n, err := syscall.Write(fd, rest)
		if err != nil && err != syscall.EINTR || !left(syscall.SO_SNDTIMEO) {
			return false
		}
		rest = rest[max(n, 0):]
	}
	answer := make([]byte, 4096)
	for left(syscall.SO_RCVTIMEO) {
		n, err := syscall.Read(fd, answer)
		if err == syscall.EINTR {
			continue
		}
		if err != nil || n == 0 {
			return false
		}
		if bytes.IndexByte(answer[:n], '\n') >= 0 {
			return true
		}
	}
	return false
}
