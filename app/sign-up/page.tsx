import type { Metadata } from "next";
import { AuthLayout } from "@/components/AuthLayout";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Lumière Med Spa account to book and manage treatments.",
};

export default function SignUpPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Join Lumière and book in seconds.">
      <AuthForm mode="signup" />
    </AuthLayout>
  );
}
