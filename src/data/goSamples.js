// Go snippets typed out in the hero editor. Each one echoes a kind of work
// from the portfolio: offline sync, SSE streaming, tank gauges, ERP reports.
// Indent with tabs; lines stay within ~50 columns so the panel fits a phone.

export const goSamples = [
  {
    file: "sync.go",
    path: "attendance",
    code: `package attendance

import (
	"context"
	"time"
)

const ttl = 10 * time.Second

// Flush pushes punches recorded offline once
// the device is back on the network.
func (s *Syncer) Flush(ctx context.Context) error {
	batch, err := s.queue.Pending(ctx, 500)
	if err != nil || len(batch) == 0 {
		return err
	}
	c, cancel := context.WithTimeout(ctx, ttl)
	defer cancel()
	if err := s.repo.Upsert(c, batch); err != nil {
		return s.queue.Retry(ctx, batch)
	}
	return s.queue.Ack(ctx, batch)
}`,
    cmd: "go test ./attendance -run Flush -v",
    output: [
      "=== RUN   TestFlush",
      "--- PASS: TestFlush (0.04s)",
      "PASS",
      "ok  \tattendance\t0.412s",
    ],
  },
  {
    file: "stream.go",
    path: "chat",
    code: `package chat

import (
	"fmt"
	"net/http"
)

// Stream relays tokens from the local model
// to the browser as server-sent events.
func (h *Handler) Stream(
	w http.ResponseWriter, r *http.Request,
) {
	w.Header().Set("Content-Type", "text/event-stream")
	flusher := w.(http.Flusher)

	q := r.URL.Query().Get("q")
	for tok := range h.model.Generate(r.Context(), q) {
		fmt.Fprintf(w, "data: %s\\n\\n", tok)
		flusher.Flush()
	}
}`,
    cmd: "curl -N localhost:8080/chat?q=halo",
    output: ["data: Halo!", "data:  Ada yang", "data:  bisa saya", "data:  bantu?"],
  },
  {
    file: "gauge.go",
    path: "tank",
    code: `package tank

import "time"

// Reading is one sample from the gauge probe.
type Reading struct {
	Level float64 // cm
	At    time.Time
}

// Smooth averages the last n readings so one
// noisy probe doesn't trip the low-level alarm.
func Smooth(rs []Reading, n int) float64 {
	n = min(n, len(rs))
	if n == 0 {
		return 0
	}
	var sum float64
	for _, r := range rs[len(rs)-n:] {
		sum += r.Level
	}
	return sum / float64(n)
}`,
    cmd: "go run ./cmd/atg",
    output: [
      "T-01  level 412.6 cm   ok",
      "T-02  level 388.1 cm   ok",
      "T-03  level  92.4 cm   LOW",
    ],
  },
  {
    file: "collect.go",
    path: "report",
    code: `package report

import (
	"context"

	"golang.org/x/sync/errgroup"
)

// Collect queries every ERP module at once
// and keeps their rows in the same order.
func Collect(ctx context.Context, ms []Module) (
	[][]Row, error,
) {
	g, ctx := errgroup.WithContext(ctx)
	out := make([][]Row, len(ms))
	for i, m := range ms {
		g.Go(func() (err error) {
			out[i], err = m.Rows(ctx)
			return err
		})
	}
	return out, g.Wait()
}`,
    cmd: "go test -race ./report",
    output: ["ok  \treport\t1.204s"],
  },
];
