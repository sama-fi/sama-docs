"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy } from "lucide-react";

export function CopyPage({ markdown }: { markdown: string }) {
  const [label, setLabel] = useState("Copy page");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const focusLast = useRef(false);
  const prompt = encodeURIComponent(`Use this SAMA Docs article as context for my questions. Start with a short summary.\n\n${markdown}`);
  const assistants = [
    { name: "Claude", href: `https://claude.ai/new?q=${prompt}`, logo: "claude", newTab: true },
    { name: "ChatGPT", href: `https://chatgpt.com/?prompt=${prompt}`, logo: "chatgpt", newTab: true },
    { name: "Codex", href: `codex://threads/new?prompt=${prompt}`, logo: "codex", newTab: false },
  ];

  useEffect(() => {
    if (label === "Copy page") return;
    const timer = setTimeout(() => setLabel("Copy page"), 2100);
    return () => clearTimeout(timer);
  }, [label]);

  useEffect(() => {
    if (!open) return;
    const items = menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]');
    if (items) items[focusLast.current ? items.length - 1 : 0]?.focus();

    function dismissOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus();
  }

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const current = items.findIndex((item) => item === document.activeElement);
    switch (event.key) {
      case " ":
        if (!(event.target instanceof HTMLAnchorElement)) return;
        event.target.click();
        break;
      case "ArrowDown":
        items[(current + 1) % items.length]?.focus();
        break;
      case "ArrowUp":
        items[(current - 1 + items.length) % items.length]?.focus();
        break;
      case "Home":
        items[0]?.focus();
        break;
      case "End":
        items.at(-1)?.focus();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setLabel("Copied");
    } catch {
      setLabel("Copy blocked");
    }
  }
  return (
    <div
      className="page-actions"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="copy-pill">
        <button type="button" className="copy" onClick={copy} aria-live="polite" title="Copy page as Markdown">
          {label === "Copied" ? <Check size={15} /> : <Copy size={15} />}
          {label}
        </button>
        <button
          type="button"
          className="page-actions-toggle"
          ref={trigger}
          aria-label="Page actions"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          onClick={() => {
            focusLast.current = false;
            setOpen(!open);
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
            event.preventDefault();
            focusLast.current = event.key === "ArrowUp";
            setOpen(true);
          }}
        >
          <ChevronDown size={16} />
        </button>
      </div>
      {open && (
        <div id={menuId} ref={menu} className="page-action-menu" role="menu" aria-label="Page actions" onKeyDown={onMenuKey}>
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => {
              void copy();
              closeMenu();
            }}
          >
            <span className="page-action-icon"><Copy size={15} /></span>
            Copy as Markdown
          </button>
          {assistants.map(({ name, href, logo, newTab }) => (
            <a
              key={name}
              role="menuitem"
              href={href}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noreferrer" : undefined}
              tabIndex={-1}
              onClick={closeMenu}
            >
              <span className="page-action-icon">
                <img src={`/assistants/${logo}.svg`} className={`assistant-logo ${logo}`} alt="" width={18} height={18} />
              </span>
              Open in {name}
              <ArrowUpRight size={15} className="page-action-external" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function Outline({ anchors }: { anchors: { id: string; label: string }[] }) {
  const [active, setActive] = useState(anchors[0]?.id);
  useEffect(() => {
    const headings = anchors.map((a) => document.getElementById(a.id)!);
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current =
        bottom && window.scrollY > 0
          ? headings.at(-1)
          : headings.findLast((h) => h.getBoundingClientRect().top <= 135);
      setActive((current ?? headings[0])?.id);
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [anchors]);
  return (
    <nav aria-label="On this page">
      {anchors.map(({ id, label }) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
