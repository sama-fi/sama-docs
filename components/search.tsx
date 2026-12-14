"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CornerDownLeft, FileText, Search as Lens, X } from "lucide-react";
import type { SearchEntry } from "@/lib/docs";

export function Search({ entries }: { entries: SearchEntry[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = query.trim()
    ? entries
        .filter((entry) => {
          const text = (entry.title + " " + entry.context + " " + entry.text).toLowerCase();
          return terms.every((t) => text.includes(t));
        })
        .sort((a, b) => score(b) - score(a))
    : entries.filter((e) => !e.href.includes("#"));
  function score(entry: SearchEntry) {
    return terms.filter((t) => entry.title.toLowerCase().includes(t)).length;
  }

  function open() {
    dialog.current?.showModal();
    input.current?.focus();
  }
  function close() {
    dialog.current?.close();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else if (!document.querySelector("dialog[open]")) open();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <button className="search" onClick={open} aria-label="Search documentation">
        <Lens size={18} />
        <span>Search documentation...</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="finder"
        aria-label="Search documentation"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onClose={() => {
          setQuery("");
          setActive(0);
        }}
      >
        <div className="search-box">
          <Lens size={20} />
          <input
            ref={input}
            type="text"
            placeholder="Search documentation..."
            aria-label="Search documentation"
            role="combobox"
            aria-expanded="true"
            aria-controls="results"
            autoComplete="off"
            aria-activedescendant={results.length ? "result-" + active : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (!results.length) return;
              if (e.key === "Enter") {
                e.preventDefault();
                document.getElementById("result-" + active)?.click();
              }
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const next = (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
                setActive(next);
                document.getElementById("result-" + next)?.scrollIntoView({ block: "nearest" });
              }
            }}
          />
          <button aria-label="Close search" className="icon" onClick={close}>
            <X />
          </button>
        </div>
        <div className="results" role="listbox" id="results" aria-label="Results" key={query}>
          {results.map(({ href, context, title }, i) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              id={"result-" + i}
              role="option"
              tabIndex={-1}
              aria-selected={active === i}
              onMouseMove={() => setActive(i)}
            >
              <FileText size={18} />
              <span>
                <small>{context}</small>
                {title}
              </span>
              {active === i && <CornerDownLeft size={16} />}
            </Link>
          ))}
        </div>
        {!results.length && <p role="status">No results. Try a token, feature or API path.</p>}
      </dialog>
    </>
  );
}
