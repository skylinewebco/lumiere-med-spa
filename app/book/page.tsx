import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Reserve your appointment at Lumière Med Spa in Scottsdale. Choose a treatment, date, and time in a few simple steps.",
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Booking"
        title="Reserve your appointment"
        subtitle="A few quick steps and you're set. Your complimentary consultation awaits."
      />
      <Section className="py-16 sm:py-20">
        <BookingForm />
      </Section>
    </>
  );
}
