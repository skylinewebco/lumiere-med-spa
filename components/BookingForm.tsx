"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES, TIME_SLOTS } from "@/lib/data";
import { CheckIcon, ChevronLeft, ChevronRight, CalendarIcon } from "./Icons";

const STEPS = ["Service", "Date", "Time", "Details", "Done"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function Calendar({
  selected,
  onSelect,
}: {
  selected: Date | null;
  onSelect: (d: Date) => void;
}) {
  const today = startOfDay(new Date());
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const days = useMemo(() => {
    const firstDay = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
    const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++)
      cells.push(new Date(view.getFullYear(), view.getMonth(), d));
    return cells;
  }, [view]);

  const canGoPrev =
    view.getFullYear() > today.getFullYear() ||
    (view.getFullYear() === today.getFullYear() && view.getMonth() > today.getMonth());

  return (
    <div className="mx-auto w-full max-w-sm rounded-3xl border border-line bg-elevated p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canGoPrev}
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-dim transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="font-serif text-lg text-body">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </p>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-dim transition hover:border-accent hover:text-accent"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-faint">
        {DOW.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <span key={i} />;
          const past = d < today;
          const sunday = d.getDay() === 0;
          const disabled = past || sunday;
          const isSelected = selected && d.getTime() === startOfDay(selected).getTime();
          return (
            <button
              key={i}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(d)}
              className={`aspect-square rounded-full text-sm transition ${
                isSelected
                  ? "bg-[var(--accent)] font-semibold text-[var(--accent-contrast)]"
                  : disabled
                  ? "cursor-not-allowed text-faint/40"
                  : "text-body hover:bg-muted"
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-center text-xs text-faint">Sundays &amp; past dates unavailable</p>
    </div>
  );
}

export function BookingForm() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState({ name: "", email: "", phone: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const chosenService = SERVICES.find((s) => s.slug === service);

  const validateDetails = () => {
    const e: Record<string, string> = {};
    if (!details.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) e.email = "Enter a valid email.";
    if (details.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 3 && !validateDetails()) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const canContinue =
    (step === 0 && !!service) ||
    (step === 1 && !!date) ||
    (step === 2 && !!time) ||
    step === 3;

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                {i > 0 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors duration-500 ${
                      i <= step ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                    }`}
                  />
                )}
                <div
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors duration-500 ${
                    i < step
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                      : i === step
                      ? "border-[var(--accent)] text-accent"
                      : "border-[var(--border)] text-faint"
                  }`}
                >
                  {i < step ? <CheckIcon className="h-4 w-4" /> : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors duration-500 ${
                      i < step ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                    }`}
                  />
                )}
              </div>
              <span
                className={`mt-2 hidden text-xs sm:block ${
                  i === step ? "text-accent" : "text-faint"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="min-h-[360px] rounded-3xl border border-line bg-surface p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
          >
            {/* Step 0 — Service */}
            {step === 0 && (
              <div>
                <h3 className="font-serif text-2xl text-body">Choose your treatment</h3>
                <p className="mt-1 text-sm text-dim">Select the service you're interested in.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setService(s.slug)}
                      className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                        service === s.slug
                          ? "border-[var(--accent)] bg-muted ring-accent"
                          : "border-line bg-elevated hover:border-accent"
                      }`}
                    >
                      <div>
                        <p className="font-medium text-body">{s.name}</p>
                        <p className="text-xs text-faint">{s.price}</p>
                      </div>
                      {service === s.slug && <CheckIcon className="h-5 w-5 text-accent" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 1 — Date */}
            {step === 1 && (
              <div>
                <h3 className="font-serif text-2xl text-body">Pick a date</h3>
                <p className="mt-1 text-sm text-dim">
                  Booking for <span className="text-accent">{chosenService?.name}</span>
                </p>
                <div className="mt-6">
                  <Calendar selected={date} onSelect={setDate} />
                </div>
              </div>
            )}

            {/* Step 2 — Time */}
            {step === 2 && (
              <div>
                <h3 className="font-serif text-2xl text-body">Select a time</h3>
                <p className="mt-1 text-sm text-dim">
                  {date?.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`min-w-[96px] rounded-full border px-5 py-3 text-sm font-medium transition ${
                        time === slot
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                          : "border-line bg-elevated text-body hover:border-accent"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3 — Details */}
            {step === 3 && (
              <div>
                <h3 className="font-serif text-2xl text-body">Your details</h3>
                <p className="mt-1 text-sm text-dim">We'll confirm your appointment by email.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    value={details.name}
                    onChange={(v) => setDetails({ ...details, name: v })}
                    error={errors.name}
                  />
                  <Field
                    label="Phone"
                    type="tel"
                    value={details.phone}
                    onChange={(v) => setDetails({ ...details, phone: v })}
                    error={errors.phone}
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Email"
                      type="email"
                      value={details.email}
                      onChange={(v) => setDetails({ ...details, email: v })}
                      error={errors.email}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-dim">
                      Notes <span className="text-faint">(optional)</span>
                    </label>
                    <textarea
                      value={details.notes}
                      onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                      rows={3}
                      placeholder="Anything we should know before your visit?"
                      className="w-full rounded-2xl border border-line bg-elevated px-4 py-3 text-sm text-body outline-none transition focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-muted p-4 text-sm">
                  <p className="font-medium text-body">Appointment summary</p>
                  <p className="mt-1 text-dim">
                    {chosenService?.name} ·{" "}
                    {date?.toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {time}
                  </p>
                </div>
              </div>
            )}

            {/* Step 4 — Confirmation */}
            {step === 4 && (
              <div className="py-6 text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]"
                >
                  <CheckIcon className="h-10 w-10" />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 font-serif text-3xl text-body"
                >
                  You're booked, {details.name.split(" ")[0] || "friend"}!
                </motion.h3>
                <p className="mx-auto mt-3 max-w-md text-dim">
                  A confirmation for your{" "}
                  <span className="text-accent">{chosenService?.name}</span> on{" "}
                  {date?.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  at {time} is on its way to {details.email}.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-5 py-2.5 text-sm text-dim">
                  <CalendarIcon className="h-4 w-4 text-accent" />
                  See you at Lumière Med Spa, Scottsdale.
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      {step < 4 && (
        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="rounded-full px-5 py-3 text-sm font-medium text-dim transition hover:text-body disabled:opacity-0"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={next}
            disabled={!canContinue}
            className="btn-primary rounded-full px-8 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
          >
            {step === 3 ? "Confirm booking" : "Continue"}
          </button>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-dim">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-2xl border bg-elevated px-4 py-3 text-sm text-body outline-none transition focus:ring-accent ${
          error ? "border-red-400" : "border-line"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
