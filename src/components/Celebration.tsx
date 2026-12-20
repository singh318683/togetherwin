"use client";

import { badgeById } from "@/lib/badges";
import { useApp } from "@/components/AppProvider";

const COLORS = ["#E07A5F", "#E9B44C", "#40916C", "#1B4D3E", "#F4A261"];

export function Celebration() {
  const { celebration, dismissCelebration, locale, t } = useApp();
  if (!celebration) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-forest-deep/40 px-5">
      <div className="card celebrate relative w-full max-w-sm overflow-hidden p-6 text-center">
        <div className="confetti">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              style={{
                left: `${(index * 17) % 100}%`,
                background: COLORS[index % COLORS.length],
                animationDelay: `${index * 40}ms`,
              }}
            />
          ))}
        </div>
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-leaf">
          {t("honorWin")}
        </p>
        <h2 className="mt-2 text-3xl text-forest-deep">{t("youDidIt")}</h2>
        <p className="mt-2 text-lg font-extrabold text-coral">
          +{celebration.points} {t("pts")}
        </p>
        <p className="mt-1 text-sm text-muted">{t("streakDays", { streak: celebration.streak })}</p>
        {celebration.badges.length > 0 && (
          <div className="mt-4 space-y-1">
            {celebration.badges.map((id) => {
              const badge = badgeById(id);
              const name = locale === "hi" ? badge?.nameHi : badge?.name;
              return (
                <p key={id} className="text-sm font-bold text-forest">
                  {badge?.emoji} {t("unlocked", { name: name ?? id })}
                </p>
              );
            })}
          </div>
        )}
        <button className="btn-primary mt-5 w-full" onClick={dismissCelebration}>
          {t("keepGoing")}
        </button>
      </div>
    </div>
  );
}
