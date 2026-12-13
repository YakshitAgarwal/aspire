"use client";

import { Check } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      {toast && (
        <p className="rise flex max-w-md items-center gap-3 rounded-full bg-pine py-3 pl-4 pr-6 text-base text-white">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marigold text-pine">
            <Check size={16} aria-hidden />
          </span>
          {toast}
        </p>
      )}
    </div>
  );
}
