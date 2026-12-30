"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { SITE } from "@/data/site";
import { ROOMS, TREATMENTS } from "@/data/services";
import { Reveal } from "@/components/Reveal";

interface FaqItemWithSlug {
  question: string;
  answer: string;
  treatmentName?: string;
  slug?: string;
}

interface FaqTab {
  id: string;
  label: string;
  faqs: FaqItemWithSlug[];
}

const FAQ_TABS: FaqTab[] = [
  {
    id: "general",
    label: "General",
    faqs: SITE.faqs.map((faq) => ({
      question: faq.question,
      answer: faq.answer,
    })),
  },
  ...ROOMS.map((room) => ({
    id: room.id,
    label: room.label,
    faqs: TREATMENTS.filter((t) => t.room === room.id).flatMap((t) =>
      t.faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
        treatmentName: t.name,
        slug: t.slug,
      }))
    ),
  })),
];

export function FaqSection() {
  const [activeTabId, setActiveTabId] = useState<string>("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTab =
    FAQ_TABS.find((tab) => tab.id === activeTabId) ?? FAQ_TABS[0];

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
    setOpenIndex(0);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % FAQ_TABS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + FAQ_TABS.length) % FAQ_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = FAQ_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = FAQ_TABS[nextIndex];
      handleSelectTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-24 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] text-olive">
            Before you knock
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="lg:col-span-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FAQ_TABS.map((tab, index) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`faq-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`faq-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`shrink-0 whitespace-nowrap rounded-none px-5 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive ${
                      isSelected
                        ? "bg-brick text-white"
                        : "bg-pistachio/60 text-olive hover:bg-pistachio"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`faq-panel-${activeTab.id}`}
              aria-labelledby={`faq-tab-${activeTab.id}`}
              className="lg:col-span-8"
            >
              <div className="space-y-3">
                {activeTab.faqs.map((faq, index) => {
                  const isOpen = openIndex === index;
                  return (
                    <div
                      key={`${faq.treatmentName ?? "gen"}-${faq.question}`}
                      className="border border-olive/15 bg-pistachio/40 px-6 py-5 sm:px-7 sm:py-6"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                      >
                        <div>
                          {faq.treatmentName ? (
                            <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-olive/65">
                              {faq.treatmentName}
                            </span>
                          ) : null}
                          <span className="font-display text-xl sm:text-2xl text-olive">
                            {faq.question}
                          </span>
                        </div>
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
                          {faq.slug ? (
                            <Link
                              href={`/treatments/${faq.slug}`}
                              className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-olive underline underline-offset-4 hover:opacity-75"
                            >
                              See {faq.treatmentName} →
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
