"use client";

import { useMemo, useState } from "react";
import { CHALLENGE_COUNT, searchChallenges } from "@/data/challenges";
import { useApp } from "@/components/AppProvider";
import { localizedChallenge } from "@/lib/challenge-text";
import { EFFORTS, PILLARS } from "@/lib/constants";
import { effortLabel, pillarLabel } from "@/lib/i18n";
import type { Effort, Pillar } from "@/lib/types";

export function ExploreView() {
  const { locale, t } = useApp();
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<Pillar | "all">("all");
  const [effort, setEffort] = useState<Effort | "all">("all");
  const results = useMemo(
    () => searchChallenges({ query, pillar, effort }),
    [query, pillar, effort],
  );

  return (
    <section className="space-y-4 fade-up">
      <div>
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-leaf">
          {t("curated")}
        </p>
        <h1 className="mt-1 text-3xl text-forest-deep">{t("explorerTitle")}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {t("explorerBody", { count: CHALLENGE_COUNT })}
        </p>
      </div>

      <input
        className="field"
        placeholder={t("searchExplore")}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="flex flex-wrap gap-2">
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
      <div className="flex flex-wrap gap-2">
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
            {effortLabel(locale, item.id)} · {item.range} {t("pts")}
          </button>
        ))}
      </div>

      <p className="text-sm font-bold text-muted">{t("challengeCount", { count: results.length })}</p>
      <div className="space-y-3">
        {results.map((item) => {
          const text = localizedChallenge(item, locale);
          return (
            <article key={item.id} className="card p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                {pillarLabel(locale, item.pillar)} · {effortLabel(locale, item.effort)} · +{item.points} {t("pts")}
              </p>
              <h2 className="mt-1 text-xl text-forest-deep">{text.title}</h2>
              <p className="mt-1 text-sm leading-6 text-muted">{text.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
