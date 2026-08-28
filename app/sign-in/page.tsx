import type { Metadata } from "next";
import { AuthLayout } from "@/components/AuthLayout";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Lumière Med Spa account.",
};

export default function SignInPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to manage your appointments.">
      <AuthForm mode="signin" />
    </AuthLayout>
  );
}
