"use client";

import { FormEvent, useEffect, useState } from "react";
import { JoinGroupForm } from "@/components/JoinGroupForm";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useApp } from "@/components/AppProvider";
import { AVATARS } from "@/lib/constants";

type Mode = "home" | "create" | "join";

export function WelcomeScreen() {
  const { createFamily, error, clearError, t } = useApp();
  const [mode, setMode] = useState<Mode>("home");
  const [groupName, setGroupName] = useState("");
  const [memberName, setMemberName] = useState("");
  const [code, setCode] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const invite = params.get("join") || params.get("code");
    if (!invite) return;
    const frame = window.requestAnimationFrame(() => {
      setCode(invite.toUpperCase());
      setMode("join");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  async function onCreate(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    await createFamily({ groupName, memberName, avatar });
    setBusy(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 py-8">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-leaf">
          TogetherWin
        </p>
        <LanguageToggle />
      </div>
      <div className="fade-up mt-4">
        <h1 className="text-4xl leading-tight text-forest-deep">{t("tagline")}</h1>
        <p className="mt-3 text-base leading-7 text-muted">{t("welcomeBody")}</p>
      </div>

      {mode === "home" && (
        <div className="mt-8 space-y-3 fade-up">
          <button className="btn-primary w-full" onClick={() => setMode("create")}>
            {t("startNewGroup")}
          </button>
          <button className="btn-ghost w-full" onClick={() => setMode("join")}>
            {t("joinWithCode")}
          </button>
        </div>
      )}

      {mode === "create" && (
        <form className="card mt-8 space-y-4 p-5 fade-up" onSubmit={onCreate}>
          <button
            type="button"
            className="text-sm font-bold text-leaf"
            onClick={() => {
              clearError();
              setMode("home");
            }}
          >
            {t("back")}
          </button>
          <h2 className="text-2xl text-forest-deep">{t("startNewGroup")}</h2>
          <label className="block text-sm font-bold">
            {t("groupName")}
            <input
              className="field mt-1"
              value={groupName}
              onChange={(event) => setGroupName(event.target.value)}
              placeholder={t("groupNamePlaceholder")}
              required
            />
          </label>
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
            {t("startNewGroup")}
          </button>
        </form>
      )}

      {mode === "join" && (
        <div className="card mt-8 space-y-4 p-5 fade-up">
          <button
            type="button"
            className="text-sm font-bold text-leaf"
            onClick={() => {
              clearError();
              setMode("home");
            }}
          >
            {t("back")}
          </button>
          <h2 className="text-2xl text-forest-deep">{t("joinWithCode")}</h2>
          <JoinGroupForm initialCode={code} />
        </div>
      )}
    </main>
  );
}
