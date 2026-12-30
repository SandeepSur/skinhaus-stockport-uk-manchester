import { SITE, getBookingLink, getPhoneHref } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function FinalCta({ heading }: { heading?: string }) {
  const bookingLink = getBookingLink();
  const phoneHref = getPhoneHref();

  return (
    <section
      data-theme="olive"
      className="bg-olive py-16 sm:py-24 text-white"
    >
      <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div
          aria-hidden="true"
          className="mx-auto mb-6 h-[2px] w-12 bg-brick"
        />

        <h2
          id="final-cta-heading"
          className="inline-block font-display text-4xl sm:text-5xl lg:text-[56px] text-white"
        >
          {heading ?? SITE.finalCta.heading}
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={bookingLink.href}
            target={bookingLink.target}
            rel={bookingLink.rel}
            className="inline-flex items-center justify-center rounded-none bg-brick px-8 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {SITE.finalCta.primaryCta}
          </a>
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center rounded-none border border-white/40 bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-olive"
          >
            {SITE.finalCta.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
