import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <div className="divide-y divide-sage border-y border-sage">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-semibold">
            {f.q}
            <ChevronDown aria-hidden className="chev shrink-0 transition-transform" />
          </summary>
          <p className="mt-3 max-w-2xl text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
