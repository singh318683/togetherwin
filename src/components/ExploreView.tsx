"use client";

import { useMemo, useState } from "react";
import { CHALLENGE_COUNT, searchChallenges } from "@/data/challenges";
import { EFFORTS, EFFORT_LABEL, PILLARS, PILLAR_LABEL } from "@/lib/constants";
import type { Effort, Pillar } from "@/lib/types";

export function ExploreView() {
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
          Curated library
        </p>
        <h1 className="mt-1 text-3xl text-forest-deep">100-Challenge Explorer</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {CHALLENGE_COUNT} inclusive, honor-system challenges across four pillars.
          Filter by effort, search a keyword, and keep the week feeling fresh.
        </p>
      </div>

      <input
        className="field"
        placeholder="Search walks, water, sleep, meals…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="flex flex-wrap gap-2">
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
      <div className="flex flex-wrap gap-2">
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
            {item.label} · {item.range}
          </button>
        ))}
      </div>

      <p className="text-sm font-bold text-muted">{results.length} challenges</p>
      <div className="space-y-3">
        {results.map((item) => (
          <article key={item.id} className="card p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
              {PILLAR_LABEL[item.pillar]} · {EFFORT_LABEL[item.effort]} · +{item.points} pts
            </p>
            <h2 className="mt-1 text-xl text-forest-deep">{item.title}</h2>
            <p className="mt-1 text-sm leading-6 text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
