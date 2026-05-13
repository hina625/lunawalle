import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { faqs } from "@/lib/data";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ · LunaWalle Beauty" },
      { name: "description", content: "Answers to the most-asked questions about LunaWalle Beauty." },
      { property: "og:title", content: "FAQ — LunaWalle" },
      { property: "og:description", content: "Frequently asked questions." },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHeader eyebrow="Help" title="Frequently Asked" subtitle="Everything you need to know about LunaWalle, our rituals and our care." />
      <section className="mx-auto max-w-3xl px-6 pb-24 space-y-3">
        {faqs.map((f, i) => {
          const active = i === open;
          return (
            <div key={f.q} className="rounded-3xl glass overflow-hidden">
              <button onClick={() => setOpen(active ? null : i)} className="w-full flex items-center justify-between gap-4 p-6 text-left">
                <span className="font-display text-lg">{f.q}</span>
                {active ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>
              <div className={`grid transition-all duration-500 ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
