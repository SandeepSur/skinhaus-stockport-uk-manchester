"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";
import { FloorPlanLines } from "@/components/FloorPlanGraphic";
import { Reveal } from "@/components/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const STEP_ROOM_RECTS = [
  { x: 2, y: 2, width: 218, height: 178 }, // Face
  { x: 220, y: 2, width: 178, height: 228 }, // Skin
  { x: 2, y: 180, width: 218, height: 100 }, // Laser
  { x: 220, y: 230, width: 178, height: 168 }, // Massage
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const roomFills = section.querySelectorAll<SVGRectElement>("[data-hw-room]");
      const steps = section.querySelectorAll("[data-how-step]");

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (roomFills.length > 0) {
            gsap.set(roomFills, { opacity: 0 });
          }

          if (steps.length > 0) {
            gsap.set(steps, { opacity: 0.35, y: 10 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=1400",
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
            },
          });

          [0, 1, 2, 3].forEach((idx) => {
            if (steps[idx]) {
              tl.to(steps[idx], { opacity: 1, y: 0, duration: 0.8 }, idx);
            }
            if (roomFills[idx]) {
              tl.to(roomFills[idx], { opacity: 1, duration: 0.8 }, idx);
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-pistachio py-16 sm:py-24 text-olive overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col items-start">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
                How it works
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl text-olive">
                {SITE.howItWorks.heading}
              </h2>
            </Reveal>

            <div className="relative mt-8 w-44 sm:w-52">
              <svg
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full"
                aria-hidden="true"
              >
                {STEP_ROOM_RECTS.map((rect, idx) => (
                  <rect
                    key={idx}
                    data-hw-room
                    x={rect.x}
                    y={rect.y}
                    width={rect.width}
                    height={rect.height}
                    className="fill-brick/85"
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute inset-0 text-olive">
                <FloorPlanLines strokeWidth={2.5} className="h-auto w-full" />
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7 space-y-4">
            {SITE.howItWorks.steps.map((step) => (
              <li
                key={step.number}
                data-how-step
                className="border border-olive/15 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl sm:text-3xl font-medium text-olive/50">
                      {step.number}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl text-olive">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-olive/80 sm:max-w-sm sm:text-right">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
