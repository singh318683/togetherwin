"use client";

import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { inviteLink, inviteShareText, whatsappShareUrl } from "@/lib/invite";

export function GroupCreatedBanner() {
  const { createdGroup, dismissCreatedGroup, t } = useApp();
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  if (!createdGroup) return null;
  const shareTemplate = t("inviteShare");

  async function copy(kind: "code" | "link") {
    if (!createdGroup) return;
    const value =
      kind === "code"
        ? createdGroup.code
        : `${inviteShareText(createdGroup.name, createdGroup.code, undefined, shareTemplate)}\n${inviteLink(createdGroup.code)}`;
    await navigator.clipboard.writeText(value);
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 1600);
  }

  return (
    <section className="card celebrate mb-4 overflow-hidden">
      <div className="bg-forest px-5 py-4 text-white">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber">
          {t("groupCreated")}
        </p>
        <h2 className="mt-1 text-2xl">{t("groupReady", { name: createdGroup.name })}</h2>
        <p className="mt-1 text-sm text-mint">{t("shareThenSet")}</p>
      </div>
      <div className="space-y-3 p-5">
        <p className="text-sm font-bold text-muted">{t("inviteCode")}</p>
        <p className="font-display text-4xl tracking-[0.28em] text-forest">{createdGroup.code}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <button className="btn-secondary" onClick={() => void copy("code")}>
            {copied === "code" ? t("codeCopied") : t("copyInviteCode")}
          </button>
          <button className="btn-ghost" onClick={() => void copy("link")}>
            {copied === "link" ? t("linkCopied") : t("copyInviteLink")}
          </button>
        </div>
        <a
          className="btn-coral w-full"
          href={whatsappShareUrl(createdGroup.name, createdGroup.code, undefined, shareTemplate)}
          target="_blank"
          rel="noreferrer"
        >
          {t("shareWhatsapp")}
        </a>
        <button className="w-full text-sm font-bold text-muted" onClick={dismissCreatedGroup}>
          {t("continueChallenge")}
        </button>
      </div>
    </section>
  );
}
