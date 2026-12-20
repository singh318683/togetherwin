"use client";

import { Suspense, type ReactNode } from "react";
import { AppProvider } from "@/components/AppProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <Suspense fallback={null}>{children}</Suspense>
    </AppProvider>
  );
}
