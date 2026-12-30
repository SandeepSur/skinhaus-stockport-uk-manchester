"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export function HeroAnimator({
  textSlot,
  imageSlot,
}: {
  textSlot: ReactNode;
  imageSlot: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const h1Lines = section.querySelectorAll("[data-hero-h1-line]");
      const otherLines = section.querySelectorAll("[data-hero-line]");
      const photoEl = section.querySelector("[data-hero-photo]");
      const fpLines = Array.from(
        section.querySelectorAll<SVGGeometryElement>("[data-fp-line]")
      );

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();

        if (fpLines.length > 0) {
          fpLines.forEach((line) => {
            const length = line.getTotalLength();
            gsap.set(line, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          });

          tl.to(fpLines, {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power2.inOut",
          });
        }

        if (photoEl) {
          gsap.set(photoEl, {
            clipPath: "inset(0 0 100% 0)",
          });
          tl.to(
            photoEl,
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 0.85,
              ease: "power3.out",
            },
            0.55
          );
        }

        if (h1Lines.length > 0) {
          gsap.set(h1Lines, { y: 24, opacity: 0 });
          tl.to(
            h1Lines,
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
            },
            0.1
          );
        }

        if (otherLines.length > 0) {
          gsap.set(otherLines, { y: 18, opacity: 0 });
          tl.to(
            otherLines,
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.2
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="bg-pistachio text-olive overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {textSlot}
          {imageSlot}
        </div>
      </div>
    </section>
  );
}
