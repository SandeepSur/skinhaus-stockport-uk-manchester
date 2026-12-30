import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TREATMENTS, type TreatmentRoom } from "@/data/services";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

export function ExploreOtherTreatments({
  currentSlug,
  currentRoom,
}: {
  currentSlug: string;
  currentRoom: TreatmentRoom;
}) {
  const sameRoom = TREATMENTS.filter(
    (item) => item.slug !== currentSlug && item.room === currentRoom
  );
  const otherRooms = TREATMENTS.filter(
    (item) => item.slug !== currentSlug && item.room !== currentRoom
  );
  const others = [...sameRoom, ...otherRooms].slice(0, 3);

  return (
    <section className="bg-pistachio py-16 sm:py-20 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive/70">
            More treatments
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-olive">
            Explore other treatments
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((treatment, index) => (
            <Reveal
              key={treatment.slug}
              delay={Math.min(index, 2) * 0.08}
              className="flex"
            >
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex w-full flex-col rounded-none border border-olive/15 bg-white p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-none">
                  <SiteImage
                    filename={treatment.image}
                    alt={treatment.alt}
                    aspectClass="aspect-[4/5]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl text-olive">
                      {treatment.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-olive/75">
                      {treatment.cardLine}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-olive/15 pt-3">
                    <div className="flex items-center gap-3 text-xs font-semibold text-olive">
                      <span>{treatment.price}</span>
                      {treatment.time && treatment.time !== "–" ? (
                        <span className="text-olive/65 font-medium">
                          {treatment.time}
                        </span>
                      ) : null}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-olive group-hover:underline underline-offset-4">
                      View
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
