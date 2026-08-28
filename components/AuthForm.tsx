"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { EyeIcon, EyeOffIcon, CheckIcon } from "./Icons";

type Mode = "signin" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const isSignup = mode === "signup";
  const [values, setValues] = useState({ email: "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Enter a valid email address.";
    if (values.password.length < 8) e.password = "Password must be at least 8 characters.";
    if (isSignup && values.confirm !== values.password)
      e.confirm = "Passwords do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    // Mock submission — no backend.
    setSuccess(true);
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
          <CheckIcon className="h-8 w-8" />
        </div>
        <h2 className="mt-6 font-serif text-3xl text-body">
          {isSignup ? "Welcome to Lumière" : "Welcome back"}
        </h2>
        <p className="mt-3 text-dim">
          {isSignup
            ? "Your account is ready. This is a demo — no data was stored."
            : "You're signed in. This is a demo — no data was stored."}
        </p>
        <Link
          href="/book"
          className="btn-primary mt-8 inline-block rounded-full px-8 py-3 text-sm font-medium"
        >
          Book your first visit
        </Link>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-dim">Email</label>
          <input
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@example.com"
            className={`w-full rounded-2xl border bg-elevated px-4 py-3.5 text-sm text-body outline-none transition focus:ring-accent ${
              errors.email ? "border-red-400" : "border-line"
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-dim">Password</label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={values.password}
              onChange={(e) => setValues({ ...values, password: e.target.value })}
              placeholder="At least 8 characters"
              className={`w-full rounded-2xl border bg-elevated px-4 py-3.5 pr-12 text-sm text-body outline-none transition focus:ring-accent ${
                errors.password ? "border-red-400" : "border-line"
              }`}
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-accent"
            >
              {show ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
        </div>

        {isSignup && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-dim">Confirm password</label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                value={values.confirm}
                onChange={(e) => setValues({ ...values, confirm: e.target.value })}
                placeholder="Re-enter your password"
                className={`w-full rounded-2xl border bg-elevated px-4 py-3.5 pr-12 text-sm text-body outline-none transition focus:ring-accent ${
                  errors.confirm ? "border-red-400" : "border-line"
                }`}
              />
              <button
                type="button"
                aria-label={showConfirm ? "Hide password" : "Show password"}
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-accent"
              >
                {showConfirm ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>
            {errors.confirm && <p className="mt-1 text-xs text-red-500">{errors.confirm}</p>}
          </div>
        )}
      </div>

      {!isSignup && (
        <div className="mt-3 text-right">
          <span className="cursor-pointer text-sm text-accent hover:underline">
            Forgot password?
          </span>
        </div>
      )}

      <button
        type="submit"
        className="btn-primary mt-7 w-full rounded-full py-3.5 text-sm font-semibold"
      >
        {isSignup ? "Create account" : "Sign in"}
      </button>

      <p className="mt-6 text-center text-sm text-dim">
        {isSignup ? "Already have an account? " : "New to Lumière? "}
        <Link
          href={isSignup ? "/sign-in" : "/sign-up"}
          className="font-medium text-accent hover:underline"
        >
          {isSignup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
