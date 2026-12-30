"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function BigQuote() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = `“${SITE.bigQuote.quote}”`.split(" ");

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const wordEls = section.querySelectorAll("[data-quote-word]");
      if (wordEls.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(wordEls, { opacity: 0.22 });
        gsap.to(wordEls, {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "center 45%",
            scrub: 0.5,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      data-theme="olive"
      className="bg-olive py-20 sm:py-28 text-white overflow-hidden"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div
          aria-hidden="true"
          className="mx-auto mb-7 h-[2px] w-12 bg-brick"
        />
        <blockquote className="font-display text-3xl sm:text-5xl lg:text-[52px] font-medium leading-[1.15] text-white">
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              data-quote-word
              className="inline-block mr-[0.26em]"
            >
              {word}
            </span>
          ))}
        </blockquote>
        <p className="mt-7 text-sm font-semibold tracking-wide text-pistachio">
          – {SITE.bigQuote.author}
        </p>
      </div>
    </section>
  );
}
