"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CHAT_URL, ROUTE_PATHS } from "@/types";

export function Header() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, toggle] = useState(false);
  const box = useRef<HTMLDivElement>(null),
    button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!box.current?.contains(e.target as Node)) toggle(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        toggle(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className={pathname === "/" ? "mast home" : "mast"}>
      <nav className="skyNav" aria-label="Main">
        <div ref={box} className="brand">
          <Link href="/" onClick={() => toggle(false)}>
            <span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.4"
              >
                <path d="M4 18V12a8 8 0 0 1 8-8h3" />
              </svg>
              MindLarp
            </span>
          </Link>
          <button
            className="menu"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="links"
            ref={button}
            onClick={() => toggle(!open)}
          >
            <i />
          </button>
          <div id="links" hidden={!open}>
            {Object.values(ROUTE_PATHS).map((href, i) => (
              <Link
                key={href}
                href={href}
                onClick={() => toggle(false)}
                aria-current={href === pathname ? "page" : undefined}
              >
                {
                  [
                    "Overview",
                    "Models",
                    "API documentation",
                    "Pricing",
                    "Changelog",
                  ][i]
                }
              </Link>
            ))}
          </div>
        </div>
        <div className="acts">
          <Link href="/docs">API Docs</Link>
          <a className="skyButton" href={CHAT_URL}>
            Start Chat
          </a>
        </div>
      </nav>
    </header>
  );
}
