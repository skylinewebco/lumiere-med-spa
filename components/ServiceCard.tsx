"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Service } from "@/lib/data";
import { CheckIcon, ArrowRight } from "./Icons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="card-surface group flex h-full flex-col overflow-hidden rounded-3xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={service.image}
          alt={`${service.name} treatment at Lumière Med Spa`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70" />
        <span className="absolute bottom-4 left-4 rounded-full bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold text-accent shadow">
          {service.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs uppercase tracking-luxe text-faint">{service.tagline}</p>
        <h3 className="mt-2 font-serif text-2xl text-body">{service.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-dim">{service.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {service.highlights.map((h) => (
            <li
              key={h}
              className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs text-dim"
            >
              <CheckIcon className="h-3.5 w-3.5 text-accent" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <span className="font-serif text-xl text-accent">{service.price}</span>
          <Link
            href="/book"
            className="inline-flex items-center gap-1 text-sm font-medium text-body transition-colors hover:text-accent"
          >
            Book <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
