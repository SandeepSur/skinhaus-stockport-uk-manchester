"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE, getBookingLink } from "@/data/site";

interface HeaderClientProps {
  activePath?: string;
  logo: ReactNode;
}

export function HeaderClient({ activePath = "/", logo }: HeaderClientProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const bookingLink = getBookingLink();

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-olive/15">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        <Link href="/" className="inline-flex items-center shrink-0">
          {logo}
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {SITE.nav.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium text-olive/85 transition-colors hover:text-olive ${
                  isActive
                    ? "text-olive underline underline-offset-8 decoration-2 decoration-brick"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={bookingLink.href}
            target={bookingLink.target}
            rel={bookingLink.rel}
            className="inline-flex items-center justify-center rounded-none bg-brick px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Book online
          </a>
        </div>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-none text-olive hover:bg-pistachio"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-white border-t border-olive/15 px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Mobile navigation">
            {SITE.nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-base font-medium text-olive hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={bookingLink.href}
              target={bookingLink.target}
              rel={bookingLink.rel}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-none bg-brick px-6 py-3 text-sm font-semibold text-white"
            >
              Book online
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
