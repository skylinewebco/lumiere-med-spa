import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[100svh] lg:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden lg:block">
        <Image
          src="/images/atmosphere/glow.jpg"
          alt="Luminous, glowing complexion — the Lumière result"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-between p-12 text-white">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/60 font-serif">
              L
            </span>
            <span className="font-serif text-2xl">Lumière</span>
          </Link>
          <div>
            <p className="font-serif text-3xl leading-snug">
              "The kind of glow I usually only get on vacation."
            </p>
            <p className="mt-3 text-sm text-white/70">Priya N. · Scottsdale, AZ</p>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center px-5 py-28 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center lg:text-left">
            <h1 className="font-serif text-4xl text-body">{title}</h1>
            <p className="mt-2 text-dim">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
