"use client";

import { BADGES } from "@/lib/badges";
import { useApp } from "@/components/AppProvider";
import { formatIstDateLabel } from "@/lib/ist";
import { PILLAR_LABEL } from "@/lib/constants";

export function YouView({ onSwitchGroup }: { onSwitchGroup: () => void }) {
  const { group, member } = useApp();
  if (!group || !member) return null;

  const myHistory = group.history.filter((entry) =>
    entry.completedMemberIds.includes(member.id),
  );

  return (
    <section className="space-y-4 fade-up">
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-mint text-3xl">
            {member.avatar}
          </div>
          <div>
            <h1 className="text-3xl text-forest-deep">{member.name}</h1>
            <p className="text-sm text-muted">{group.name}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-cream p-3">
            <p className="font-display text-2xl text-forest">{member.points}</p>
            <p className="text-xs font-bold text-muted">Points</p>
          </div>
          <div className="rounded-2xl bg-cream p-3">
            <p className="font-display text-2xl text-forest">{member.streak}</p>
            <p className="text-xs font-bold text-muted">Day streak</p>
          </div>
          <div className="rounded-2xl bg-cream p-3">
            <p className="font-display text-2xl text-forest">{member.badges.length}</p>
            <p className="text-xs font-bold text-muted">Badges</p>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">Milestone badges</h2>
        <div className="mt-4 grid gap-3">
          {BADGES.map((badge) => {
            const earned = member.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl px-3 py-3 ${earned ? "bg-mint" : "bg-cream opacity-70"}`}
              >
                <p className="font-extrabold">
                  {badge.emoji} {badge.name}
                </p>
                <p className="text-sm text-muted">{badge.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">Past challenge history</h2>
        {myHistory.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Your completed days will land here.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {myHistory.map((entry) => (
              <li key={entry.dayId} className="rounded-2xl border border-line p-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                  {formatIstDateLabel(entry.dayId)} · {PILLAR_LABEL[entry.challenge.pillar]}
                </p>
                <p className="font-bold text-forest-deep">{entry.challenge.title}</p>
                <p className="text-sm text-muted">Set by {entry.setByName}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button className="btn-ghost w-full" onClick={onSwitchGroup}>
        Switch group
      </button>
    </section>
  );
}
