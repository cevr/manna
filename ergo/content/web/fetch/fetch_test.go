package fetch

import (
	"context"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

// TestGet: what Get makes of a server's answers, on the loopback.
func TestGet(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/moved":
			w.Header().Set("Location", "/whole")
			w.WriteHeader(http.StatusFound)
		case "/nowhere":
			w.Header().Set("Location", "")
			w.WriteHeader(http.StatusFound)
		case "/broken":
			w.Header().Set("Content-Length", "9")
			_, _ = w.Write([]byte("part"))
		case "/chunks":
			for range 5 {
				_, _ = w.Write([]byte("word"))
				w.(http.Flusher).Flush()
			}
		case "/marked":
			_, _ = w.Write([]byte("\ufeffa\xff"))
		default:
			_, _ = w.Write([]byte("whole"))
		}
	}))
	defer server.Close()
	for path, want := range map[string]Page{
		"/whole":   {Status: 200, Body: "whole"},
		"/moved":   {Status: 302, Moves: true, Location: "/whole"},
		"/nowhere": {Status: 302, Moves: true},
		"/broken":  {Status: 200, Broken: true},
		"/chunks":  {Status: 200, Over: true},
		"/marked":  {Status: 200, Body: "a\ufffd"},
	} {
		if got, err := Get(context.Background(), server.URL+path, 9); err != nil || got != want {
			t.Errorf("%s: %+v, %v", path, got, err)
		}
	}
	// The longest body that is read, and one byte more.
	if got, _ := Get(context.Background(), server.URL+"/whole", 5); got.Body != "whole" {
		t.Errorf("a body as long as the bound: %+v", got)
	}
	if got, _ := Get(context.Background(), server.URL+"/whole", 4); !got.Over {
		t.Errorf("a body longer than the bound: %+v", got)
	}
}

func TestGetTellsNoAnswer(t *testing.T) {
	server := httptest.NewServer(nil)
	server.Close()
	if _, err := Get(context.Background(), server.URL, 9); err == nil || !strings.Contains(err.Error(), "refused") {
		t.Errorf("no server: %v", err)
	}
}
