import { pageMetadata } from "./siteMetadata";
import { Sky, Features } from "@/components/Sky";
import {
  Orbit,
  CodeXml,
  Braces,
  MessageCircle,
  BookOpen,
  Workflow,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeInteractivePreview } from "@/components/HomeInteractivePreview";
import { CHAT_URL, ROUTE_PATHS } from "@/types";

export const metadata = pageMetadata(
  '/',
  'MindLarp — Larp 1 & Larp 1 Coder',
  'MindLarp unifies frontier reasoning in Larp 1 with repository-scale engineering in Larp 1 Coder—available in chat and via API.',
);

const BENCHMARK_BARS = [
  {
    name: "Long-Context Recall (256K)",
    model: "larp-1",
    score: "98.7%",
    width: "98.7%",
    baselineLabel: "Industry frontier avg · 89.4%",
    baselineWidth: "89.4%",
  },
  {
    name: "BFCL Parallel Tool Accuracy",
    model: "larp-1",
    score: "91.2%",
    width: "91.2%",
    baselineLabel: "Industry frontier avg · 83.0%",
    baselineWidth: "83%",
  },
  {
    name: "Multi-File Refactor Pass@1",
    model: "larp-1-coder",
    score: "88.9%",
    width: "88.9%",
    baselineLabel: "Industry coding avg · 76.5%",
    baselineWidth: "76.5%",
  },
  {
    name: "SWE-bench Verified",
    model: "larp-1-coder",
    score: "72.6%",
    width: "72.6%",
    baselineLabel: "Open coding avg · 58.2%",
    baselineWidth: "58.2%",
  },
];

export default function HomePage() {
  return (
    <main id="top">
      <div className="sky">
        <section className="hero" aria-label="Interactive sky">
          <Sky />
          <span className="cue">Move to tear the sky</span>
        </section>
        <section className="intro in">
          <div className="used">
            <span className="faces" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
            <b>Larp 1 &amp; Larp 1 Coder</b>
          </div>
          <h1>
            <span className="ln">
              <span>AI for research</span>
            </span>
            <span className="ln">
              <span>and engineering</span>
            </span>
          </h1>
        </section>
        <div className="logos" aria-label="MindLarp capabilities">
          {[0, 1, 2].map((n) => (
            <ul key={n} aria-hidden={n !== 0}>
              {[
                Orbit,
                CodeXml,
                Braces,
                MessageCircle,
                BookOpen,
                Workflow,
                Terminal,
              ].map((Icon, i) => (
                <li key={i} className={"abbcdef"[i]}>
                  <Icon />
                  {
                    [
                      "Larp 1",
                      "Larp 1 Coder",
                      "API",
                      "MindLarp Chat",
                      "Research",
                      "Engineering",
                      "SDK",
                    ][i]
                  }
                </li>
              ))}
            </ul>
          ))}
        </div>
        <Features />
      </div>
      <div className="journal">
        <section className="catalog">
          <div>
            <h2>Our models</h2>
            <Link href={ROUTE_PATHS.pricing}>
              View pricing <ArrowRight size={16} />
            </Link>
          </div>
          <div>
            {[
              {
                id: "larp-1",
                name: "Larp 1",
                context: "256K",
                description:
                  "Compare sources, extract structured data and reason through complex questions.",
              },
              {
                id: "larp-1-coder",
                name: "Larp 1 Coder",
                context: "512K",
                description:
                  "Explore an unfamiliar codebase, edit multiple files and run tests.",
              },
            ].map(({ id, name, context, description }) => (
              <Link
                key={id}
                href={ROUTE_PATHS.models + "?model=" + id}
                className="model-link"
              >
                <div>
                  <h3>{name}</h3>
                  <small>{context} context</small>
                </div>
                <p>{description}</p>
                <ArrowUpRight size={24} strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </section>
        <section id="examples" className="chapter">
          <HomeInteractivePreview />
        </section>
        <section className="chapter">
          <h2>Model benchmarks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
            {BENCHMARK_BARS.map((item) => (
              <div key={item.name} className="space-y-2.5 tabular-nums">
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-current font-medium">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#77746a]">
                      {item.model}
                    </span>
                  </div>
                  <span className="font-mono text-sm text-current font-medium">
                    {item.score}
                  </span>
                </div>
                <div className="bench-track">
                  <div
                    className="bench-fill-primary"
                    style={{ width: item.width }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11.5px] text-[#605e57]">
                  <span>{item.baselineLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="chapter api">
          <div>
            <h2>Build with MindLarp</h2>
            <p>
              Use the OpenAI SDK with your MindLarp API key. Set the base URL
              and choose a model to start streaming responses.
            </p>
            <Link href={ROUTE_PATHS.docs}>
              Read the API documentation <ArrowRight size={16} />
            </Link>
          </div>
          <div className="workbench-window">
            <div className="workbench-bar">
              <div className="flex items-center gap-3">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="font-mono text-xs text-[#77746a]">
                  client.ts · openai-node
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#605e57]">
                api.mindlarp.com/v1
              </span>
            </div>

            <pre className="p-6 font-mono text-xs sm:text-[13px] leading-6 text-[#d4d4dc] overflow-x-auto bg-[#060608]">
              <code>{`import OpenAI from "openai";

const mindlarp = new OpenAI({
  apiKey: process.env.MINDLARP_API_KEY,
  baseURL: "https://api.mindlarp.com/v1",
});

const stream = await mindlarp.chat.completions.create({
  model: "larp-1-coder",
  stream: true,
  messages: [
    {
      role: "user",
      content: "Audit src/auth for timing leaks and emit a unified diff.",
    },
  ],
});

for await (const part of stream) {
  process.stdout.write(part.choices[0]?.delta?.content ?? "");
}`}</code>
            </pre>
          </div>
        </section>
      </div>
      <div className="sky">
        <section className="band in">
          <Sky band />
          <div className="in2">
            <h2>
              Start with
              <br />
              MindLarp
            </h2>
            <div className="row">
              <p>
                Bring your documents or code to MindLarp Chat, or build with the
                API.
              </p>
              <a href={CHAT_URL} className="skyButton">
                Start a chat
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
