"use client";

import { useMemo, useState } from "react";
import { searchChallenges } from "@/data/challenges";
import { ReactionPills } from "@/components/ReactionPills";
import { useApp } from "@/components/AppProvider";
import { localizedChallenge } from "@/lib/challenge-text";
import { EFFORTS, PILLARS } from "@/lib/constants";
import { completionsForDay } from "@/lib/game";
import { groupCycle } from "@/lib/group";
import { effortLabel, pillarLabel } from "@/lib/i18n";
import { inviteLink, whatsappTextUrl } from "@/lib/invite";
import {
  formatCountdown,
  formatResetLabel,
  formatZoneClock,
  timeZoneShortLabel,
} from "@/lib/ist";
import type { Challenge, Effort, Pillar } from "@/lib/types";

type PickerMode = "choose" | "auto" | "manual" | "custom";

export function TodayView() {
  const {
    group,
    member,
    dayId,
    now,
    countdownMs,
    drawAutoChallenge,
    lockChallenge,
    completeToday,
    makeCustomChallenge,
    locale,
    t,
  } = useApp();
  const daily = group?.daily[dayId];
  const done = Boolean(
    group && member && group.completions.some((item) => item.memberId === member.id && item.dayId === dayId),
  );

  const [mode, setMode] = useState<PickerMode>("choose");
  const [rolled, setRolled] = useState<Challenge | null>(null);
  const [rolling, setRolling] = useState(false);
  const [rerollsLeft, setRerollsLeft] = useState(1);
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<Pillar | "all">("all");
  const [effort, setEffort] = useState<Effort | "all">("all");
  const [customTitle, setCustomTitle] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [customPillar, setCustomPillar] = useState<Pillar>("movement");
  const [customPoints, setCustomPoints] = useState(35);
  const [locking, setLocking] = useState(false);

  const filtered = useMemo(
    () => searchChallenges({ query, pillar, effort }),
    [query, pillar, effort],
  );

  if (!group || !member) return null;

  const cycle = groupCycle(group);
  const resetLabel = formatResetLabel(cycle.resetHour, cycle.timeZone, locale === "hi" ? "hi-IN" : "en-IN");
  const zoneLabel = timeZoneShortLabel(cycle.timeZone, locale);
  const rolledText = rolled ? localizedChallenge(rolled, locale) : null;
  const dailyText = daily ? localizedChallenge(daily.challenge, locale) : null;
  const doneIds = new Set(completionsForDay(group, dayId).map((item) => item.memberId));
  const groupLink = inviteLink(group.code);

  async function roll(isReroll = false) {
    setMode("auto");
    if (isReroll) setRerollsLeft((value) => Math.max(0, value - 1));
    setRolling(true);
    const timer = window.setInterval(() => {
      setRolled(drawAutoChallenge());
    }, 90);
    await new Promise((resolve) => window.setTimeout(resolve, 1100));
    window.clearInterval(timer);
    setRolled(drawAutoChallenge());
    setRolling(false);
  }

  async function lock(challenge: Challenge, source: "auto" | "manual" | "custom") {
    setLocking(true);
    await lockChallenge(challenge, source);
    setLocking(false);
    setMode("choose");
  }

  const challengeShare = dailyText
    ? whatsappTextUrl(
        t("challengeShare", {
          group: group.name,
          title: dailyText.title,
          link: groupLink,
        }),
      )
    : "";
  const winShare = dailyText
    ? whatsappTextUrl(
        t("winShare", {
          name: member.name,
          title: dailyText.title,
          streak: member.streak,
          group: group.name,
          link: groupLink,
        }),
      )
    : "";

  return (
    <section className="space-y-4 fade-up">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-leaf">
            {t("dailyDrop", { time: resetLabel, zone: zoneLabel })}
          </p>
          <h1 className="mt-1 text-3xl text-forest-deep">{t("todaysChallenge")}</h1>
        </div>
        <div className="rounded-2xl bg-white px-3 py-2 text-right shadow-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
            {t("nextDrop")}
          </p>
          <p className="font-display text-lg text-forest">{formatCountdown(countdownMs)}</p>
        </div>
      </div>

      <p className="text-sm text-muted">
        {t("cycleLine", {
          day: dayId,
          time: formatZoneClock(now, cycle.timeZone, locale === "hi" ? "hi-IN" : "en-IN"),
          zone: zoneLabel,
        })}
      </p>

      {!daily && mode === "choose" && (
        <div className="card overflow-hidden p-5">
          <div className="rounded-3xl bg-forest px-5 py-6 text-white">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-amber">
              {t("firstToday")}
            </p>
            <h2 className="mt-2 text-3xl">{t("setFamilyChallenge")}</h2>
            <p className="mt-2 text-sm leading-6 text-mint">
              {t("firstTodayBody", { group: group.name, time: resetLabel, zone: zoneLabel })}
            </p>
          </div>
          <div className="mt-4 grid gap-3">
            <button className="btn-coral w-full" onClick={() => void roll()}>
              {t("autoPick")}
            </button>
            <button className="btn-secondary w-full" onClick={() => setMode("manual")}>
              {t("manualChallenge")}
            </button>
          </div>
        </div>
      )}

      {!daily && mode === "auto" && (
        <div className="card p-5">
          <p className="text-sm font-extrabold uppercase tracking-wider text-leaf">
            {t("autoPickShort")}
          </p>
          <div className={`mt-4 rounded-3xl bg-cream p-5 ${rolling ? "roll-card" : ""}`}>
            <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
              {rolled ? pillarLabel(locale, rolled.pillar) : t("drawing")}
            </p>
            <h2 className="mt-2 text-2xl text-forest-deep">
              {rolledText?.title ?? t("shuffling")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {rolledText?.description ?? t("findingChallenge")}
            </p>
            {rolled && rolledText && (
              <>
                <p className="mt-3 text-sm font-extrabold text-forest">
                  {effortLabel(locale, rolled.effort)} · +{rolled.points} {t("pts")}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {t("lighterOption", { note: rolledText.lighterVersion })}
                </p>
              </>
            )}
          </div>
          <div className="mt-4 grid gap-3">
            <button
              className="btn-primary w-full"
              disabled={!rolled || rolling || locking}
              onClick={() => rolled && void lock(rolled, "auto")}
            >
              {t("lockChallenge")}
            </button>
            <button
              className="btn-ghost w-full"
              disabled={rolling || rerollsLeft < 1}
              onClick={() => void roll(true)}
            >
              {rerollsLeft > 0 ? t("oneReroll") : t("rerollUsed")}
            </button>
            <button className="text-sm font-bold text-muted" onClick={() => setMode("choose")}>
              {t("back")}
            </button>
          </div>
        </div>
      )}

      {!daily && mode === "manual" && (
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl text-forest-deep">{t("pickChallenge")}</h2>
            <button className="text-sm font-bold text-leaf" onClick={() => setMode("custom")}>
              {t("writeCustom")}
            </button>
          </div>
          <input
            className="field mt-4"
            placeholder={t("searchPool")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              className={`chip ${pillar === "all" ? "active" : ""}`}
              onClick={() => setPillar("all")}
            >
              {t("allPillars")}
            </button>
            {PILLARS.map((item) => (
              <button
                key={item.id}
                className={`chip ${pillar === item.id ? "active" : ""}`}
                onClick={() => setPillar(item.id)}
              >
                {pillarLabel(locale, item.id)}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              className={`chip ${effort === "all" ? "active" : ""}`}
              onClick={() => setEffort("all")}
            >
              {t("allEffort")}
            </button>
            {EFFORTS.map((item) => (
              <button
                key={item.id}
                className={`chip ${effort === item.id ? "active" : ""}`}
                onClick={() => setEffort(item.id)}
              >
                {effortLabel(locale, item.id)}
              </button>
            ))}
          </div>
          <div className="mt-4 max-h-80 space-y-2 overflow-auto pr-1">
            {filtered.map((item) => {
              const text = localizedChallenge(item, locale);
              return (
                <button
                  key={item.id}
                  className="w-full rounded-2xl border border-line bg-white p-3 text-left"
                  onClick={() => void lock(item, "manual")}
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                    {pillarLabel(locale, item.pillar)} · +{item.points} {t("pts")}
                  </p>
                  <p className="font-bold text-forest-deep">{text.title}</p>
                </button>
              );
            })}
          </div>
          <button className="mt-4 text-sm font-bold text-muted" onClick={() => setMode("choose")}>
            {t("back")}
          </button>
        </div>
      )}

      {!daily && mode === "custom" && (
        <form
          className="card space-y-3 p-5"
          onSubmit={(event) => {
            event.preventDefault();
            void lock(
              makeCustomChallenge({
                title: customTitle,
                description: customDescription,
                pillar: customPillar,
                points: customPoints,
              }),
              "custom",
            );
          }}
        >
          <h2 className="text-2xl text-forest-deep">{t("customChallenge")}</h2>
          <input
            className="field"
            placeholder={t("title")}
            value={customTitle}
            onChange={(event) => setCustomTitle(event.target.value)}
            required
          />
          <textarea
            className="field min-h-24"
            placeholder={t("shortDescription")}
            value={customDescription}
            onChange={(event) => setCustomDescription(event.target.value)}
            required
          />
          <select
            className="field"
            value={customPillar}
            onChange={(event) => setCustomPillar(event.target.value as Pillar)}
          >
            {PILLARS.map((item) => (
              <option key={item.id} value={item.id}>
                {pillarLabel(locale, item.id)}
              </option>
            ))}
          </select>
          <label className="block text-sm font-bold">
            {t("points")} ({customPoints})
            <input
              className="mt-2 w-full"
              type="range"
              min={20}
              max={60}
              step={5}
              value={customPoints}
              onChange={(event) => setCustomPoints(Number(event.target.value))}
            />
          </label>
          <button className="btn-primary w-full" disabled={locking}>
            {t("lockCustom")}
          </button>
          <button type="button" className="text-sm font-bold text-muted" onClick={() => setMode("manual")}>
            {t("backToPool")}
          </button>
        </form>
      )}

      {daily && dailyText && (
        <article className="card overflow-hidden">
          <div className="bg-forest px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber">
                {pillarLabel(locale, daily.challenge.pillar)} · +{daily.challenge.points} {t("pts")}
              </p>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold">
                {t("setBy", { name: daily.setByName })}
              </span>
            </div>
            <h2 className="mt-3 text-3xl">{dailyText.title}</h2>
          </div>
          <div className="space-y-4 p-5">
            <p className="leading-7 text-muted">{dailyText.description}</p>
            <p className="rounded-2xl bg-cream px-4 py-3 text-sm text-forest-deep">
              {t("lighterOption", { note: dailyText.lighterVersion })}
            </p>
            <p className="text-sm text-muted">
              {t("followPace", { time: resetLabel, zone: zoneLabel })}
            </p>
            {done ? (
              <div className="rounded-2xl bg-mint px-4 py-3 font-extrabold text-forest">
                {t("didItBoard", { points: daily.challenge.points })}
              </div>
            ) : (
              <button className="btn-coral w-full text-lg" onClick={() => void completeToday()}>
                {t("didIt")}
              </button>
            )}
            <a className="btn-secondary w-full" href={challengeShare} target="_blank" rel="noreferrer">
              {t("shareChallengeWhatsapp")}
            </a>
            {done && (
              <a className="btn-coral w-full" href={winShare} target="_blank" rel="noreferrer">
                {t("shareWinWhatsapp")}
              </a>
            )}
          </div>
        </article>
      )}

      {daily && (
        <div className="card p-5">
          <h2 className="text-2xl text-forest-deep">{t("progressBoard")}</h2>
          <ul className="mt-4 space-y-3">
            {group.members.map((person) => {
              const finished = doneIds.has(person.id);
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
                        {finished
                          ? t("donePts", { points: daily.challenge.points })
                          : t("workingOnIt")}
                      </p>
                    </div>
                  </div>
                  {finished && (
                    <div className="mt-2">
                      <ReactionPills toMemberId={person.id} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
