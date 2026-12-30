import Link from "next/link";
import { Calendar, Phone } from "lucide-react";
import { SITE, getBookingLink, getPhoneHref } from "@/data/site";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const bookingLink = getBookingLink();
  const phoneHref = getPhoneHref();

  return (
    <>
      <footer
        data-theme="olive"
        className="bg-olive text-white border-t border-white/15 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link href="/" className="inline-flex items-center">
                <BrandLogo variant="dark" />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
                {SITE.tagline}
              </p>

              <div className="mt-5 space-y-1.5 text-sm text-white/90">
                <p>{SITE.address}</p>
                <p>
                  <a href={phoneHref} className="hover:underline">
                    {SITE.phone}
                  </a>
                </p>
                <p className="text-white/75">{SITE.hours}</p>
              </div>
            </div>

            <nav className="md:col-span-4" aria-label="Footer navigation">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pistachio">
                Navigation
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                {SITE.nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-white/90 transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-3 text-sm text-white/90">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pistachio">
                Appointments
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Choose a time on Fresha, or call us to talk it through first.
              </p>
              <a
                href={bookingLink.href}
                target={bookingLink.target}
                rel={bookingLink.rel}
                className="mt-5 inline-flex items-center justify-center rounded-none bg-brick px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Book online
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
            </p>
            <p>{SITE.footer.note}</p>
          </div>
        </div>
      </footer>

      {/* Mobile-only sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 bg-white border-t border-olive/15 px-4 py-2.5 md:hidden">
        <a
          href={phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-none border border-olive bg-white px-4 py-2.5 text-sm font-semibold text-olive"
        >
          <Phone className="h-4 w-4" strokeWidth={2} />
          Call us
        </a>
        <a
          href={bookingLink.href}
          target={bookingLink.target}
          rel={bookingLink.rel}
          className="inline-flex items-center justify-center gap-2 rounded-none bg-brick px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Calendar className="h-4 w-4" strokeWidth={2} />
          Book online
        </a>
      </div>
    </>
  );
}
