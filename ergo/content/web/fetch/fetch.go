// Package fetch is one HTTP GET as Bun's fetch makes it for the content
// manifest: through the proxy the environment names, with no redirect
// followed, and with a bound on the body. Ergo's std http reaches no proxy
// (GAPS.md, row 11).
package fetch

import (
	"context"
	"io"
	"net/http"
	"strings"
)

// Page is an answer. Moves says that it has a Location. Body is read for a
// 2xx status only; Over says that it is larger than the bound, and Broken that
// it ended early.
type Page struct {
	Status   int
	Moves    bool
	Location string
	Body     string
	Over     bool
	Broken   bool
}

// Get asks for address and reads up to most bytes. Its error is an answer
// that did not come.
func Get(ctx context.Context, address string, most int) (Page, error) {
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, address, nil)
	if err != nil {
		return Page{}, err
	}
	request.Header.Set("User-Agent", "manna")
	client := http.Client{
		Transport:     &http.Transport{Proxy: http.ProxyFromEnvironment, ForceAttemptHTTP2: true, DisableKeepAlives: true},
		CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
	}
	response, err := client.Do(request)
	if err != nil {
		return Page{}, err
	}
	defer response.Body.Close()
	_, moves := response.Header["Location"]
	page := Page{Status: response.StatusCode, Moves: moves, Location: response.Header.Get("Location")}
	if page.Status < 200 || page.Status >= 300 {
		return page, nil
	}
	if response.ContentLength > int64(most) {
		page.Over = true
		return page, nil
	}
	body, err := io.ReadAll(io.LimitReader(response.Body, int64(most)+1))
	page.Over = len(body) > most
	page.Broken = !page.Over && err != nil
	if !page.Over && !page.Broken {
		page.Body = strings.ToValidUTF8(strings.TrimPrefix(string(body), "\ufeff"), "\ufffd")
	}
	return page, nil
}
