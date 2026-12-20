"use client";

import { FormEvent, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { AVATARS } from "@/lib/constants";

type SheetMode = "create" | "join";

export function GroupSheet({
  mode,
  onClose,
  onCreated,
}: {
  mode: SheetMode;
  onClose: () => void;
  onCreated?: () => void;
}) {
  const { createFamily, joinFamily, error, clearError, member, t } = useApp();
  const [groupName, setGroupName] = useState("");
  const [memberName, setMemberName] = useState(member?.name ?? "");
  const [code, setCode] = useState("");
  const [avatar, setAvatar] = useState(member?.avatar ?? AVATARS[0]);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    if (mode === "create") {
      const created = await createFamily({ groupName, memberName, avatar });
      setBusy(false);
      if (created) {
        onCreated?.();
        onClose();
      }
      return;
    }
    const joined = await joinFamily({ code, memberName, avatar });
    setBusy(false);
    if (joined) onClose();
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <form
        className="card sheet space-y-4 p-5"
        onClick={(event) => event.stopPropagation()}
        onSubmit={(event) => void onSubmit(event)}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl text-forest-deep">
            {mode === "create" ? t("startNewGroup") : t("joinWithCodeShort")}
          </h2>
          <button type="button" className="text-sm font-bold text-muted" onClick={onClose}>
            {t("close")}
          </button>
        </div>
        {mode === "create" && (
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
        )}
        {mode === "join" && (
          <label className="block text-sm font-bold">
            {t("inviteCode")}
            <input
              className="field mt-1 uppercase tracking-[0.3em]"
              value={code}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              maxLength={6}
              placeholder="WIN482"
              required
            />
          </label>
        )}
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
          {mode === "create" ? t("createGroup") : t("joinGroup")}
        </button>
        <button
          type="button"
          className="w-full text-sm font-bold text-muted"
          onClick={() => {
            clearError();
            onClose();
          }}
        >
          {t("cancel")}
        </button>
      </form>
    </div>
  );
}
