import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/data";
import { PinIcon, PhoneIcon, MailIcon, ClockIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Visit Lumière Med Spa in Scottsdale, Arizona. Find our address, hours, phone, and email — or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="We'd love to see you"
        subtitle="Questions, consultations, or a warm hello — reach out any way you like."
      />

      <Section className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left — info + map */}
          <Reveal>
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard
                  icon={<PinIcon className="h-5 w-5" />}
                  title="Visit us"
                  lines={[SITE.address, SITE.city]}
                />
                <InfoCard
                  icon={<PhoneIcon className="h-5 w-5" />}
                  title="Call us"
                  lines={[SITE.phone]}
                  href={SITE.phoneHref}
                />
                <InfoCard
                  icon={<MailIcon className="h-5 w-5" />}
                  title="Email us"
                  lines={[SITE.email]}
                  href={`mailto:${SITE.email}`}
                />
                <div className="rounded-3xl border border-line bg-surface p-5">
                  <div className="flex items-center gap-2 text-accent">
                    <ClockIcon className="h-5 w-5" />
                    <p className="text-sm font-semibold text-body">Hours</p>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-dim">
                    {SITE.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-3">
                        <span>{h.day}</span>
                        <span className="text-faint">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-3xl border border-line shadow-soft">
                <iframe
                  title="Map to Lumière Med Spa, Scottsdale, Arizona"
                  src="https://www.google.com/maps?q=7014+E+Camelback+Rd,+Scottsdale,+AZ+85251&output=embed"
                  width="100%"
                  height="320"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full grayscale-[0.15]"
                  style={{ border: 0 }}
                />
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  lines,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
  href?: string;
}) {
  const content = (
    <div className="rounded-3xl border border-line bg-surface p-5 transition hover:border-accent">
      <div className="flex items-center gap-2 text-accent">
        {icon}
        <p className="text-sm font-semibold text-body">{title}</p>
      </div>
      <div className="mt-3 space-y-0.5 text-sm text-dim">
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}
