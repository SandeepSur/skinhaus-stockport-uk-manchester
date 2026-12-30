import Link from "next/link";
import { SITE, getBookingLink } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { HeroAnimator } from "@/components/HeroAnimator";
import { FloorPlanLines } from "@/components/FloorPlanGraphic";

export function Hero() {
  const bookingLink = getBookingLink();

  const textSlot = (
    <div className="lg:col-span-7">
      <p
        data-hero-line
        className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-olive"
      >
        <span className="h-[2px] w-6 bg-brick" aria-hidden="true" />
        <span>{SITE.hero.eyebrow}</span>
      </p>

      <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.03] tracking-tight text-olive">
        <span data-hero-h1-line className="block">
          {SITE.hero.h1Line1}
        </span>
        <span data-hero-h1-line className="mt-1.5 block">
          {SITE.hero.h1Line2}
        </span>
      </h1>

      <p
        data-hero-line
        className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-olive/85"
      >
        {SITE.hero.sub}
      </p>

      <div
        data-hero-line
        className="mt-6 flex flex-wrap items-center gap-3.5"
      >
        <a
          href={bookingLink.href}
          target={bookingLink.target}
          rel={bookingLink.rel}
          className="inline-flex items-center justify-center rounded-none bg-brick px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          {SITE.hero.primaryCta}
        </a>
        <Link
          href="#treatments"
          className="inline-flex items-center justify-center rounded-none border border-olive bg-transparent px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white"
        >
          {SITE.hero.secondaryCta}
        </Link>
      </div>

      <p
        data-hero-line
        className="mt-5 text-sm font-semibold text-olive"
      >
        {SITE.hero.ratingNote}
      </p>
    </div>
  );

  const imageSlot = (
    <div className="lg:col-span-5 flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-8 z-0 w-60 sm:w-68 lg:w-72 text-olive/35"
        >
          <FloorPlanLines strokeWidth={2} className="h-auto w-full" />
        </div>

        <div data-hero-photo className="relative z-10 will-change-[clip-path]">
          <SiteImage
            filename="skin-rejuvenation.avif"
            alt="Skin, laser and massage treatments at Skinhaus Stockport"
            aspectClass="aspect-[4/5]"
            sizes="(max-width: 1024px) 85vw, 330px"
            priority
          />
        </div>
      </div>
    </div>
  );

  return <HeroAnimator textSlot={textSlot} imageSlot={imageSlot} />;
}
