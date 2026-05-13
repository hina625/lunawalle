import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 h-[36rem] w-[36rem] rounded-full bg-gradient-rose opacity-40 blur-3xl"
      />
      <div className="mx-auto max-w-4xl px-6 pt-16 pb-20 text-center relative">
        <Reveal>
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{eyebrow}</p>
          )}
          <h1 className="mt-4 font-display text-5xl sm:text-6xl leading-tight">{title}</h1>
          {subtitle && (
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
