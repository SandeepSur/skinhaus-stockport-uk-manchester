"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export interface FaqItem {
  question: string;
  answer: string;
}

export function TreatmentFaq({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-20 text-olive">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
            Questions
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-olive">
            Before you knock
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 space-y-3">
            {items.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question}
                  className="border border-olive/15 bg-pistachio/40 px-6 py-5 sm:px-7 sm:py-6"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                  >
                    <span className="font-display text-xl sm:text-2xl text-olive">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-olive">
                      {isOpen ? (
                        <Minus className="h-5 w-5" strokeWidth={2} />
                      ) : (
                        <Plus className="h-5 w-5" strokeWidth={2} />
                      )}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-olive/85">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
