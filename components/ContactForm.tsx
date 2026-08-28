"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/data";
import { CheckIcon } from "./Icons";

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!values.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = "Enter a valid email.";
    if (!values.message.trim()) errs.message = "Please add a short message.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-full flex-col items-center justify-center rounded-3xl border border-line bg-surface p-10 text-center"
      >
        <div className="grid h-16 w-16 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
          <CheckIcon className="h-8 w-8" />
        </div>
        <h3 className="mt-6 font-serif text-2xl text-body">Message received</h3>
        <p className="mt-2 max-w-sm text-dim">
          Thank you, {values.name.split(" ")[0]}. Our team will reach out within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-3xl border border-line bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-dim">Name</label>
            <input
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              className={`w-full rounded-2xl border bg-elevated px-4 py-3 text-sm text-body outline-none focus:ring-accent ${
                errors.name ? "border-red-400" : "border-line"
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-dim">Email</label>
            <input
              type="email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              className={`w-full rounded-2xl border bg-elevated px-4 py-3 text-sm text-body outline-none focus:ring-accent ${
                errors.email ? "border-red-400" : "border-line"
              }`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-dim">
            Interested in <span className="text-faint">(optional)</span>
          </label>
          <select
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
            className="w-full rounded-2xl border border-line bg-elevated px-4 py-3 text-sm text-body outline-none focus:ring-accent"
          >
            <option value="">Select a treatment</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-dim">Message</label>
          <textarea
            rows={5}
            value={values.message}
            onChange={(e) => setValues({ ...values, message: e.target.value })}
            placeholder="Tell us what you're hoping to achieve…"
            className={`w-full rounded-2xl border bg-elevated px-4 py-3 text-sm text-body outline-none focus:ring-accent ${
              errors.message ? "border-red-400" : "border-line"
            }`}
          />
          {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
        </div>

        <button type="submit" className="btn-primary rounded-full py-3.5 text-sm font-semibold">
          Send message
        </button>
      </div>
    </form>
  );
}
