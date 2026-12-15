"use client";

import { useState } from "react";

type Toast = { id: string; variant: "ok" | "error"; title: string };

export default function ToastContainer({ toasts }: { toasts: Toast[] }) {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[500] flex flex-col gap-3 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 rounded-3xl border px-4 py-3 text-sm font-medium shadow-lg transition-all duration-300 ease-out ${
            t.variant === "ok"
              ? "bg-[#FF9F0A]/10 border-[#FF9F0A]/40 text-[#FFB347]"
              : "bg-[#3A3A3C]/90 border-[#3A3A3C]/40 text-[#F5F5F7]"
          }`}
        >
          <span
            className={`shrink-0 mt-0.5 ${t.variant === "ok" ? "text-[#FF9F0A]" : "text-[#F5F5F7]"}`}
            aria-hidden="true"
          >
            {t.variant === "ok" ? "●" : "!"}
          </span>
          <span>{t.title}</span>
        </div>
      ))}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  function show(title: string, variant: Toast["variant"] = "ok") {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, title, variant }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      4000
    );
  }

  return { toasts, show };
}
