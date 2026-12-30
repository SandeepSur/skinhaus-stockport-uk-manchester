"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { ROOMS, TREATMENTS, type TreatmentRoom } from "@/data/services";
import { SITE } from "@/data/site";
import { FloorPlanLines } from "@/components/FloorPlanGraphic";
import { Reveal } from "@/components/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const ROOM_GEOMETRY: Record<
  TreatmentRoom,
  { style: React.CSSProperties; sizeLabel: string }
> = {
  face: {
    style: { left: "0%", top: "0%", width: "55%", height: "45%" },
    sizeLabel: "Room 01",
  },
  skin: {
    style: { left: "55%", top: "0%", width: "45%", height: "57.5%" },
    sizeLabel: "Room 02",
  },
  laser: {
    style: { left: "0%", top: "45%", width: "55%", height: "25%" },
    sizeLabel: "Room 03",
  },
  body: {
    style: { left: "0%", top: "70%", width: "55%", height: "30%" },
    sizeLabel: "Room 04",
  },
  massage: {
    style: { left: "55%", top: "57.5%", width: "45%", height: "42.5%" },
    sizeLabel: "Room 05",
  },
};

export function FloorPlanSection() {
  const [activeRoom, setActiveRoom] = useState<TreatmentRoom>("face");
  const [mobileOpenRoom, setMobileOpenRoom] = useState<TreatmentRoom | null>(
    "face"
  );
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const selectedRoomObj =
    ROOMS.find((room) => room.id === activeRoom) ?? ROOMS[0];
  const selectedTreatments = TREATMENTS.filter(
    (item) => item.room === activeRoom
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const fpLines = Array.from(
        section.querySelectorAll<SVGGeometryElement>("[data-fp-line]")
      );
      const roomLabels = section.querySelectorAll("[data-room-label]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (fpLines.length > 0) {
          fpLines.forEach((line) => {
            const length = line.getTotalLength();
            gsap.set(line, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          });
        }

        if (roomLabels.length > 0) {
          gsap.set(roomLabels, { opacity: 0, y: 8 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });

        if (fpLines.length > 0) {
          tl.to(fpLines, {
            strokeDashoffset: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power2.inOut",
          });
        }

        if (roomLabels.length > 0) {
          tl.to(
            roomLabels,
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.2"
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panel,
          { opacity: 0, x: 16 },
          { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }
        );
      });

      return () => mm.revert();
    },
    { dependencies: [activeRoom], scope: sectionRef }
  );

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="bg-white py-16 sm:py-24 text-olive"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
            Treatments
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] text-olive">
            {SITE.floorPlan.heading}
          </h2>
        </Reveal>

        {/* Desktop interactive floor plan */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[440px] bg-white">
              {/* Clickable room regions */}
              {ROOMS.map((room) => {
                const isSelected = room.id === activeRoom;
                const geo = ROOM_GEOMETRY[room.id];
                return (
                  <button
                    key={room.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveRoom(room.id)}
                    style={geo.style}
                    className={`absolute z-10 flex flex-col justify-between p-4 text-left transition-colors duration-200 focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-olive ${
                      isSelected
                        ? "bg-brick text-white"
                        : "bg-transparent text-olive hover:bg-pistachio/60"
                    }`}
                  >
                    <span
                      data-room-label
                      className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                        isSelected ? "text-white/80" : "text-olive/60"
                      }`}
                    >
                      {geo.sizeLabel}
                    </span>
                    <span
                      data-room-label
                      className="font-display text-2xl font-medium tracking-tight"
                    >
                      {room.label}
                    </span>
                  </button>
                );
              })}

              {/* SVG walls on top (pointer-events-none) */}
              <div className="pointer-events-none absolute inset-0 z-20 text-olive">
                <FloorPlanLines strokeWidth={2.5} className="h-full w-full" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={panelRef}
              className="border-t-2 border-olive pt-6"
              aria-live="polite"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-3xl text-olive">
                  {selectedRoomObj.label}
                </h3>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-olive/60">
                  {selectedTreatments.length}{" "}
                  {selectedTreatments.length === 1 ? "treatment" : "treatments"}
                </span>
              </div>
              <p className="mt-2 text-base text-olive/80">
                {selectedRoomObj.line}
              </p>

              <div className="mt-6 divide-y divide-olive/15 border-y border-olive/15">
                {selectedTreatments.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/treatments/${item.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 px-2 transition-colors hover:bg-pistachio/45"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xl font-medium text-olive">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-sm text-olive/75">
                        {item.cardLine}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      <span className="text-sm font-semibold text-olive whitespace-nowrap">
                        {item.price}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-olive transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile full-width accordion */}
        <div className="mt-8 space-y-3 lg:hidden">
          {ROOMS.map((room) => {
            const isOpen = mobileOpenRoom === room.id;
            const roomTreatments = TREATMENTS.filter(
              (item) => item.room === room.id
            );

            return (
              <div key={room.id} className="border border-olive/20 bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setMobileOpenRoom((prev) =>
                      prev === room.id ? null : room.id
                    )
                  }
                  className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive ${
                    isOpen ? "bg-brick text-white" : "bg-pistachio/40 text-olive"
                  }`}
                >
                  <div>
                    <span className="block font-display text-2xl font-medium">
                      {room.label}
                    </span>
                    <span
                      className={`mt-0.5 block text-sm ${
                        isOpen ? "text-white/90" : "text-olive/75"
                      }`}
                    >
                      {room.line}
                    </span>
                  </div>
                  <span className="shrink-0">
                    {isOpen ? (
                      <Minus className="h-5 w-5" strokeWidth={2} />
                    ) : (
                      <Plus className="h-5 w-5" strokeWidth={2} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="divide-y divide-olive/15 px-5 py-2">
                    {roomTreatments.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/treatments/${item.slug}`}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        <div className="min-w-0">
                          <p className="font-display text-lg font-medium text-olive">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-sm text-olive/75">
                            {item.cardLine}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="text-sm font-semibold text-olive">
                            {item.price}
                          </span>
                          <ArrowRight className="h-4 w-4 text-olive" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
