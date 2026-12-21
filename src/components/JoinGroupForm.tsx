"use client";

import { FormEvent, useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { AVATARS } from "@/lib/constants";
import { isValidInviteCode, normalizeInviteCode } from "@/lib/invite";
import type { Group } from "@/lib/types";

type JoinStep = "code" | "choose" | "new";

export function JoinGroupForm({
  initialCode = "",
  defaultName = "",
  defaultAvatar = AVATARS[0],
  onJoined,
}: {
  initialCode?: string;
  defaultName?: string;
  defaultAvatar?: string;
  onJoined?: () => void;
}) {
  const { lookupGroup, joinFamily, rejoinFamily, error, clearError, t } = useApp();
  const [code, setCode] = useState(initialCode);
  const [group, setGroup] = useState<Group | null>(null);
  const [step, setStep] = useState<JoinStep>("code");
  const [memberName, setMemberName] = useState(defaultName);
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [busy, setBusy] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookedUp, setLookedUp] = useState("");

  useEffect(() => {
    if (!initialCode) return;
    const frame = window.requestAnimationFrame(() => {
      setCode(initialCode.toUpperCase());
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialCode]);

  async function lookup(nextCode = code) {
    const normalized = normalizeInviteCode(nextCode);
    if (!isValidInviteCode(normalized)) return;
    setBusy(true);
    setLookupError(null);
    clearError();
    const found = await lookupGroup(normalized);
    setBusy(false);
    if (!found) {
      setLookupError(t("groupNotFound"));
      setGroup(null);
      setStep("code");
      return;
    }
    setGroup(found);
    setStep(found.members.length > 0 ? "choose" : "new");
  }

  useEffect(() => {
    if (!isValidInviteCode(code) || group || lookedUp === code) return;
    const timer = window.setTimeout(() => {
      setLookedUp(code);
      void lookup(code);
    }, 0);
    return () => window.clearTimeout(timer);
    // Auto-lookup invite links once a full code is present.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, group, lookedUp]);

  async function onLookup(event: FormEvent) {
    event.preventDefault();
    await lookup();
  }

  async function onJoinNew(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    const joined = await joinFamily({ code, memberName, avatar });
    setBusy(false);
    if (joined) onJoined?.();
  }

  async function reconnect(memberId: string) {
    setBusy(true);
    const joined = await rejoinFamily(code, memberId);
    setBusy(false);
    if (joined) onJoined?.();
  }

  if (step === "code" || !group) {
    return (
      <form className="space-y-4" onSubmit={(event) => void onLookup(event)}>
        <label className="block text-sm font-bold">
          {t("inviteCode")}
          <input
            className="field mt-1 uppercase tracking-[0.3em]"
            value={code}
            onChange={(event) => {
              setGroup(null);
              setCode(event.target.value.toUpperCase());
            }}
            maxLength={6}
            placeholder="WIN482"
            required
          />
        </label>
        {(lookupError || error) && (
          <p className="text-sm font-bold text-coral-deep">{lookupError || error}</p>
        )}
        <button className="btn-primary w-full" disabled={busy || code.length < 6}>
          {busy ? t("lookingUp") : t("lookUpGroup")}
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-cream px-4 py-3">
        <p className="text-xs font-extrabold uppercase tracking-wider text-muted">{group.code}</p>
        <h3 className="text-2xl text-forest-deep">{group.name}</h3>
        <p className="mt-1 text-sm text-muted">{t("membersInGroup", { group: group.name })}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {group.members.map((person) => (
            <span key={person.id} className="rounded-full bg-white px-3 py-1 text-sm font-bold">
              {person.avatar} {person.name}
            </span>
          ))}
        </div>
      </div>

      {step === "choose" && (
        <div className="space-y-3">
          <button className="btn-primary w-full" onClick={() => setStep("new")}>
            {t("joinAsNew")}
          </button>
          <div className="rounded-2xl border border-line p-3">
            <p className="font-extrabold text-forest-deep">{t("alreadyInGroup")}</p>
            <p className="mt-1 text-sm text-muted">{t("tapYourName")}</p>
            <div className="mt-3 grid gap-2">
              {group.members.map((person) => (
                <button
                  key={person.id}
                  className="flex items-center gap-3 rounded-2xl bg-cream px-3 py-3 text-left"
                  disabled={busy}
                  onClick={() => void reconnect(person.id)}
                >
                  <span className="text-2xl">{person.avatar}</span>
                  <span className="font-extrabold">{t("reconnect", { name: person.name })}</span>
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="text-sm font-bold text-muted"
            onClick={() => {
              setGroup(null);
              setStep("code");
            }}
          >
            {t("back")}
          </button>
        </div>
      )}

      {step === "new" && (
        <form className="space-y-4" onSubmit={(event) => void onJoinNew(event)}>
          <label className="block text-sm font-bold">
            {t("yourName")}
            <input
              className="field mt-1"
              value={memberName}
              onChange={(event) => setMemberName(event.target.value)}
              placeholder={t("namePlaceholder")}
              required
            />
          </label>
          <fieldset>
            <legend className="text-sm font-bold">{t("avatar")}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {AVATARS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`h-11 w-11 rounded-2xl text-xl ${
                    avatar === item ? "bg-mint ring-2 ring-forest" : "bg-white"
                  }`}
                  onClick={() => setAvatar(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
          {error && <p className="text-sm font-bold text-coral-deep">{error}</p>}
          <button className="btn-primary w-full" disabled={busy}>
            {t("joinGroup")}
          </button>
          <button
            type="button"
            className="w-full text-sm font-bold text-muted"
            onClick={() => setStep(group.members.length > 0 ? "choose" : "code")}
          >
            {t("back")}
          </button>
        </form>
      )}
    </div>
  );
}
