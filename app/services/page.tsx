import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore Lumière Med Spa's treatments — Botox, dermal fillers, laser hair removal, HydraFacial, microneedling, and chemical peels — with transparent Scottsdale pricing.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Treatments & Pricing"
        title="Aesthetic care, thoughtfully curated"
        subtitle="Medical-grade treatments delivered by expert hands. Transparent pricing, no pressure — just results that look like you."
      />

      <Section className="py-20 sm:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.1}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
            <h2 className="font-serif text-3xl text-body">Not sure where to start?</h2>
            <p className="mx-auto mt-3 max-w-xl text-dim">
              Book a complimentary consultation and our team will design a personalized plan
              around your goals, skin, and budget.
            </p>
            <Link
              href="/book"
              className="btn-primary mt-7 inline-block rounded-full px-8 py-3.5 text-sm font-medium"
            >
              Book a free consultation
            </Link>
            <p className="mt-6 text-xs text-faint">
              Pricing shown is a starting guide. Final quotes are confirmed at consultation.
            </p>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
