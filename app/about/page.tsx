import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ParallaxImage } from "@/components/ParallaxImage";
import { TEAM } from "@/lib/data";

/** Two-letter monogram from a name, ignoring honorifics like "Dr.". */
function initials(name: string): string {
  const cleaned = name.replace(/\b(Dr|Mr|Ms|Mrs|Prof)\b\.?/gi, " ");
  const words = cleaned
    .split(/\s+/)
    .map((w) => w.replace(/[^A-Za-z]/g, ""))
    .filter(Boolean);
  const letters = words.map((w) => w[0].toUpperCase());
  return (letters[0] ?? "") + (letters[letters.length - 1] ?? "");
}

export const metadata: Metadata = {
  title: "About & Our Team",
  description:
    "Meet the physician-led team behind Lumière Med Spa in Scottsdale, Arizona — board-certified expertise, artistry, and a commitment to natural results.",
};

const CREDENTIALS = [
  "Board-Certified Dermatology",
  "Certified Aesthetic Injectors",
  "Medical-Grade Technology",
  "AAAHC Accredited Standards",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Where medicine meets artistry"
        subtitle="Founded on a simple belief: that exceptional aesthetic care should feel as good as it looks."
      />

      {/* Story */}
      <Section className="py-20 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <ParallaxImage
              src="/images/atmosphere/room.jpg"
              alt="The Lumière Med Spa treatment sanctuary, warm and inviting"
              className="aspect-[4/5] rounded-3xl shadow-soft"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow mb-3">Est. 2007</p>
            <h2 className="font-serif text-4xl leading-tight text-body sm:text-5xl">
              A sanctuary built on trust
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-dim">
              <p>
                Dr. Elise Marchand opened Lumière with a vision that felt rare in aesthetic
                medicine: a place where clinical excellence and genuine warmth live side by side.
              </p>
              <p>
                Nearly two decades later, that vision holds. Every treatment is physician-guided,
                every plan personalized, and every visit unhurried. We measure success not in units
                or syringes, but in how confident you feel walking back out our door.
              </p>
              <p>
                From our sunlit Scottsdale studio, our team continues to refine the craft —
                blending the latest evidence-based technology with an artist's eye for balance.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Credentials strip */}
      <div className="bg-surface py-14">
        <Section>
          <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((c, i) => (
              <Reveal key={c} delay={i * 0.08}>
                <div className="rounded-2xl border border-line bg-elevated px-4 py-6">
                  <p className="font-serif text-lg text-body">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      {/* Team */}
      <Section className="py-20 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3">The People</p>
            <h2 className="font-serif text-4xl text-body sm:text-5xl">Meet your team</h2>
            <p className="mt-4 text-lg text-dim">
              Experts who treat your goals as their own.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={(i % 4) * 0.1}>
              <article className="group text-center">
                <div className="relative mx-auto flex aspect-[3/4] items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
                  {/* Elegant monogram avatar (no stock team photos were used) */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-90"
                    style={{
                      background:
                        "radial-gradient(120% 80% at 50% 0%, var(--bg-muted), transparent), linear-gradient(160deg, var(--surface), var(--bg-elevated))",
                    }}
                  />
                  <span className="absolute right-4 top-4 h-8 w-8 rounded-full border border-accent/40" />
                  <span className="absolute bottom-5 left-5 h-1.5 w-10 rounded-full bg-[var(--accent)]/50" />
                  <span
                    className="relative font-serif text-6xl text-accent transition-transform duration-500 group-hover:scale-105 sm:text-7xl"
                    aria-hidden
                  >
                    {initials(member.name)}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-body">{member.name}</h3>
                <p className="text-sm font-medium text-accent">{member.role}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-faint">
                  {member.credentials}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-dim">{member.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="pb-24">
        <Reveal>
          <div className="rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
            <h2 className="font-serif text-3xl text-body">Come see the difference</h2>
            <p className="mx-auto mt-3 max-w-xl text-dim">
              We'd love to welcome you to the studio. Your first consultation is always on us.
            </p>
            <Link
              href="/book"
              className="btn-primary mt-7 inline-block rounded-full px-8 py-3.5 text-sm font-medium"
            >
              Book your visit
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
