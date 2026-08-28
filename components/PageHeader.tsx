import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-surface pb-16 pt-36 sm:pt-40">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="text-balance font-serif text-5xl leading-tight text-body sm:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-dim">{subtitle}</p>
          )}
          <div className="gold-line mx-auto mt-8 h-px w-24" />
        </Reveal>
      </div>
    </header>
  );
}
