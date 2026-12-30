import { SiteImage } from "@/components/SiteImage";
import { MeetLisdaliaSection } from "@/components/MeetLisdaliaSection";

export function MeetLisdalia() {
  return (
    <MeetLisdaliaSection
      photoSlot={
        <div className="mx-auto max-w-[440px] lg:mx-0">
          <SiteImage
            filename="onwers.png"
            alt="Lisdalia, nurse prescriber at Skinhaus Stockport"
            aspectClass="aspect-[4/5]"
            sizes="(max-width: 1024px) 100vw, 440px"
            objectPosition="object-top"
          />
        </div>
      }
    />
  );
}
