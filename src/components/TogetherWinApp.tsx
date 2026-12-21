"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Celebration } from "@/components/Celebration";
import { ExploreView } from "@/components/ExploreView";
import { FamilyView } from "@/components/FamilyView";
import { GroupCreatedBanner } from "@/components/GroupCreatedBanner";
import { GroupSheet } from "@/components/GroupSheet";
import { GroupSwitcher } from "@/components/GroupSwitcher";
import { InstallBanner } from "@/components/InstallBanner";
import { LanguageToggle } from "@/components/LanguageToggle";
import { TodayView } from "@/components/TodayView";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { YouView } from "@/components/YouView";
import type { TabId } from "@/lib/types";

const TABS: { id: TabId; href: string; icon: string; labelKey: "today" | "family" | "explore" | "you" }[] = [
  { id: "today", href: "/", icon: "☀️", labelKey: "today" },
  { id: "family", href: "/family", icon: "🏡", labelKey: "family" },
  { id: "explore", href: "/explore", icon: "🔎", labelKey: "explore" },
  { id: "you", href: "/you", icon: "🌿", labelKey: "you" },
];

function tabFromPath(pathname: string): TabId {
  if (pathname.startsWith("/family")) return "family";
  if (pathname.startsWith("/explore")) return "explore";
  if (pathname.startsWith("/you")) return "you";
  return "today";
}

function Shell() {
  const { ready, state, group, member, createdGroup, t } = useApp();
  const [tab, setTab] = useState<TabId>("today");
  const [sheet, setSheet] = useState<"switch" | "create" | "join" | null>(null);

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
  }

  if (!ready || !state.session || !group || !member) {
    return (
      <>
        <InstallBanner />
        <WelcomeScreen />
      </>
    );
  }

  return (
    <div className="app-shell">
      <InstallBanner />
      <header className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-leaf">
            TogetherWin
          </p>
          <button
            className="mt-0.5 flex max-w-full items-center gap-1 text-left"
            onClick={() => setSheet("switch")}
          >
            <span className="font-display text-xl text-forest-deep">{group.name}</span>
            <span className="text-sm text-muted">▾</span>
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LanguageToggle />
          <button
            className="btn-primary px-3 py-2 text-xs shadow-sm"
            onClick={() => setSheet("create")}
          >
            {t("newGroup")}
          </button>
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
            {t(item.labelKey)}
          </button>
        ))}
      </nav>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-5 pb-28 md:pb-10">
        {createdGroup && tab === "today" && <GroupCreatedBanner />}
        {tab === "today" && <TodayView />}
        {tab === "family" && (
          <FamilyView
            onCreateGroup={() => setSheet("create")}
            onJoinGroup={() => setSheet("join")}
          />
        )}
        {tab === "explore" && <ExploreView />}
        {tab === "you" && <YouView onSwitchGroup={() => setSheet("switch")} />}
      </main>

      <nav className="bottom-nav">
        {TABS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${tab === item.id ? "active" : ""}`}
            onClick={() => go(item.id, item.href)}
          >
            <span>{item.icon}</span>
            {t(item.labelKey)}
          </button>
        ))}
      </nav>

      {sheet === "switch" && (
        <GroupSwitcher
          onClose={() => setSheet(null)}
          onCreate={() => setSheet("create")}
          onJoin={() => setSheet("join")}
        />
      )}
      {sheet === "create" && (
        <GroupSheet
          mode="create"
          onClose={() => setSheet(null)}
          onCreated={() => go("today", "/")}
        />
      )}
      {sheet === "join" && <GroupSheet mode="join" onClose={() => setSheet(null)} />}

      <Celebration />
    </div>
  );
}

export function TogetherWinApp() {
  return <Shell />;
}
