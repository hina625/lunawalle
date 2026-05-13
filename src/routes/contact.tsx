import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · LunaWalle Beauty" },
      { name: "description", content: "Reach the LunaWalle Beauty concierge—we typically reply within 24 hours." },
      { property: "og:title", content: "Contact — LunaWalle" },
      { property: "og:description", content: "Reach our beauty concierge." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHeader eyebrow="Concierge" title="Get in Touch" subtitle="Our team is ready to help with shades, formulas, gifting or rituals." />
      <section className="mx-auto max-w-6xl px-6 pb-24 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {[
            { I: Mail, t: "concierge@lunawalle.com" },
            { I: Phone, t: "+33 1 42 00 00 00" },
            { I: MapPin, t: "12 Rue Saint-Honoré, Paris" },
          ].map(({ I, t }) => (
            <div key={t} className="rounded-3xl glass p-6 flex items-center gap-4 hover-lift">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-gold text-primary-foreground"><I className="h-5 w-5" /></span>
              <p className="font-medium">{t}</p>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="lg:col-span-3 rounded-3xl glass p-8 shadow-soft space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Your name" className="rounded-2xl bg-background/70 px-5 py-4 outline-none border border-border focus:border-foreground transition" />
            <input required type="email" placeholder="Your email" className="rounded-2xl bg-background/70 px-5 py-4 outline-none border border-border focus:border-foreground transition" />
          </div>
          <input placeholder="Subject" className="w-full rounded-2xl bg-background/70 px-5 py-4 outline-none border border-border focus:border-foreground transition" />
          <textarea required rows={6} placeholder="How can we help?" className="w-full rounded-2xl bg-background/70 px-5 py-4 outline-none border border-border focus:border-foreground transition" />
          <button className="w-full rounded-full bg-primary text-primary-foreground py-4 font-medium shadow-luxe hover:opacity-95 transition">
            {sent ? "✓ Message sent — we'll be in touch" : "Send message"}
          </button>
        </form>
      </section>
    </>
  );
}
