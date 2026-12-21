"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";

const DISMISS_KEY = "togetherwin:install-dismissed";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone)
  );
}

function isIosSafari(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const webkit = /WebKit/.test(ua);
  const crios = /CriOS|FxiOS|EdgiOS/.test(ua);
  return iOS && webkit && !crios;
}

export function InstallBanner() {
  const { t } = useApp();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    if (isStandalone() || window.localStorage.getItem(DISMISS_KEY) === "1") return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const frame = window.requestAnimationFrame(() => {
      if (isIosSafari()) {
        setIos(true);
        setVisible(true);
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, []);

  if (!visible) return null;

  function dismiss() {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  }

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    dismiss();
  }

  return (
    <div className="mx-auto mt-3 w-full max-w-3xl px-5">
      <div className="card flex items-start justify-between gap-3 px-4 py-3">
        <div>
          <p className="text-sm font-extrabold text-forest-deep">{t("addToHome")}</p>
          <p className="text-sm text-muted">{ios ? t("iosInstallHint") : t("installApp")}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {!ios && deferred && (
            <button className="btn-secondary px-3 py-2 text-xs" onClick={() => void install()}>
              {t("addToHome")}
            </button>
          )}
          <button className="text-xs font-bold text-muted" onClick={dismiss}>
            {t("dismiss")}
          </button>
        </div>
      </div>
    </div>
  );
}
