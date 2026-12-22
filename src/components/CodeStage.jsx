import { useEffect, useMemo, useRef, useState } from "react";
import { goSamples } from "../data/goSamples";

/*
 * Four overlapping editor cards, each typing its own Go file, running it and
 * starting over — all at once, out of phase, like several jobs in flight.
 * Following the html-demo skill: every frame is derived from each card's t
 * alone, one clock drives all four and only runs while the stack is on
 * screen and the tab is visible, and reduced motion shows finished frames.
 */

// ---- Timing (seconds) ----
const TYPE_FROM = 0.6; // beat to see the empty file
const CPS = 50; // characters per second while typing code
const NEWLINE = 0.14; // pause at the end of each line
const BLANK = 0.32; // longer pause on a blank line
const RUN_GAP = 0.7; // after the last keystroke, before the command
const CMD_CPS = 28; // typing in the terminal
const OUT_GAP = 0.45; // command entered → first output line
const OUT_STEP = 0.3; // between output lines
const HOLD = 3.4; // hold on the result

// ---- Syntax (monochrome) ----
const KW = new Set(
  "break case chan const continue default defer else for func go if import interface map package range return select struct switch type var".split(" ")
);
const TYPES = new Set(
  "any bool byte error float32 float64 int int64 rune string uint".split(" ")
);
const LIT = new Set(["nil", "true", "false", "iota"]);
const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;

function tokenize(line) {
  const out = [];
  for (const m of line.matchAll(TOKEN)) {
    const [text, com, str, num, ident] = m;
    let k = "p";
    if (com) k = "com";
    else if (str) k = "str";
    else if (num) k = "num";
    else if (ident) {
      if (KW.has(text)) k = "kw";
      else if (TYPES.has(text)) k = "type";
      else if (LIT.has(text)) k = "num";
      else if (line[m.index + text.length] === "(") k = "fn";
      else if (/^[A-Z]/.test(text)) k = "type";
      else k = "id";
    } else if (/\s/.test(text)) k = "ws";
    out.push({ text, k });
  }
  return out;
}

function buildTimeline(sample) {
  const lines = sample.code.split("\n");
  const rows = lines.map((raw) => {
    // Draw each tab as two spaces: real tab stops are thrown off by the gutter.
    const text = raw.replace(/^\t+/, (tabs) => "  ".repeat(tabs.length));
    const indent = text.match(/^ */)[0].length;
    const typed = (text.length - indent) / CPS;
    const pause = text.trim() === "" ? BLANK : NEWLINE;
    return { text, indent, typed, pause, tokens: tokenize(text) };
  });
  const typeDur = rows.reduce((s, r) => s + r.typed + r.pause, 0);
  const runAt = TYPE_FROM + typeDur + RUN_GAP;
  const outAt = runAt + sample.cmd.length / CMD_CPS + OUT_GAP;
  const dur = outAt + (sample.output.length - 1) * OUT_STEP + HOLD;
  return { rows, runAt, outAt, dur };
}

/** Everything drawn in a frame, from t alone. */
function frameAt(tl, sample, t) {
  let line = -1;
  let col = 0;
  let typing = false;
  if (t >= TYPE_FROM) {
    let clock = TYPE_FROM;
    line = tl.rows.length - 1;
    col = tl.rows[line].text.length;
    for (let i = 0; i < tl.rows.length; i++) {
      const r = tl.rows[i];
      if (t < clock + r.typed) {
        line = i;
        col = r.indent + Math.floor((t - clock) * CPS);
        typing = true;
        break;
      }
      clock += r.typed;
      if (t < clock + r.pause) {
        line = i;
        col = r.text.length;
        typing = true;
        break;
      }
      clock += r.pause;
    }
  }
  const cmd = t < tl.runAt ? -1 : Math.min(sample.cmd.length, Math.floor((t - tl.runAt) * CMD_CPS));
  const out = t < tl.outAt ? 0 : Math.min(sample.output.length, 1 + Math.floor((t - tl.outAt) / OUT_STEP));
  return { line, col, typing, cmd, out };
}

