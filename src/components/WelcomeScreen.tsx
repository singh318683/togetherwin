"use client";

import { FormEvent, useEffect, useState } from "react";
import { AVATARS, DEMO_GROUP_CODE } from "@/lib/constants";
import { useApp } from "@/components/AppProvider";

type Mode = "home" | "create" | "join";

export function WelcomeScreen() {
  const { startDemo, createFamily, joinFamily, error, clearError } = useApp();
  const [mode, setMode] = useState<Mode>("home");
  const [groupName, setGroupName] = useState("");
  const [memberName, setMemberName] = useState("");
  const [code, setCode] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const invite = params.get("code");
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

  async function onJoin(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    await joinFamily({ code, memberName, avatar });
    setBusy(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 py-8">
      <div className="fade-up">
        <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-leaf">
          TogetherWin
        </p>
        <h1 className="mt-3 text-4xl leading-tight text-forest-deep">
          Small daily health wins, together
        </h1>
        <p className="mt-3 text-base leading-7 text-muted">
          One shared honor-system challenge each day, reset at 9:00 AM IST.
          No calorie diaries. Just a family goal and a single honest tap.
        </p>
      </div>

      {mode === "home" && (
        <div className="mt-8 space-y-3 fade-up">
          <button className="btn-primary w-full" onClick={() => void startDemo()}>
            Open Demo Family
          </button>
          <button className="btn-secondary w-full" onClick={() => setMode("create")}>
            Start a New Group
          </button>
          <button className="btn-ghost w-full" onClick={() => setMode("join")}>
            Join with an invite code
          </button>
          <p className="pt-2 text-center text-sm text-muted">
            Demo invite code: <strong>{DEMO_GROUP_CODE}</strong>
          </p>
        </div>
      )}

      {mode !== "home" && (
        <form
          className="card mt-8 space-y-4 p-5 fade-up"
          onSubmit={mode === "create" ? onCreate : onJoin}
        >
          <button
            type="button"
            className="text-sm font-bold text-leaf"
            onClick={() => {
              clearError();
              setMode("home");
            }}
          >
            ← Back
          </button>
          <h2 className="text-2xl text-forest-deep">
            {mode === "create" ? "Start a New Group" : "Join a group"}
          </h2>
          {mode === "create" && (
            <label className="block text-sm font-bold">
              Group name
              <input
                className="field mt-1"
                value={groupName}
                onChange={(event) => setGroupName(event.target.value)}
                placeholder="Singh Family or College Friends"
                required
              />
            </label>
          )}
          {mode === "join" && (
            <label className="block text-sm font-bold">
              Invite code
              <input
                className="field mt-1 uppercase tracking-[0.3em]"
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                maxLength={6}
                placeholder="SUN429"
                required
              />
            </label>
          )}
          <label className="block text-sm font-bold">
            Your name
            <input
              className="field mt-1"
              value={memberName}
              onChange={(event) => setMemberName(event.target.value)}
              placeholder="Priya"
              required
            />
          </label>
          <fieldset>
            <legend className="text-sm font-bold">Avatar</legend>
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
            {mode === "create" ? "Start a New Group" : "Join group"}
          </button>
        </form>
      )}
    </main>
  );
}
