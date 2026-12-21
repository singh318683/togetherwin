"use client";

import { FormEvent, useState } from "react";
import { JoinGroupForm } from "@/components/JoinGroupForm";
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
  const { createFamily, error, clearError, member, t } = useApp();
  const [groupName, setGroupName] = useState("");
  const [memberName, setMemberName] = useState(member?.name ?? "");
  const [avatar, setAvatar] = useState(member?.avatar ?? AVATARS[0]);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    const created = await createFamily({ groupName, memberName, avatar });
    setBusy(false);
    if (created) {
      onCreated?.();
      onClose();
    }
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="card sheet space-y-4 p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl text-forest-deep">
            {mode === "create" ? t("startNewGroup") : t("joinWithCodeShort")}
          </h2>
          <button type="button" className="text-sm font-bold text-muted" onClick={onClose}>
            {t("close")}
          </button>
        </div>
        {mode === "join" ? (
          <JoinGroupForm
            defaultName={member?.name ?? ""}
            defaultAvatar={member?.avatar ?? AVATARS[0]}
            onJoined={onClose}
          />
        ) : (
          <form className="space-y-4" onSubmit={(event) => void onSubmit(event)}>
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
              {t("createGroup")}
            </button>
          </form>
        )}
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
      </div>
    </div>
  );
}
