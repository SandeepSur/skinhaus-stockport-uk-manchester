"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { ROOMS, TREATMENTS, type TreatmentRoom } from "@/data/services";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function PricesSection() {
  const [openRoom, setOpenRoom] = useState<TreatmentRoom | null>("face");

  return (
    <section id="prices" className="bg-white py-16 sm:py-24 text-olive">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
            Prices
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] text-olive">
            {SITE.prices.heading}
          </h2>
        </Reveal>

        {/* Desktop grouped tables */}
        <div className="mt-10 hidden md:block space-y-10">
          {ROOMS.map((room) => {
            const items = TREATMENTS.filter((item) => item.room === room.id);
            const fatFreezing = items.find(
              (item) => item.slug === "fat-freezing"
            );

            return (
              <Reveal key={room.id} delay={0.05}>
                <div className="border border-olive/20 bg-white">
                  <div className="flex items-baseline justify-between border-b border-olive/20 bg-pistachio/50 px-6 py-4">
                    <h3 className="font-display text-2xl text-olive">
                      {room.label}
                    </h3>
                    <span className="text-sm text-olive/75">{room.line}</span>
                  </div>

                  <div className="divide-y divide-olive/15">
                    {items.map((item) => (
                      <div
                        key={item.slug}
                        className="grid grid-cols-12 items-center gap-4 px-6 py-4 transition-colors hover:bg-pistachio/25"
                      >
                        <div className="col-span-6 font-semibold text-olive">
                          <Link
                            href={`/treatments/${item.slug}`}
                            className="hover:underline underline-offset-4"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <div className="col-span-3 text-sm text-olive/75">
                          {item.time}
                        </div>
                        <div className="col-span-3 text-right font-semibold text-olive">
                          {item.price}
                        </div>
                      </div>
                    ))}
                  </div>

                  {fatFreezing?.priceTable && (
                    <div className="border-t border-olive/20 bg-pistachio/25 px-6 py-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive/75">
                        Fat Freezing area prices
                      </p>
                      <div className="mt-3 grid grid-cols-4 gap-3">
                        {fatFreezing.priceTable.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between border border-olive/15 bg-white px-3.5 py-2.5 text-sm"
                          >
                            <span className="text-olive/80">{row.label}</span>
                            <span className="font-semibold text-olive">
                              {row.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Mobile room accordions */}
        <div className="mt-8 space-y-3 md:hidden">
          {ROOMS.map((room) => {
            const isOpen = openRoom === room.id;
            const items = TREATMENTS.filter((item) => item.room === room.id);
            const fatFreezing = items.find(
              (item) => item.slug === "fat-freezing"
            );

            return (
              <div key={room.id} className="border border-olive/20 bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenRoom((prev) => (prev === room.id ? null : room.id))
                  }
                  className={`flex w-full items-center justify-between px-5 py-4 text-left ${
                    isOpen ? "bg-olive text-white" : "bg-pistachio/50 text-olive"
                  }`}
                >
                  <span className="font-display text-2xl font-medium">
                    {room.label}
                  </span>
                  {isOpen ? (
                    <Minus className="h-5 w-5 shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="divide-y divide-olive/15 px-5 py-2">
                    {items.map((item) => (
                      <div key={item.slug} className="py-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            href={`/treatments/${item.slug}`}
                            className="font-semibold text-olive underline-offset-4 hover:underline"
                          >
                            {item.name}
                          </Link>
                          <span className="shrink-0 font-semibold text-olive text-sm">
                            {item.price}
                          </span>
                        </div>
                        {item.time && item.time !== "–" ? (
                          <p className="mt-1 text-xs text-olive/70">
                            {item.time}
                          </p>
                        ) : null}
                      </div>
                    ))}

                    {fatFreezing?.priceTable && (
                      <div className="py-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive/70">
                          Fat Freezing area prices
                        </p>
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          {fatFreezing.priceTable.map((row) => (
                            <div
                              key={row.label}
                              className="flex items-center justify-between border border-olive/15 bg-pistachio/30 px-3 py-2 text-xs"
                            >
                              <span className="text-olive/80">{row.label}</span>
                              <span className="font-semibold text-olive">
                                {row.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <p className="mt-6 text-sm font-medium text-olive/80">
            {SITE.prices.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
