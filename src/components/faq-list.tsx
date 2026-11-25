import { Plus } from "lucide-react";
import type { QA } from "@/content/types";

export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="faq divide-y divide-border border-y border-border">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex items-start justify-between gap-6 py-5 text-[17px] font-medium sm:text-lg">
            <h3 className="font-medium">{f.q}</h3>
            <Plus className="chev mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </summary>
          <p className="max-w-[68ch] pb-6 text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
