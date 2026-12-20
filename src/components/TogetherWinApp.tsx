"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Celebration } from "@/components/Celebration";
import { DemoControls } from "@/components/DemoControls";
import { ExploreView } from "@/components/ExploreView";
import { FamilyView } from "@/components/FamilyView";
import { TodayView } from "@/components/TodayView";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { YouView } from "@/components/YouView";
import type { TabId } from "@/lib/types";

const TABS: { id: TabId; href: string; label: string; icon: string }[] = [
  { id: "today", href: "/", label: "Today", icon: "☀️" },
  { id: "family", href: "/family", label: "Family", icon: "🏡" },
  { id: "explore", href: "/explore", label: "Explore", icon: "🔎" },
  { id: "you", href: "/you", label: "You", icon: "🌿" },
];

function tabFromPath(pathname: string): TabId {
  if (pathname.startsWith("/family")) return "family";
  if (pathname.startsWith("/explore")) return "explore";
  if (pathname.startsWith("/you")) return "you";
  return "today";
}

function Shell() {
  const { ready, state, group, member, toggleDemoControls } = useApp();
  const [tab, setTab] = useState<TabId>("today");

  useEffect(() => {
    const sync = () => setTab(tabFromPath(window.location.pathname));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function go(next: TabId, href: string) {
    setTab(next);
    window.history.pushState({}, "", href);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (state.demoControlsOpen) toggleDemoControls();
  }

  if (!ready || !state.session || !group || !member) {
    return <WelcomeScreen />;
  }

  return (
    <div className="app-shell">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 pt-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-leaf">
            TogetherWin
          </p>
          <p className="font-display text-xl text-forest-deep">{group.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <DemoControls />
          <div className="rounded-full bg-white px-3 py-2 text-sm font-extrabold shadow-sm">
            {member.avatar} {member.name} · {member.streak}d
          </div>
        </div>
      </header>

      <nav className="desktop-nav mx-auto mt-4 w-full max-w-3xl">
        {TABS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${tab === item.id ? "active" : ""}`}
            onClick={() => go(item.id, item.href)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-5 pb-28 md:pb-10">
        {tab === "today" && <TodayView />}
        {tab === "family" && <FamilyView />}
        {tab === "explore" && <ExploreView />}
        {tab === "you" && <YouView />}
      </main>

      <nav className="bottom-nav">
        {TABS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${tab === item.id ? "active" : ""}`}
            onClick={() => go(item.id, item.href)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <Celebration />
    </div>
  );
}

export function TogetherWinApp() {
  return <Shell />;
}
