import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { Reveal } from "@/components/Reveal";
import { ClinicAnimator } from "@/components/ClinicAnimator";

export function ClinicSection() {
  const textSlot = (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
          The Clinic
        </p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl text-olive">
          85 Wellington Road South
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-7">
        <blockquote className="bg-pistachio p-6 sm:p-8">
          <p className="text-base sm:text-lg italic leading-relaxed text-olive">
            “{SITE.clinic.quote}”
          </p>
          <footer className="mt-3 text-sm font-semibold text-olive/80">
            – {SITE.clinic.quoteAuthor}
          </footer>
        </blockquote>
      </Reveal>
    </div>
  );

  const imageSlot = (
    <SiteImage
      filename="clinic.jpg"
      alt="Inside Skinhaus Stockport"
      aspectClass="aspect-[3/2]"
      sizes="(max-width: 1280px) 100vw, 1200px"
    />
  );

  return <ClinicAnimator textSlot={textSlot} imageSlot={imageSlot} />;
}
