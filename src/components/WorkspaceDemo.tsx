"use client";
import { useState, useEffect, useRef } from "react";
import {
  Home,
  Workflow,
  KeyRound,
  Files,
  PanelLeft,
  Search,
  MessageCircle,
  Bell,
  Sparkles,
  ArrowLeft,
  RefreshCw,
  EllipsisVertical,
  Undo2,
  Redo2,
  Move,
  ChevronDown,
  PenLine,
  X,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { CHAT_URL } from "@/types";

const initial = [
  [4, 9],
  [28, 5.8],
  [28, 13.3],
];
const steps = [
  "New code change received",
  "Flag for review",
  "Validate code changes",
];
export function WorkspaceDemo() {
  const box = useRef<HTMLDivElement>(null),
    board = useRef<HTMLDivElement>(null);
  const [pos, set] = useState(initial),
    [zoom, scale] = useState(80),
    [published, publish] = useState(false),
    [active, select] = useState(2),
    [status, save] = useState("Saved just now"),
    [hint, show] = useState(true);
  const timer = useRef(0),
    drag = useRef({ x: 0, y: 0 });
  const z = zoom / 80;
  function saved() {
    save("Saving…");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => save("Saved just now"), 660);
  }
  useEffect(() => {
    const el = box.current!;
    let frame = 0,
      x = 0,
      y = 0,
      a = 0,
      b = 0;
    function tick() {
      a += (x - a) * 0.08;
      b += (y - b) * 0.08;
      el.style.transform =
        "rotateY(" +
        a * 4.5 +
        "deg) rotateX(" +
        -b * 4 +
        "deg) translateY(" +
        b +
        "em)";
      frame =
        Math.abs(x - a) + Math.abs(y - b) > 0.001
          ? requestAnimationFrame(tick)
          : 0;
    }
    function move(e: PointerEvent) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      x = (e.clientX / innerWidth) * 2 - 1;
      y = (e.clientY / innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(tick);
    }
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      clearTimeout(timer.current);
    };
  }, []);
  const reset = () => {
    set(initial);
    scale(80);
    show(true);
  };
  return (
    <div className="stage">
      <div className="mock" ref={box} aria-label="Interactive workflow example">
        <aside>
          <b>
            MindLarp <PanelLeft />
          </b>
          <a href="/docs">
            <Search /> Search… <span>⌘ F</span>
          </a>
          <small>Overview</small>
          <a href="/">
            <Home /> Home
          </a>
          <a href="#examples">
            <Workflow /> Workflow
          </a>
          <a href="/docs">
            <KeyRound /> Credentials
          </a>
          <a href="/models">
            <Files /> Models
          </a>
        </aside>
        <div className="tools">
          <span>
            Projects　 /　 Engineering　 /　 <b>All Workflows</b>
          </span>
          <a href={CHAT_URL} aria-label="Chat">
            <MessageCircle />
          </a>
          <a href="/changelog" aria-label="Updates">
            <Bell />
          </a>
          <a href={CHAT_URL}>
            Get AI Insight <Sparkles />
          </a>
          <i />
        </div>
        <div className="dots">
          <div className="toolbar">
            <ArrowLeft />
            <b>Code Review</b>
            <small>{published ? "LIVE" : "DRAFT"}</small>
            <span>
              <RefreshCw />
              {status}
            </span>
            <i />
            <i />
            <i />
            <button onClick={saved}>Save Draft</button>
            <button
              style={{ background: published ? "seagreen" : "black" }}
              onClick={() => publish(!published)}
            >
              {published ? "Published ✓" : "Publish"}
            </button>
            <EllipsisVertical />
          </div>
          <div className="plane" ref={board}>
            <div className="zoom">
              <button onClick={reset} aria-label="Reset">
                <Undo2 />
              </button>
              <Redo2 />
            </div>
            <div className="zoom right">
              <button onClick={() => scale(Math.max(60, zoom - 10))}>−</button>
              {zoom}%
              <button onClick={() => scale(Math.min(110, zoom + 10))}>+</button>
            </div>
            {hint && (
              <span className="hint">
                <Move /> Drag the steps
              </span>
            )}
            <svg viewBox="0 0 80 40" className="paths" aria-hidden>
              {pos.slice(1).map(([x, y], i) => {
                const start = pos[0][0] + 15 * z,
                  top = pos[0][1] + 3.2 * z,
                  end = y + (i ? 3.2 : 1.85) * z,
                  mid = (x + start) / 2;
                return (
                  <path
                    key={i}
                    transform="scale(1)"
                    d={`M${start} ${top} C${mid} ${top},${mid} ${end},${x} ${end}`}
                  />
                );
              })}
            </svg>
            {steps.map((label, i) => (
              <button
                key={label}
                className={"step s" + i}
                style={{
                  left: pos[i][0] + "em",
                  top: pos[i][1] + "em",
                  transform: "scale(" + z + ")",
                }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drag.current = { x: e.clientX, y: e.clientY };
                  select(i);
                }}
                onPointerMove={(e) => {
                  if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                  const field = board.current!,
                    unit = parseFloat(getComputedStyle(field).fontSize);
                  const x = pos[i][0] + (e.clientX - drag.current.x) / unit,
                    y = pos[i][1] + (e.clientY - drag.current.y) / unit;
                  drag.current = { x: e.clientX, y: e.clientY };
                  set(
                    pos.map((v, j) =>
                      i === j
                        ? [
                            Math.max(
                              0,
                              Math.min(field.clientWidth / unit - 15 * z, x),
                            ),
                            Math.max(
                              0,
                              Math.min(
                                field.clientHeight / unit -
                                  (i === 1 ? 3.7 : 6.4) * z,
                                y,
                              ),
                            ),
                          ]
                        : v,
                    ),
                  );
                  show(false);
                }}
                onPointerUp={saved}
                onClick={() => select(i)}
              >
                {i === 1 ? (
                  <X />
                ) : (
                  <b>
                    {i ? <ShieldCheck /> : <Zap />}
                    {i ? "Validate" : "Trigger"}
                    <EllipsisVertical />
                  </b>
                )}
                <span>{label}</span>
              </button>
            ))}
            {active >= 0 && (
              <div className="validator">
                <b>
                  <ShieldCheck />
                  {["Trigger", "Review", "Validate"][active]}
                  <button
                    aria-label="Close inspector"
                    onClick={() => select(-1)}
                  >
                    <X />
                  </button>
                </b>
                <p>
                  {steps[active]} <PenLine />
                </p>
                Next Step
                <p>
                  Notify engineering <ChevronDown />
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
