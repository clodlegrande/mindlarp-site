"use client";
import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Files,
  Layers,
  MousePointer2,
  EllipsisVertical,
} from "lucide-react";
function Pair() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!,
      parts = el.children;
    const balls = [
      { x: -5, y: -3.58, vx: 0, vy: 0 },
      { x: 5, y: 3.58, vx: 0, vy: 0 },
    ];
    let mouse = [100, 100],
      held = -1,
      frame = 0;
    function update() {
      for (const [i, b] of balls.entries()) {
        const dx = mouse[0] - b.x,
          dy = mouse[1] - b.y,
          f = Math.hypot(dx, dy) < 20 ? 0.035 : 0;
        b.vx = (b.vx + ((i ? 5 : -5) - b.x) * 0.045 + dx * f) * 0.89;
        b.vy = (b.vy + ((i ? 3.58 : -3.58) - b.y) * 0.045 + dy * f) * 0.89;
        if (i === held) {
          b.vx = dx * 0.75;
          b.vy = dy * 0.75;
        }
        b.x += b.vx;
        b.y += b.vy;
      }
      const [a, b] = balls,
        dx = b.x - a.x,
        dy = b.y - a.y,
        d = Math.hypot(dx, dy) || 1;
      for (const [i, p] of balls.entries()) {
        const k =
          ((d - 12.3) / d) *
          (held === i ? 0 : held < 0 ? 0.5 : 1) *
          (i ? -1 : 1);
        p.x += dx * k;
        p.y += dy * k;
        (parts[i + 1] as HTMLElement).style.transform =
          "translate(-50%,-50%) translate(" + p.x + "em," + p.y + "em)";
      }
      (parts[0] as HTMLElement).style.transform =
        "translate(" +
        a.x +
        "em," +
        a.y +
        "em) rotate(" +
        Math.atan2(dy, dx) +
        "rad)";
      frame = requestAnimationFrame(update);
    }
    function move(e: PointerEvent) {
      const r = el.getBoundingClientRect(),
        u = parseFloat(getComputedStyle(el).fontSize);
      mouse = [
        (e.clientX - r.x - r.width / 2) / u,
        (e.clientY - r.y - r.height / 2) / u,
      ];
    }
    function down(e: PointerEvent) {
      held = Array.from(parts).indexOf((e.target as Element).closest("b")!) - 1;
      if (held >= 0) {
        el.setPointerCapture(e.pointerId);
        move(e);
      }
    }
    function end() {
      held = -1;
      mouse = [100, 100];
    }
    el.onpointerdown = down;
    el.onpointermove = move;
    el.onpointerleave = el.onlostpointercapture = end;
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) update();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.onpointerdown =
        el.onpointermove =
        el.onpointerleave =
        el.onlostpointercapture =
          null;
    };
  }, []);
  return (
    <div ref={ref} className="pair">
      <i />
      <b>
        <Briefcase />
      </b>
      <b>
        <Files />
      </b>
    </div>
  );
}
export function Scenes() {
  const [value, change] = useState(0.45),
    [label, set] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    root.current!.querySelectorAll("article").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  const y = (t: number) => 85 - 65 * t + 5 * Math.sin(t * 12);
  const path = Array.from(
    { length: 101 },
    (_, i) => (i ? "L" : "M") + i + " " + y(i / 100),
  ).join(" ");
  return (
    <section id="cases" ref={root} className="cases">
      <span className="tag">
        <Layers />
        Use cases
      </span>
      <header>
        <h2>
          What you can do
          <br />
          with MindLarp
        </h2>
        <p>
          Use MindLarp to make sense of long documents, trace a bug across
          files, or test a change before you ship it.
        </p>
      </header>
      <div
        className="tiles"
        onPointerMove={(e) => {
          const card = (e.target as HTMLElement).closest("article");
          if (!card) return;
          const r = card.getBoundingClientRect(),
            x = (e.clientX - r.x) / r.width,
            y = (e.clientY - r.y) / r.height;
          card.style.setProperty("--dx", (0.5 - x) * 3.2 + "em");
          card.style.setProperty("--dy", (0.5 - y) * 3.2 + "em");
          card.style.setProperty("--mx", 100 * x + "%");
          card.style.setProperty("--my", 100 * y + "%");
        }}
      >
        <article>
          <Pair />
          <h3>Research</h3>
          <p>
            Compare sources and extract structured data from long documents with
            Larp 1.
          </p>
        </article>
        <article
          onPointerLeave={(e) => {
            set(1);
            e.currentTarget.style.removeProperty("--mx");
            e.currentTarget.style.removeProperty("--my");
          }}
        >
          <div className="pipeline">
            {[
              "New code change received",
              "Trace dependencies",
              "Validate code changes",
            ].map((s, i) => (
              <div key={s} onPointerEnter={() => set(i)}>
                <b>
                  {["Trigger", "Analyze", "Validate"][i]}
                  <EllipsisVertical />
                </b>
                {s}
                {i === 2 && (
                  <div>
                    {["file", "diff", "type", "test"].map((t) => (
                      <small key={t}>{t}</small>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="pointer">
            <MousePointer2 fill="white" />
            <span>
              <i />
              {["good flow", "ship it", "approved"][label]}
            </span>
          </div>
          <h3>Software engineering</h3>
          <p>
            Explore a codebase, edit multiple files and run tests with Larp 1
            Coder.
          </p>
        </article>
        <article>
          <h3>Long context</h3>
          <p>Explore how much of the 512K context window your input uses.</p>
          <div
            className="plot"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              change(Math.min(1, Math.max(0, (e.clientX - r.x) / r.width)));
            }}
            onPointerLeave={() => change(0.45)}
          >
            Larp 1 Coder
            <br />
            <strong>{Math.round(value * 100)}%</strong> Context used
            <div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d={path + " L100 100 H0 Z"} fill="#ffffff13" />
                <path
                  d={path}
                  fill="none"
                  stroke="white"
                  vectorEffect="non-scaling-stroke"
                  strokeWidth="2"
                />
              </svg>
              <b style={{ left: value * 100 + "%", top: y(value) + "%" }}>
                <span style={{ right: value > 0.8 ? "1em" : undefined }}>
                  {Math.round(value * 512)}K tokens
                </span>
              </b>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
