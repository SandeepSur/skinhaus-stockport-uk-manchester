import Link from "next/link";
import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { Reveal } from "@/components/Reveal";

export function LaserFeature() {
  return (
    <section
      data-theme="olive"
      className="bg-olive py-16 sm:py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-white">
              {SITE.laserFeature.heading}
            </h2>

            <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-white/85">
              {SITE.laserFeature.text}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {SITE.laserFeature.prices.map((priceLabel) => (
                <span
                  key={priceLabel}
                  className="border border-pistachio/40 px-4 py-2 text-sm font-semibold text-pistachio"
                >
                  {priceLabel}
                </span>
              ))}
            </div>

            <blockquote className="mt-7 border-l-2 border-brick pl-5">
              <p className="text-base italic leading-relaxed text-white/95">
                “{SITE.laserFeature.quote}”
              </p>
              <footer className="mt-2 text-sm font-semibold text-pistachio">
                – {SITE.laserFeature.quoteAuthor}
              </footer>
            </blockquote>

            <div className="mt-8">
              <Link
                href={SITE.laserFeature.href}
                className="inline-flex items-center justify-center rounded-none bg-brick px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {SITE.laserFeature.buttonText}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[400px]">
              <SiteImage
                filename="laser-epilation-hair-removal-therapy_1303-23487.avif"
                alt="Laser hair removal at Skinhaus Stockport"
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 400px"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
