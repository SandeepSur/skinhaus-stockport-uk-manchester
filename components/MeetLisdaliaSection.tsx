"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE, getBookingLink } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function MeetLisdaliaSection({
  photoSlot,
}: {
  photoSlot: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const bookingLink = getBookingLink();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const photoWrap = section.querySelector("[data-owner-photo]");
      const textLines = section.querySelectorAll("[data-owner-line]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (photoWrap) {
          gsap.set(photoWrap, { clipPath: "inset(100% 0 0 0)" });
        }
        if (textLines.length > 0) {
          gsap.set(textLines, { opacity: 0, y: 24 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        if (photoWrap) {
          tl.to(photoWrap, {
            clipPath: "inset(0% 0 0 0)",
            duration: 0.9,
            ease: "power3.out",
          });
        }

        if (textLines.length > 0) {
          tl.to(
            textLines,
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.25
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="owner"
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 text-olive overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div data-owner-photo className="will-change-[clip-path]">
              {photoSlot}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p
              data-owner-line
              className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70"
            >
              {SITE.owner.eyebrow}
            </p>

            <h2
              data-owner-line
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] text-olive"
            >
              {SITE.owner.heading}
            </h2>

            <div className="mt-6 space-y-4 max-w-xl text-base sm:text-lg leading-relaxed text-olive/85">
              {SITE.owner.paragraphs.map((para) => (
                <p key={para} data-owner-line>
                  {para}
                </p>
              ))}
            </div>

            <ul
              data-owner-line
              className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-y border-olive/15 py-4 text-sm font-semibold text-olive"
            >
              {SITE.owner.facts.map((fact) => (
                <li key={fact} className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 bg-brick"
                    aria-hidden="true"
                  />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            <blockquote
              data-owner-line
              className="mt-6 border-l-2 border-brick pl-5"
            >
              <p className="text-base italic leading-relaxed text-olive">
                “{SITE.owner.quote}”
              </p>
              <footer className="mt-1.5 text-sm font-semibold text-olive/80">
                – {SITE.owner.quoteAuthor}
              </footer>
            </blockquote>

            <div data-owner-line className="mt-8">
              <a
                href={bookingLink.href}
                target={bookingLink.target}
                rel={bookingLink.rel}
                className="inline-flex items-center justify-center rounded-none bg-brick px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {SITE.owner.buttonText}
              </a>
            </div>
          </div>
        </div>

        {/* Smaller strip for Thais */}
        <div
          data-owner-line
          className="mt-16 border-t border-olive/20 pt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl sm:text-3xl text-olive">
              {SITE.owner.thais.heading}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-olive/85">
              {SITE.owner.thais.text}
            </p>
          </div>
          <div className="lg:col-span-7">
            <blockquote className="bg-pistachio p-6 sm:p-7">
              <p className="text-base italic leading-relaxed text-olive">
                “{SITE.owner.thais.quote}”
              </p>
              <footer className="mt-2 text-sm font-semibold text-olive/80">
                – {SITE.owner.thais.quoteAuthor}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
