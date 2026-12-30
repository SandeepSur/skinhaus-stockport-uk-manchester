import Link from "next/link";
import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { Reveal } from "@/components/Reveal";

export function MassageFeature() {
  return (
    <section className="bg-pistachio py-16 sm:py-24 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5 order-2 lg:order-1 flex justify-center lg:justify-start">
            <div className="w-full max-w-[400px]">
              <SiteImage
                filename="massage.jpg"
                alt="Massage therapy at Skinhaus Stockport"
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 400px"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[52px] text-olive">
              {SITE.massageFeature.heading}
            </h2>

            <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-olive/85">
              {SITE.massageFeature.text}
            </p>

            <div className="mt-8">
              <Link
                href={SITE.massageFeature.href}
                className="inline-flex items-center justify-center rounded-none bg-brick px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {SITE.massageFeature.buttonText}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
