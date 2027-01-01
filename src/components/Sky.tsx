"use client";
import Image from "next/image";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import {
  CircleDot,
  UserPlus,
  ChartNoAxesColumn,
  UserCheck,
} from "lucide-react";
import { mountSky } from "./tear-effect";

export function Sky({ band = false }: { band?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountSky(canvas.current!, band), [band]);
  return <canvas ref={canvas} className="tear" aria-hidden />;
}

const topics = [
  [
    "Research",
    "Read across long documents",
    "Compare sources, follow citations and extract structured data with Larp 1.",
    3,
  ],
  [
    "Engineering",
    "Work across a codebase",
    "Trace a bug across files, review a patch and test the change with Larp 1 Coder.",
    6,
  ],
  [
    "Tools",
    "Coordinate parallel tools",
    "Use function calls and strict JSON schemas to connect MindLarp to your application.",
    2,
  ],
  [
    "Benchmarks",
    "Compare model performance",
    "See how both models perform on reasoning, tool use and software engineering benchmarks.",
    4,
  ],
] as const;
const metrics = [
  ["MMLU", "MMLU-Pro", 86.4],
  ["GPQA", "GPQA Diamond", 74.8],
  ["BFCL", "BFCL", 91.2],
  ["256K", "Context recall", 98.7],
  ["SWE", "SWE-bench", 72.6],
  ["LCB", "LiveCodeBench", 81.4],
  ["Files", "Multi-file refactor", 88.9],
] as const;
const links = [
  ["Larp 1", "256K context", "/models?model=larp-1"],
  ["Larp 1 Coder", "512K context", "/models?model=larp-1-coder"],
  ["API documentation", "SDK and streaming", "/docs"],
  ["Pricing", "Plans and token rates", "/pricing"],
];
export function Features() {
  const [index, set] = useState(0),
    [auto, cycle] = useState(true),
    [visible, show] = useState(false),
    [hold, pause] = useState(false);
  const root = useRef<HTMLElement>(null);
  const [, title, description, highlight] = topics[index];
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      show(entry.isIntersecting);
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (
      !auto ||
      !visible ||
      hold ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const id = setInterval(() => set((i) => (i + 1) % topics.length), 4200);
    return () => clearInterval(id);
  }, [auto, visible, hold]);
  return (
    <section ref={root} className="feat" id="features">
      <div className="copy">
        <div
          className={auto && visible && !hold ? "tabs rv cycling" : "tabs rv"}
          role="tablist"
          tabIndex={-1}
          aria-label="Capabilities"
          style={{ "--i": index } as CSSProperties}
          onPointerEnter={() => pause(true)}
          onPointerLeave={() => pause(false)}
          onFocus={() => cycle(false)}
          onKeyDown={(e) => {
            if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
            const next = (index + (e.key === "ArrowLeft" ? 3 : 1)) % 4;
            set(next);
            (e.currentTarget.children[next] as HTMLElement).focus();
          }}
        >
          {topics.map(([name], i) => (
            <button
              key={name}
              id={"topic" + i}
              role="tab"
              tabIndex={index === i ? 0 : -1}
              aria-controls="detail"
              aria-selected={index === i}
              onClick={() => {
                set(i);
                cycle(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="detail"
          aria-labelledby={"topic" + index}
          key={index}
        >
          <h2>{title}</h2>
          <p className="lead">{description}</p>
        </div>
        <ul className="list">
          {links.map(([label, text, url], i) => {
            const Icon = [CircleDot, UserPlus, ChartNoAxesColumn, UserCheck][i];
            return (
              <li
                key={label}
                className="rv"
                style={{ transitionDelay: 0.22 + i * 0.06 + "s" }}
              >
                <Icon />
                <Link href={url}>
                  <b>{label}</b>
                  <span>{text}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div
        className="art rv"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--mx",
            String((2 * (e.clientX - r.left)) / r.width - 1),
          );
          e.currentTarget.style.setProperty(
            "--my",
            String((2 * (e.clientY - r.top)) / r.height - 1),
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--mx");
          e.currentTarget.style.removeProperty("--my");
        }}
      >
        <Image
          unoptimized
          width={1400}
          height={1128}
          src="/sky/2.webp"
          alt="Classical stone statues against a blue sky"
          loading="lazy"
        />
        <div
          className="chart"
          role="img"
          aria-label={metrics
            .map(([, label, v]) => label + " " + v + "%")
            .join(", ")}
        >
          <div
            style={
              { "--y": 1 - metrics[highlight][2] * 0.006 } as CSSProperties
            }
          >
            <div className="bars">
              {metrics.map(([name, , value], i) => (
                <i
                  key={name}
                  style={
                    {
                      "--h": value,
                      transitionDelay: i * 45 + "ms",
                    } as CSSProperties
                  }
                  className={highlight === i ? "on" : ""}
                />
              ))}
            </div>
            <span className="dash" />
            <span className="tag">
              {metrics[highlight][1]} · {metrics[highlight][2]}%
            </span>
            <div className="days">
              {metrics.map(([name]) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
