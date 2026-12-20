"use client";

import { useApp } from "@/components/AppProvider";

export function GroupSwitcher({
  onClose,
  onCreate,
  onJoin,
}: {
  onClose: () => void;
  onCreate: () => void;
  onJoin: () => void;
}) {
  const { state, group, switchGroup, t } = useApp();
  const codes = Object.keys(state.memberships);

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="card sheet space-y-4 p-5" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl text-forest-deep">{t("yourGroups")}</h2>
          <button type="button" className="text-sm font-bold text-muted" onClick={onClose}>
            {t("close")}
          </button>
        </div>
        <ul className="space-y-2">
          {codes.map((code) => {
            const item = state.groups[code];
            if (!item) return null;
            const memberId = state.memberships[code];
            const person = item.members.find((entry) => entry.id === memberId);
            const active = group?.code === code;
            return (
              <li key={code}>
                <button
                  className={`flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left ${
                    active ? "bg-mint" : "bg-cream"
                  }`}
                  onClick={() => {
                    switchGroup(code);
                    onClose();
                  }}
                >
                  <span>
                    <span className="block font-extrabold text-forest-deep">{item.name}</span>
                    <span className="text-sm text-muted">
                      {item.code}
                      {person ? ` · ${person.avatar} ${person.name}` : ""}
                    </span>
                  </span>
                  {active && <span className="text-xs font-extrabold text-forest">{t("current")}</span>}
                </button>
              </li>
            );
          })}
        </ul>
        <button className="btn-primary w-full" onClick={onCreate}>
          {t("newGroup")}
        </button>
        <button className="btn-ghost w-full" onClick={onJoin}>
          {t("joinWithCodeShort")}
        </button>
      </div>
    </div>
  );
}
