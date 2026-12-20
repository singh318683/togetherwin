"use client";

import { useApp } from "@/components/AppProvider";

export function LanguageToggle() {
  const { locale, setLocale } = useApp();

  return (
    <div className="inline-flex rounded-full border border-line bg-white p-1 text-xs font-extrabold shadow-sm">
      <button
        className={`rounded-full px-2.5 py-1 ${locale === "en" ? "bg-forest text-white" : "text-muted"}`}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <button
        className={`rounded-full px-2.5 py-1 ${locale === "hi" ? "bg-forest text-white" : "text-muted"}`}
        onClick={() => setLocale("hi")}
      >
        हिंदी
      </button>
    </div>
  );
}