const sig = (f) => `${f.line}|${f.col}|${f.typing}|${f.cmd}|${f.out}`;

const VISIBLE = 9; // code lines shown per card; the view follows the caret
const START = [1.2, 9.5, 5.5, 14]; // each card starts at a different point

function Line({ row, upto }) {
  // Render tokens up to `upto` characters (whole line when undefined).
  let left = upto ?? row.text.length;
  const parts = [];
  for (let j = 0; j < row.tokens.length && left > 0; j++) {
    const tk = row.tokens[j];
    const text = tk.text.length > left ? tk.text.slice(0, left) : tk.text;
    left -= text.length;
    parts.push(
      <span key={j} className={`hcode-${tk.k}`}>
        {text}
      </span>
    );
  }
  return parts;
}

export default function CodeStage() {
  const timelines = useMemo(() => goSamples.map(buildTimeline), []);
  const reduce = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const clocks = useRef(goSamples.map((_, i) => (reduce ? timelines[i].dur : START[i] % timelines[i].dur)));
  const [, setSig] = useState("");
  const rootRef = useRef(null);

  useEffect(() => {
    if (reduce) return undefined;
    let visible = false;
    let last = performance.now();
    let prev = "";
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.15 });
    io.observe(rootRef.current);

    const tick = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      const ts = clocks.current;
      for (let i = 0; i < ts.length; i++) {
        ts[i] += dt;
        if (ts[i] >= timelines[i].dur) ts[i] = 0;
      }
      // Re-render only when something drawn actually changed.
      const next = ts.map((t, i) => sig(frameAt(timelines[i], goSamples[i], t))).join("/");
      if (next !== prev) {
        prev = next;
        setSig(next);
      }
    }, 50);

    return () => {
      clearInterval(tick);
      io.disconnect();
    };
  }, [reduce, timelines]);

  const label =
    "Four Go files being written and run at the same time: " +
    goSamples.map((s) => `${s.path}/${s.file}`).join(", ");

  return (
    <div className="hcode-stack" ref={rootRef} role="img" aria-label={label}>
      {goSamples.map((sample, i) => {
        const tl = timelines[i];
        const f = frameAt(tl, sample, clocks.current[i]);
        const inTerminal = f.cmd >= 0;
        const caretLine = Math.max(0, f.line);
        const scroll = Math.max(0, caretLine - (VISIBLE - 2));
        const done = f.out >= sample.output.length;
        const state = done ? "done" : inTerminal ? "running" : "editing";
        const lastOut = f.out > 0 ? sample.output[f.out - 1] : "";

        return (
          <article className={`hcode-card hcode-card--${i + 1}`} key={sample.file} aria-hidden="true">
            <header className="hcode-head">
              <span className="hcode-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="hcode-file">
                {sample.path}/<b>{sample.file}</b>
              </span>
              <span className={`hcode-state is-${state}`}>{state}</span>
            </header>

            <div className="hcode-view">
              <pre className="hcode-code" style={{ "--scroll": scroll }}>
                {tl.rows.map((row, n) => {
                  if (n > caretLine) return null;
                  const isCaret = n === caretLine && !inTerminal;
                  const upto = n === f.line ? f.col : n < f.line ? undefined : 0;
                  return (
                    <span key={n} className={`hcode-line ${isCaret ? "is-active" : ""}`}>
                      <span className="hcode-ln">{n + 1}</span>
                      <Line row={row} upto={upto} />
                      {isCaret && <span className={`hcode-caret ${f.typing ? "is-typing" : ""}`} />}
                      {"\n"}
                    </span>
                  );
                })}
              </pre>
            </div>

            <pre className="hcode-term">
              <span className="hcode-prompt">$ </span>
              {inTerminal && <span className="hcode-cmd">{sample.cmd.slice(0, f.cmd)}</span>}
              {inTerminal && f.out === 0 && <span className="hcode-caret is-typing" />}
              {"\n"}
              <span className={`hcode-out ${/PASS|ok\s/.test(lastOut) ? "is-ok" : ""}`}>{lastOut || " "}</span>
            </pre>
          </article>
        );
      })}
    </div>
  );
}
