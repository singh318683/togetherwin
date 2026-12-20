"use client";

import { useMemo, useState } from "react";
import { searchChallenges } from "@/data/challenges";
import { useApp } from "@/components/AppProvider";
import { EFFORTS, EFFORT_LABEL, PILLARS, PILLAR_LABEL } from "@/lib/constants";
import { formatCountdown, formatIstClock } from "@/lib/ist";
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

  return (
    <section className="space-y-4 fade-up">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-leaf">
            9:00 AM IST daily drop
          </p>
          <h1 className="mt-1 text-3xl text-forest-deep">Today’s challenge</h1>
        </div>
        <div className="rounded-2xl bg-white px-3 py-2 text-right shadow-sm">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-muted">
            Next drop
          </p>
          <p className="font-display text-lg text-forest">{formatCountdown(countdownMs)}</p>
        </div>
      </div>

      <p className="text-sm text-muted">
        Cycle day {dayId} · IST now {formatIstClock(now)} · Honor system, no food logging.
      </p>

      {!daily && mode === "choose" && (
        <div className="card overflow-hidden p-5">
          <div className="rounded-3xl bg-forest px-5 py-6 text-white">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-amber">
              You’re First Today!
            </p>
            <h2 className="mt-2 text-3xl">Set the family challenge</h2>
            <p className="mt-2 text-sm leading-6 text-mint">
              The 9:00 AM IST slot is open. Whoever jumps first locks today’s win for
              everyone in {group.name}.
            </p>
          </div>
          <div className="mt-4 grid gap-3">
            <button className="btn-coral w-full" onClick={() => void roll()}>
              Auto Pick from 100 challenges
            </button>
            <button className="btn-secondary w-full" onClick={() => setMode("manual")}>
              Manual Challenge
            </button>
          </div>
        </div>
      )}

      {!daily && mode === "auto" && (
        <div className="card p-5">
          <p className="text-sm font-extrabold uppercase tracking-wider text-leaf">
            Auto Pick
          </p>
          <div className={`mt-4 rounded-3xl bg-cream p-5 ${rolling ? "roll-card" : ""}`}>
            <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
              {rolled ? PILLAR_LABEL[rolled.pillar] : "Drawing…"}
            </p>
            <h2 className="mt-2 text-2xl text-forest-deep">
              {rolled?.title ?? "Shuffling the deck"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {rolled?.description ?? "Finding a fresh challenge for the family."}
            </p>
            {rolled && (
              <p className="mt-3 text-sm font-extrabold text-forest">
                {EFFORT_LABEL[rolled.effort]} · +{rolled.points} pts
              </p>
            )}
          </div>
          <div className="mt-4 grid gap-3">
            <button
              className="btn-primary w-full"
              disabled={!rolled || rolling || locking}
              onClick={() => rolled && void lock(rolled, "auto")}
            >
              Lock this challenge
            </button>
            <button
              className="btn-ghost w-full"
              disabled={rolling || rerollsLeft < 1}
              onClick={() => void roll(true)}
            >
              {rerollsLeft > 0 ? "One re-roll left" : "Re-roll used"}
            </button>
            <button className="text-sm font-bold text-muted" onClick={() => setMode("choose")}>
              Back
            </button>
          </div>
        </div>
      )}

      {!daily && mode === "manual" && (
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl text-forest-deep">Pick a challenge</h2>
            <button className="text-sm font-bold text-leaf" onClick={() => setMode("custom")}>
              Write custom
            </button>
          </div>
          <input
            className="field mt-4"
            placeholder="Search the 100-challenge pool"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              className={`chip ${pillar === "all" ? "active" : ""}`}
              onClick={() => setPillar("all")}
            >
              All pillars
            </button>
            {PILLARS.map((item) => (
              <button
                key={item.id}
                className={`chip ${pillar === item.id ? "active" : ""}`}
                onClick={() => setPillar(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              className={`chip ${effort === "all" ? "active" : ""}`}
              onClick={() => setEffort("all")}
            >
              All effort
            </button>
            {EFFORTS.map((item) => (
              <button
                key={item.id}
                className={`chip ${effort === item.id ? "active" : ""}`}
                onClick={() => setEffort(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 max-h-80 space-y-2 overflow-auto pr-1">
            {filtered.map((item) => (
              <button
                key={item.id}
                className="w-full rounded-2xl border border-line bg-white p-3 text-left"
                onClick={() => void lock(item, "manual")}
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                  {PILLAR_LABEL[item.pillar]} · +{item.points} pts
                </p>
                <p className="font-bold text-forest-deep">{item.title}</p>
              </button>
            ))}
          </div>
          <button className="mt-4 text-sm font-bold text-muted" onClick={() => setMode("choose")}>
            Back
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
          <h2 className="text-2xl text-forest-deep">Custom family challenge</h2>
          <input
            className="field"
            placeholder="Title"
            value={customTitle}
            onChange={(event) => setCustomTitle(event.target.value)}
            required
          />
          <textarea
            className="field min-h-24"
            placeholder="Short description"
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
                {item.label}
              </option>
            ))}
          </select>
          <label className="block text-sm font-bold">
            Points ({customPoints})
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
            Lock custom challenge
          </button>
          <button type="button" className="text-sm font-bold text-muted" onClick={() => setMode("manual")}>
            Back to pool
          </button>
        </form>
      )}

      {daily && (
        <article className="card overflow-hidden">
          <div className="bg-forest px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber">
                {PILLAR_LABEL[daily.challenge.pillar]} · +{daily.challenge.points} pts
              </p>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold">
                Set by {daily.setByName}
              </span>
            </div>
            <h2 className="mt-3 text-3xl">{daily.challenge.title}</h2>
          </div>
          <div className="space-y-4 p-5">
            <p className="leading-7 text-muted">{daily.challenge.description}</p>
            <p className="text-sm text-muted">
              Follow it at your own pace and tap once before the next 9:00 AM IST reset.
            </p>
            {done ? (
              <div className="rounded-2xl bg-mint px-4 py-3 font-extrabold text-forest">
                You did it. +{daily.challenge.points} pts are on the board.
              </div>
            ) : (
              <button className="btn-coral w-full text-lg" onClick={() => void completeToday()}>
                I Did It!
              </button>
            )}
          </div>
        </article>
      )}
    </section>
  );
}
