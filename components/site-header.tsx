"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Command,
  Search,
  X,
} from "lucide-react";
import { profile, projects } from "@/lib/portfolio";

const navigation = [
  { name: "Work", href: "/#work", description: "Selected projects" },
  { name: "About", href: "/#about", description: "Experience and education" },
  { name: "Play", href: "/#play", description: "After hours" },
  { name: "Contact", href: "/#contact", description: "Get in touch" },
];

const destinations = [
  ...navigation,
  ...projects.map((project) => ({
    name: project.name,
    href: `/work/${project.slug}`,
    description: project.type,
  })),
];

export function SiteHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const results = destinations.filter((destination) =>
    `${destination.name} ${destination.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const resultLinks = useRef<(HTMLAnchorElement | null)[]>([]);

  function togglePalette() {
    const element = dialog.current;
    if (!element) return;
    if (element.open) {
      element.close();
      return;
    }
    setQuery("");
    setSelected(0);
    element.showModal();
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        togglePalette();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function navigate(event: React.KeyboardEvent<HTMLDialogElement>) {
    const fromSearch = event.target instanceof HTMLInputElement;
    const fromResult = event.target instanceof HTMLAnchorElement;
    if (!results.length || (!fromSearch && !fromResult)) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (selected + step + results.length) % results.length;
      setSelected(next);
      const link = resultLinks.current[next];
      if (fromResult) link?.focus();
      else link?.scrollIntoView({ block: "nearest" });
    }
    if (event.key === "Enter" && fromSearch) {
      event.preventDefault();
      resultLinks.current[selected]?.click();
    }
  }

  return (
    <>
      <header className="site-header shell">
        <Link href="/" className="wordmark" aria-label={`${profile.name} home`}>
          <span className="wordmark-icon">
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path
                d="M23 8H12l-5 4 4 4h10l4 4-5 4H9M18 5l-4 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="bevel"
              />
            </svg>
          </span>
          <span>
            Samuel<span className="wordmark-last"> Dsouza</span>
            <b>.</b>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          {navigation.slice(0, 3).map((item) => (
            <Link href={item.href} key={item.name}>
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="command-trigger"
            ref={trigger}
            onClick={togglePalette}
            aria-label="Open quick navigation"
            aria-keyshortcuts="Meta+K Control+K"
            title="Quick navigation (Ctrl or ⌘ + K)"
          >
            <Command size={15} className="command-desktop" />
            <span className="command-desktop">K</span>
            <Search size={17} className="command-mobile" />
          </button>
          <Link className="header-contact" href="/#contact">
            Contact <ArrowUpRight size={14} />
          </Link>
        </div>
      </header>
      <dialog
        ref={dialog}
        className="command-dialog"
        aria-labelledby="quick-nav-title"
        onKeyDown={navigate}
        onClose={() => {
          if (document.activeElement === document.body)
            trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="command-body">
          <h2 id="quick-nav-title" className="sr-only">
            Quick navigation
          </h2>
          <div className="command-search">
            <Search size={19} />
            <input
              autoFocus
              aria-label="Search pages and projects"
              placeholder="Jump to a page or project…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(0);
              }}
            />
            <button
              type="button"
              aria-label="Close quick navigation"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <div className="command-results">
            {results.map((item, index) => (
              <Link
                key={item.href}
                ref={(element) => {
                  resultLinks.current[index] = element;
                }}
                className={selected === index ? "active" : ""}
                href={item.href}
                onPointerMove={() => setSelected(index)}
                onFocus={() => setSelected(index)}
                onClick={() => dialog.current?.close()}
              >
                <span>
                  {item.name}
                  <small>{item.description}</small>
                </span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
            {!results.length && <p>No matches. Try “work” or “mobile”.</p>}
          </div>
          <div className="command-hint mono">
            <ArrowUp size={12} />
            <ArrowDown size={12} /> Navigate <span>↵</span> Open{" "}
            <span>Esc</span> Close
          </div>
        </div>
      </dialog>
    </>
  );
}
