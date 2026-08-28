import Link from "next/link";
import Image from "next/image";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { Testimonials } from "@/components/Testimonials";
import { BeforeAfterGallery } from "@/components/BeforeAfter";
import { ParallaxImage } from "@/components/ParallaxImage";
import { SERVICES, WHY_US, VIDEO, SITE } from "@/lib/data";
import { iconByName, ArrowRight } from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <BackgroundVideo
          src={VIDEO.hero}
          poster={VIDEO.heroPoster}
          priority
          overlayClassName="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/75"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-5 py-32 text-center text-white">
          <Reveal>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/80 sm:text-sm">
              Scottsdale, Arizona
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-balance font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
              Your glow,
              <br />
              <span className="italic text-[var(--gold)]">perfected.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
              Physician-led aesthetic treatments in a calm, luxurious studio. Subtle,
              natural results — designed entirely around you.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/book"
                className="btn-primary w-full rounded-full px-8 py-4 text-base font-medium sm:w-auto"
              >
                Book an Appointment
              </Link>
              <Link
                href="/services"
                className="w-full rounded-full border border-white/40 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition hover:bg-white/10 sm:w-auto"
              >
                Explore Treatments
              </Link>
            </div>
          </Reveal>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70">
          <div className="flex h-11 w-7 items-start justify-center rounded-full border border-white/40 p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-white/80" />
          </div>
        </div>
      </section>

      {/* ============ INTRO / STATS ============ */}
      <Section className="py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-3">The Lumière Difference</p>
            <h2 className="text-balance font-serif text-4xl leading-tight text-body sm:text-5xl">
              A modern sanctuary for skin, confidence, and calm.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-dim">
              At {SITE.name}, medical expertise meets the unhurried comfort of a five-star
              retreat. Every treatment is guided by a board-certified dermatologist and
              tailored to your unique features — never a template.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { n: "15k+", l: "Treatments delivered" },
                { n: "4.9★", l: "Average client rating" },
                { n: "18", l: "Years of expertise" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-serif text-3xl text-accent sm:text-4xl">{s.n}</p>
                  <p className="mt-1 text-xs text-faint sm:text-sm">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ParallaxImage
              src="/images/atmosphere/room.jpg"
              alt="Serene treatment room at Lumière Med Spa, softly lit with warm natural light"
              className="aspect-[4/5] rounded-3xl shadow-soft"
            />
          </Reveal>
        </div>
      </Section>

      {/* ============ SERVICES PREVIEW ============ */}
      <div className="bg-surface py-20 sm:py-28">
        <Section>
          <Reveal>
            <SectionHeading
              eyebrow="Signature Treatments"
              title="Curated care for every goal"
              subtitle="From tox to total resurfacing — medical-grade results with a gentle touch."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 3).map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.1}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12 text-center">
              <Link
                href="/services"
                className="btn-outline inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium"
              >
                View all treatments <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ============ SECOND LOOPING VIDEO ============ */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <BackgroundVideo
          src={VIDEO.ritual}
          poster={VIDEO.ritualPoster}
          lazy
          overlayClassName="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-xl text-white">
              <p className="eyebrow mb-3 !text-[var(--gold)]">The Ritual</p>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                More than a treatment. A moment to exhale.
              </h2>
              <p className="mt-5 text-lg text-white/85">
                Warm towels, quiet music, and time that's entirely yours. We designed every
                detail so you leave feeling as good as you look.
              </p>
              <Link
                href="/book"
                className="btn-primary mt-8 inline-block rounded-full px-8 py-3.5 text-sm font-medium"
              >
                Reserve your visit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <Section className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Why Lumière"
            title="Expertise you can feel at ease with"
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w, i) => {
            const Icon = iconByName[w.icon];
            return (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="card-surface h-full rounded-3xl p-7">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted text-accent">
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-body">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{w.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ============ BEFORE / AFTER ============ */}
      <div className="bg-surface py-20 sm:py-28">
        <Section>
          <Reveal>
            <SectionHeading
              eyebrow="The Glow, Visualized"
              title="Before & after"
              subtitle="Drag the slider to reveal the radiance. An illustrative visualization — individual results vary."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-14">
              <BeforeAfterGallery />
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ============ TESTIMONIALS ============ */}
      <Section className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Kind Words" title="Loved by our clients" />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-14">
            <Testimonials />
          </div>
        </Reveal>
      </Section>

      {/* ============ CTA ============ */}
      <Section className="pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-16 sm:py-24">
            <Image
              src="/video/hero-poster.jpg"
              alt="Calm, sunlit spa interior at Lumière Med Spa"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/80" />
            <div className="relative z-10 mx-auto max-w-2xl text-white">
              <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl">
                Ready to see your best skin yet?
              </h2>
              <p className="mt-4 text-lg text-white/85">
                Book a complimentary consultation and we'll craft a plan just for you.
              </p>
              <Link
                href="/book"
                className="btn-primary mt-8 inline-block rounded-full px-10 py-4 text-base font-medium"
              >
                Book Now
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
