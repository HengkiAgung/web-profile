// Go snippets typed out in the hero cards. Each one echoes real work:
// offline ERP sync, LLM streaming, a WhatsApp bot handoff, a role-scoped
// ERP assistant.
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
    file: "handoff.go",
    path: "bot",
    code: `package bot

import "context"

// Reply answers a customer from the shop's own
// data and hands the chat to a human when needed.
func (b *Bot) Reply(
	ctx context.Context, m Message,
) error {
	intent, err := b.llm.Classify(ctx, m.Text)
	if err != nil || intent == ReadyToPay {
		return b.admin.Handoff(ctx, m)
	}
	facts := b.catalog.Search(ctx, m.Text, 5)
	answer, err := b.llm.Answer(ctx, m.Text, facts)
	if err != nil {
		return b.admin.Handoff(ctx, m)
	}
	return b.wa.Send(ctx, m.From, answer)
}`,
    cmd: "go test ./bot -run Handoff -v",
    output: [
      "=== RUN   TestHandoffWhenReadyToPay",
      "--- PASS: TestHandoffWhenReadyToPay (0.01s)",
      "PASS",
      "ok  \tbot\t0.233s",
    ],
  },
  {
    file: "scope.go",
    path: "assistant",
    code: `package assistant

import "context"

// Ask answers in plain language, but only from
// the data the user's job title is allowed to see.
func (a *Assistant) Ask(
	ctx context.Context, u User, q string,
) (string, error) {
	tools := a.registry.For(u.Role) // HC sees HC only
	if len(tools) == 0 {
		return "", ErrOutOfScope
	}
	return a.llm.Run(ctx, Prompt{
		System:   a.policy(u.Role),
		Question: q,
		Tools:    tools,
	})
}`,
    cmd: "go test ./assistant -run Scope -v",
    output: [
      "=== RUN   TestHCManagerCannotAskFinance",
      "--- PASS: TestHCManagerCannotAskFinance (0.02s)",
      "PASS",
      "ok  \tassistant\t0.318s",
    ],
  },
];
