import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow mb-4">Lost your way?</p>
      <h1 className="font-serif text-7xl text-body sm:text-9xl">404</h1>
      <p className="mt-4 max-w-md text-lg text-dim">
        The page you're looking for has drifted off for a facial. Let's get you back to glowing.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary rounded-full px-8 py-3.5 text-sm font-medium">
          Back to home
        </Link>
        <Link
          href="/book"
          className="btn-outline rounded-full px-8 py-3.5 text-sm font-medium"
        >
          Book an appointment
        </Link>
      </div>
      <div className="gold-line mt-12 h-px w-32" />
    </div>
  );
}
