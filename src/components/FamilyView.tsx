"use client";

import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { alreadyCheered, completionsForDay, rankedMembers } from "@/lib/game";
import { inviteShareText, whatsappShareUrl } from "@/lib/invite";

export function FamilyView({
  onCreateGroup,
  onJoinGroup,
}: {
  onCreateGroup: () => void;
  onJoinGroup: () => void;
}) {
  const { group, member, dayId, cheer } = useApp();
  const [copied, setCopied] = useState(false);
  if (!group || !member) return null;

  const doneIds = new Set(completionsForDay(group, dayId).map((item) => item.memberId));
  const daily = group.daily[dayId];

  async function copyCode() {
    if (!group) return;
    await navigator.clipboard.writeText(inviteShareText(group.name, group.code));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="space-y-4 fade-up">
      <div>
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-leaf">
          Family & friends
        </p>
        <h1 className="mt-1 text-3xl text-forest-deep">{group.name}</h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="btn-primary" onClick={onCreateGroup}>
          Start a New Group
        </button>
        <button className="btn-ghost" onClick={onJoinGroup}>
          Join with Code
        </button>
      </div>

      <div className="card p-5">
        <p className="text-sm font-bold text-muted">Invite code</p>
        <p className="mt-1 font-display text-4xl tracking-[0.28em] text-forest">{group.code}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn-secondary" onClick={() => void copyCode()}>
            {copied ? "Copied" : "Copy invite"}
          </button>
          <a
            className="btn-coral"
            href={whatsappShareUrl(group.name, group.code)}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">Today’s Progress Board</h2>
        <p className="mt-1 text-sm text-muted">
          {daily
            ? `Set by ${daily.setByName}. Cheer anyone still working on it.`
            : "Waiting for the first person to lock today’s challenge."}
        </p>
        <ul className="mt-4 space-y-3">
          {group.members.map((person) => {
            const done = doneIds.has(person.id);
            const cheered = alreadyCheered(group, member.id, person.id, dayId);
            return (
              <li
                key={person.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-cream px-3 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{person.avatar}</span>
                  <div>
                    <p className="font-extrabold text-forest-deep">
                      {person.name}
                      {person.id === member.id ? " · you" : ""}
                    </p>
                    <p className="text-sm text-muted">
                      {done
                        ? `Done · +${daily?.challenge.points ?? 0} pts`
                        : daily
                          ? "Working on it…"
                          : "Waiting for today’s drop"}
                    </p>
                  </div>
                </div>
                {person.id !== member.id && (
                  <button
                    className="btn-ghost px-3 py-2 text-sm"
                    disabled={cheered}
                    onClick={() => void cheer(person.id)}
                  >
                    {cheered ? "Cheered" : "Cheer"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card p-5">
        <h2 className="text-2xl text-forest-deep">Family Leaderboard</h2>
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
                {person.points} pts · {person.streak}d
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
