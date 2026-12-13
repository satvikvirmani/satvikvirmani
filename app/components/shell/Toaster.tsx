"use client";

import { useToasts } from "@/app/lib/store";

export default function Toaster() {
  const toasts = useToasts();
  return (
    <div className="toaster" aria-live="polite" role="status">
      {toasts.map((t) => (
        <div key={t.id} className="toast mono">
          {t.text}
        </div>
      ))}
    </div>
  );
}
