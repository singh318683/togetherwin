"use client";

import { BADGES } from "@/lib/badges";
import { useApp } from "@/components/AppProvider";
import { localizedChallenge } from "@/lib/challenge-text";
import { graceStatus } from "@/lib/game";
import { groupCycle } from "@/lib/group";
import { pillarLabel } from "@/lib/i18n";
import { formatZoneDateLabel } from "@/lib/ist";

export function YouView({ onSwitchGroup }: { onSwitchGroup: () => void }) {
  const { group, member, locale, t, dayId } = useApp();
  if (!group || !member) return null;

  const cycle = groupCycle(group);
  const grace = graceStatus(member, dayId);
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
            <p className="text-xs font-bold text-muted">{t("points")}</p>
          </div>
          <div className="rounded-2xl bg-cream p-3">
            <p className="font-display text-2xl text-forest">{member.streak}</p>
            <p className="text-xs font-bold text-muted">{t("dayStreak")}</p>
          </div>
          <div className="rounded-2xl bg-cream p-3">
            <p className="font-display text-2xl text-forest">{member.badges.length}</p>
            <p className="text-xs font-bold text-muted">{t("badges")}</p>
          </div>
        </div>
        <p className="mt-4 rounded-2xl bg-cream px-3 py-2 text-sm font-bold text-forest">
          {grace === "protected"
            ? t("graceProtected")
            : grace === "used"
              ? t("graceUsed")
              : t("graceAvailable")}
        </p>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">{t("milestoneBadges")}</h2>
        <div className="mt-4 grid gap-3">
          {BADGES.map((badge) => {
            const earned = member.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl px-3 py-3 ${earned ? "bg-mint" : "bg-cream opacity-70"}`}
              >
                <p className="font-extrabold">
                  {badge.emoji} {locale === "hi" ? badge.nameHi : badge.name}
                </p>
                <p className="text-sm text-muted">
                  {locale === "hi" ? badge.descriptionHi : badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">{t("history")}</h2>
        {myHistory.length === 0 ? (
          <p className="mt-3 text-sm text-muted">{t("historyEmpty")}</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {myHistory.map((entry) => {
              const text = localizedChallenge(entry.challenge, locale);
              return (
                <li key={entry.dayId} className="rounded-2xl border border-line p-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                    {formatZoneDateLabel(entry.dayId, cycle.timeZone, locale === "hi" ? "hi-IN" : "en-IN")} · {pillarLabel(locale, entry.challenge.pillar)}
                  </p>
                  <p className="font-bold text-forest-deep">{text.title}</p>
                  <p className="text-sm text-muted">{t("setBy", { name: entry.setByName })}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <button className="btn-ghost w-full" onClick={onSwitchGroup}>
        {t("switchGroup")}
      </button>
    </section>
  );
}
