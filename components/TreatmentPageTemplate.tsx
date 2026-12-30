import {
  getBeforeYouBook,
  ROOMS,
  type TreatmentItem,
} from "@/data/services";
import { REVIEWS, type ReviewCategory } from "@/data/reviews";
import { SITE, getBookingLink, getPhoneHref } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { HowItWorks } from "@/components/HowItWorks";
import { TreatmentFaq } from "@/components/TreatmentFaq";
import { ExploreOtherTreatments } from "@/components/ExploreOtherTreatments";
import { FinalCta } from "@/components/FinalCta";

export function TreatmentPageTemplate({
  treatment,
}: {
  treatment: TreatmentItem;
}) {
  const categoryMatches = REVIEWS.filter((review) =>
    review.categories.includes(treatment.room as ReviewCategory)
  );
  const generalFill = REVIEWS.filter(
    (review) =>
      review.categories.includes("general") && !categoryMatches.includes(review)
  );
  const matchingReviews = [...categoryMatches, ...generalFill].slice(0, 2);

  const howToBookFaq = SITE.faqs.find(
    (faq) => faq.question === "How do I book?"
  );
  const combinedFaqs = [
    ...treatment.faqs,
    ...(howToBookFaq ? [howToBookFaq] : []),
  ];

  const beforeYouBookParagraphs = getBeforeYouBook(treatment);
  const bookingLink = getBookingLink();
  const phoneHref = getPhoneHref();
  const roomObj = ROOMS.find((r) => r.id === treatment.room);
  const eyebrow = roomObj
    ? `${SITE.name} · ${roomObj.label}`
    : SITE.name;

  const hasPriceTable = Boolean(treatment.priceTable?.length);
  const hasMenu = Boolean(treatment.menu?.length);

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-pistachio text-olive">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-olive">
                <span className="h-[2px] w-6 bg-brick" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-olive">
                {treatment.name}
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-olive/85">
                {treatment.cardLine}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                <span className="border border-olive/30 bg-white px-4 py-1.5 text-olive">
                  {treatment.price}
                </span>
                {treatment.time && treatment.time !== "–" ? (
                  <span className="border border-olive/30 bg-white px-4 py-1.5 text-olive/85">
                    {treatment.time}
                  </span>
                ) : null}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={bookingLink.href}
                  target={bookingLink.target}
                  rel={bookingLink.rel}
                  className="inline-flex items-center justify-center rounded-none bg-brick px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Book online
                </a>
                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center rounded-none border border-olive bg-transparent px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white"
                >
                  Call us
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[380px]">
                <SiteImage
                  filename={treatment.image}
                  alt={treatment.alt}
                  aspectClass="aspect-[4/5]"
                  sizes="(max-width: 1024px) 100vw, 380px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What it is */}
      <section className="bg-white py-16 sm:py-24 text-olive">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
              The treatment
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-olive">
              What it is
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-olive/85">
              {treatment.about}
            </p>
          </Reveal>

          {/* 3. Price table or menu if it has one */}
          {hasPriceTable && treatment.priceTable ? (
            <Reveal delay={0.08}>
              <div className="mt-10 border border-olive/20 bg-white">
                <div className="border-b border-olive/20 bg-pistachio/50 px-6 py-4">
                  <h3 className="font-display text-2xl text-olive">
                    Prices by area
                  </h3>
                </div>
                <div className="grid grid-cols-1 divide-y divide-olive/15 sm:grid-cols-2 sm:divide-y-0 sm:gap-px sm:bg-olive/15">
                  {treatment.priceTable.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between bg-white px-6 py-4"
                    >
                      <span className="font-medium text-olive">
                        {row.label}
                      </span>
                      <span className="font-semibold text-olive">
                        {row.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}

          {hasMenu && treatment.menu ? (
            <Reveal delay={0.08}>
              <div className="mt-10 border border-olive/20 bg-white">
                <div className="border-b border-olive/20 bg-pistachio/50 px-6 py-4">
                  <h3 className="font-display text-2xl text-olive">
                    Massage menu
                  </h3>
                </div>
                <div className="divide-y divide-olive/15">
                  {treatment.menu.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-semibold text-olive">
                        {row.label}
                      </span>
                      <div className="flex items-center gap-6 text-sm">
                        {row.time ? (
                          <span className="text-olive/75">{row.time}</span>
                        ) : null}
                        <span className="font-semibold text-olive">
                          {row.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* 4. How it works */}
      <HowItWorks />

      {/* 5. Before you book */}
      <section className="bg-white py-16 sm:py-20 text-olive">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="border border-olive/20 bg-pistachio/35 p-7 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
                Important information
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl text-olive">
                Before you book
              </h2>
              <div className="mt-4 space-y-3 text-base sm:text-lg leading-relaxed text-olive/85">
                {beforeYouBookParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. 2 matching reviews */}
      <section
        data-theme="olive"
        className="bg-olive py-16 sm:py-20 text-white"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pistachio">
              Client feedback
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-white">
              {SITE.rating.label}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {matchingReviews.map((review, index) => (
              <Reveal key={review.author} delay={index * 0.08} className="flex">
                <article className="flex w-full flex-col justify-between rounded-none bg-white p-7 sm:p-8 text-olive">
                  <div>
                    <p className="text-base leading-relaxed text-olive">
                      “{review.text}”
                    </p>
                    {review.note ? (
                      <p className="mt-3 text-xs text-olive/60">
                        {review.note}
                      </p>
                    ) : null}
                  </div>
                  <p className="mt-6 pt-4 border-t border-olive/15 text-sm font-semibold text-olive">
                    {review.author}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Treatment FAQs + How do I book? */}
      <TreatmentFaq items={combinedFaqs} />

      {/* 8. 3 other treatments, same room first */}
      <ExploreOtherTreatments
        currentSlug={treatment.slug}
        currentRoom={treatment.room}
      />

      {/* 9. Final CTA */}
      <FinalCta />
    </>
  );
}
