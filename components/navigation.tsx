"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import type { Navigation, SearchEntry } from "@/lib/docs";
import { Search } from "./search";

/** Slugs with their own glyph in navigation-icons.svg; newer guides borrow the closest one. */
const ownIcons = new Set([
  "introduction", "quickstart", "wallet", "markets", "swap", "rebalance", "circles",
  "activity", "matching", "orders", "setup", "api", "indexer", "help",
]);
const borrowed: Record<string, string> = {
  "why-sama": "introduction",
  "smart-advice": "rebalance",
  rounds: "activity",
  settlement: "orders",
  leftovers: "swap",
  assets: "markets",
  security: "wallet",
  verification: "matching",
  architecture: "setup",
  solana: "setup",
  coingecko: "markets",
  roadmap: "activity",
  contract: "api",
  signing: "orders",
  glossary: "introduction",
  faq: "help",
  limitations: "help",
  brand: "circles",
};
const iconFor = (slug: string) => (ownIcons.has(slug) ? slug : (borrowed[slug] ?? "introduction"));

export function Sidebar({ navigation, close }: { navigation: Navigation; close?: () => void }) {
  const current = usePathname().replace(/\/$/, "");
  return (
    <nav aria-label="Documentation">
      {navigation.map(({ group, links }) => (
        <div className="group" key={group}>
          <h2>{group}</h2>
          {links.map(({ slug, href, label }) => (
            <Link
              key={slug}
              href={href}
              aria-current={current === href.slice(0, -1) ? "page" : undefined}
              onClick={close}
            >
              <svg className="sidebar-icon" width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
                <use href={`/navigation-icons.svg#${iconFor(slug)}`} />
              </svg>
              <span className="sidebar-label">{label}</span>
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* Storage may be disabled. */
  }
}

type HeaderProps = { navigation: Navigation; entries: SearchEntry[]; appUrl: string };

export function Header({ navigation, entries, appUrl }: HeaderProps) {
  const drawer = useRef<HTMLDialogElement>(null);
  const dismiss = () => drawer.current?.close();
  const launch = (
    <a className="launch" href={appUrl} target="_blank" rel="noreferrer">
      Open app
      <ArrowUpRight size={16} />
    </a>
  );
  return (
    <header>
      <div className="top">
        <div className="brand-area">
          <button className="icon menu" aria-label="Open menu" onClick={() => drawer.current?.showModal()}>
            <Menu />
          </button>
          <Link className="brand" href="/" aria-label="SAMA Docs home">
            <span />
            Docs
          </Link>
        </div>
        <Search entries={entries} />
        <div className="actions">
          <button className="icon theme" aria-label="Toggle color theme" onClick={toggleTheme}>
            <Moon className="moon" />
            <Sun className="sun" />
          </button>
          {launch}
        </div>
        <dialog
          className="drawer"
          aria-label="Menu"
          ref={drawer}
          onClick={(e) => {
            if (e.target === e.currentTarget) dismiss();
          }}
        >
          <div>
            <div className="drawer-top">
              {launch}
              <button className="icon" aria-label="Close menu" onClick={dismiss}>
                <X />
              </button>
            </div>
            <Sidebar navigation={navigation} close={dismiss} />
          </div>
        </dialog>
      </div>
    </header>
  );
}
