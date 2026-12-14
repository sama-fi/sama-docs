"use client";

import { useState, useEffect } from "react";
import { Check, Copy } from "lucide-react";

export function CopyPage({ markdown }: { markdown: string }) {
  const [label, setLabel] = useState("Copy page");
  useEffect(() => {
    if (label === "Copy page") return;
    const timer = setTimeout(() => setLabel("Copy page"), 2100);
    return () => clearTimeout(timer);
  }, [label]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setLabel("Copied");
    } catch {
      setLabel("Copy blocked");
    }
  }
  return (
    <button className="copy" onClick={copy} aria-live="polite" title="Copy page as Markdown">
      {label === "Copied" ? <Check size={15} /> : <Copy size={15} />}
      {label}
    </button>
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
