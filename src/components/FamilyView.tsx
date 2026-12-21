"use client";

import { useState } from "react";
import { ReactionPills } from "@/components/ReactionPills";
import { useApp } from "@/components/AppProvider";
import { completionsForDay, rankedMembers, weeklySummary } from "@/lib/game";
import { groupCycle } from "@/lib/group";
import { inviteShareText, whatsappShareUrl } from "@/lib/invite";
import { TIME_ZONE_OPTIONS } from "@/lib/ist";

export function FamilyView({
  onCreateGroup,
  onJoinGroup,
}: {
  onCreateGroup: () => void;
  onJoinGroup: () => void;
}) {
  const {
    group,
    member,
    dayId,
    locale,
    t,
    updateGroupSettings,
    removeMember,
    leaveGroup,
    error,
  } = useApp();
  const cycle = groupCycle(group);
  const [copied, setCopied] = useState(false);
  const [draftName, setDraftName] = useState<string | null>(null);
  const [draftZone, setDraftZone] = useState<string | null>(null);
  const [draftHour, setDraftHour] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!group || !member) return null;

  const name = draftName ?? group.name;
  const timeZone = draftZone ?? cycle.timeZone;
  const resetHour = draftHour ?? cycle.resetHour;

  const doneIds = new Set(completionsForDay(group, dayId).map((item) => item.memberId));
  const daily = group.daily[dayId];
  const shareTemplate = t("inviteShare");
  const week = weeklySummary(group, dayId);

  async function copyCode() {
    if (!group) return;
    await navigator.clipboard.writeText(
      inviteShareText(group.name, group.code, undefined, shareTemplate),
    );
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  async function saveSettings() {
    setBusy(true);
    const ok = await updateGroupSettings({ name, timeZone, resetHour });
    setBusy(false);
    if (ok) {
      setDraftName(null);
      setDraftZone(null);
      setDraftHour(null);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1600);
    }
  }

  return (
    <section className="space-y-4 fade-up">
      <div>
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-leaf">
          {t("familyFriends")}
        </p>
        <h1 className="mt-1 text-3xl text-forest-deep">{group.name}</h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="btn-primary" onClick={onCreateGroup}>
          {t("startNewGroup")}
        </button>
        <button className="btn-ghost" onClick={onJoinGroup}>
          {t("joinWithCodeShort")}
        </button>
      </div>

      <div className="card p-5">
        <p className="text-sm font-bold text-muted">{t("inviteCode")}</p>
        <p className="mt-1 font-display text-4xl tracking-[0.28em] text-forest">{group.code}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn-secondary" onClick={() => void copyCode()}>
            {copied ? t("copied") : t("copyInvite")}
          </button>
          <a
            className="btn-coral"
            href={whatsappShareUrl(group.name, group.code, undefined, shareTemplate)}
            target="_blank"
            rel="noreferrer"
          >
            {t("whatsapp")}
          </a>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">{t("thisWeek")}</h2>
        {week.completions === 0 ? (
          <p className="mt-2 text-sm text-muted">{t("weekQuiet")}</p>
        ) : (
          <>
            <p className="mt-2 text-lg font-extrabold text-forest">
              {t("weekRate", { rate: week.rate })}
            </p>
            {week.top && (
              <p className="mt-1 text-sm text-muted">
                {t("showedUpMost", {
                  name: week.top.name,
                  daysLabel:
                    locale === "hi"
                      ? `${week.topDays} दिन`
                      : `${week.topDays} ${week.topDays === 1 ? "day" : "days"}`,
                })}
              </p>
            )}
          </>
        )}
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">{t("progressBoard")}</h2>
        <p className="mt-1 text-sm text-muted">
          {daily ? t("setByCheer", { name: daily.setByName }) : t("waitingLock")}
        </p>
        <ul className="mt-4 space-y-3">
          {group.members.map((person) => {
            const done = doneIds.has(person.id);
            return (
              <li key={person.id} className="rounded-2xl bg-cream px-3 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{person.avatar}</span>
                  <div>
                    <p className="font-extrabold text-forest-deep">
                      {person.name}
                      {person.id === member.id ? t("youSuffix") : ""}
                    </p>
                    <p className="text-sm text-muted">
                      {done
                        ? t("donePts", { points: daily?.challenge.points ?? 0 })
                        : daily
                          ? t("workingOnIt")
                          : t("waitingDrop")}
                    </p>
                  </div>
                </div>
                {done && (
                  <div className="mt-2">
                    <ReactionPills toMemberId={person.id} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">{t("leaderboard")}</h2>
        <ol className="mt-4 space-y-2">
          {rankedMembers(group).map((person, index) => (
            <li
              key={person.id}
              className="flex items-center justify-between rounded-2xl border border-line px-3 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 font-display text-xl text-coral">{index + 1}</span>
                <span className="text-xl">{person.avatar}</span>
                <span className="font-extrabold">{person.name}</span>
              </div>
              <p className="text-sm font-extrabold text-forest">
                {t("ptsStreak", { points: person.points, streak: person.streak })}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="card space-y-4 p-5">
        <h2 className="text-2xl text-forest-deep">{t("groupSettings")}</h2>
        <label className="block text-sm font-bold">
          {t("renameGroup")}
            <input
            className="field mt-1"
            value={name}
            onChange={(event) => setDraftName(event.target.value)}
          />
        </label>
        <label className="block text-sm font-bold">
          {t("timeZone")}
          <select
            className="field mt-1"
            value={timeZone}
            onChange={(event) => setDraftZone(event.target.value)}
          >
            {TIME_ZONE_OPTIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {locale === "hi" ? item.labelHi : item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-bold">
          {t("resetTime")}
          <select
            className="field mt-1"
            value={resetHour}
            onChange={(event) => setDraftHour(Number(event.target.value))}
          >
            {Array.from({ length: 24 }, (_, hour) => (
              <option key={hour} value={hour}>
                {String(hour).padStart(2, "0")}:00
              </option>
            ))}
          </select>
        </label>
        {error && <p className="text-sm font-bold text-coral-deep">{error}</p>}
        <button className="btn-primary w-full" disabled={busy} onClick={() => void saveSettings()}>
          {saved ? t("settingsSaved") : t("saveSettings")}
        </button>

        <ul className="space-y-2">
          {group.members.map((person) => (
            <li
              key={person.id}
              className="flex items-center justify-between rounded-2xl bg-cream px-3 py-3"
            >
              <span className="font-extrabold">
                {person.avatar} {person.name}
                {person.id === member.id ? t("youSuffix") : ""}
              </span>
              {person.id !== member.id && group.members.length > 1 && (
                <button
                  className="text-sm font-bold text-coral-deep"
                  onClick={() => {
                    if (window.confirm(t("removeMemberConfirm", { name: person.name }))) {
                      void removeMember(person.id);
                    }
                  }}
                >
                  {t("removeMember")}
                </button>
              )}
            </li>
          ))}
        </ul>

        <button
          className="btn-ghost w-full"
          onClick={() => {
            if (window.confirm(t("leaveConfirm", { group: group.name }))) {
              void leaveGroup();
            }
          }}
        >
          {t("leaveGroup")}
        </button>
      </div>
    </section>
  );
}
