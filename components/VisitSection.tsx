import { SITE, getBookingLink, getMapUrls, getPhoneHref } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function VisitSection() {
  const { embedUrl, directionsUrl } = getMapUrls();
  const phoneHref = getPhoneHref();
  const bookingLink = getBookingLink();

  return (
    <section id="contact" className="bg-pistachio py-16 sm:py-24 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-center gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
                Contact
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl text-olive">
                Visit {SITE.name}
              </h2>

              <dl className="mt-6 space-y-4 text-sm sm:text-base text-olive">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-olive/65">
                    Address
                  </dt>
                  <dd className="mt-1 font-semibold text-olive">
                    {SITE.address}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-olive/65">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={phoneHref}
                      className="font-semibold text-olive underline-offset-4 hover:underline"
                    >
                      {SITE.phone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-olive/65">
                    Opening hours
                  </dt>
                  <dd className="mt-1 font-medium text-olive">
                    {SITE.hours}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={bookingLink.href}
                  target={bookingLink.target}
                  rel={bookingLink.rel}
                  className="inline-flex items-center justify-center rounded-none bg-brick px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Book online
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-none border border-olive bg-white px-7 py-3.5 text-sm font-semibold text-olive transition-colors hover:bg-olive hover:text-white"
                >
                  Get directions
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex">
            <div className="min-h-[340px] lg:min-h-[420px] w-full overflow-hidden rounded-none border border-olive/15 bg-white">
              <iframe
                title={`${SITE.name} location map`}
                src={embedUrl}
                className="h-full w-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
