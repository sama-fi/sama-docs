"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import {
  Activity,
  ArrowLeftRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  CircleHelp,
  ChartPie,
  CodeXml,
  Database,
  FileClock,
  Merge,
  Menu,
  Moon,
  Orbit,
  Rocket,
  Sun,
  Terminal,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Navigation, SearchEntry } from "@/lib/docs";
import { Search } from "./search";

const icons: Record<string, LucideIcon> = {
  introduction: BookOpen,
  quickstart: Rocket,
  wallet: Wallet,
  markets: ChartNoAxesCombined,
  swap: ArrowLeftRight,
  rebalance: ChartPie,
  circles: Orbit,
  activity: Activity,
  matching: Merge,
  orders: FileClock,
  setup: Terminal,
  api: CodeXml,
  indexer: Database,
  help: CircleHelp,
};

export function Sidebar({ navigation, close }: { navigation: Navigation; close?: () => void }) {
  const current = usePathname().replace(/\/$/, "");
  return (
    <nav aria-label="Documentation">
      {navigation.map(({ group, links }) => (
        <div className="group" key={group}>
          <h2>{group}</h2>
          {links.map(({ slug, href, title }) => {
            const Icon = icons[slug] ?? BookOpen;
            return (
              <Link
                key={slug}
                href={href}
                aria-current={current === href.slice(0, -1) ? "page" : undefined}
                onClick={close}
              >
                <Icon size={17} />
                {title}
              </Link>
            );
          })}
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
