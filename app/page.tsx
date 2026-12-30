import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FloorPlanSection } from "@/components/FloorPlanSection";
import { LaserFeature } from "@/components/LaserFeature";
import { MeetLisdalia } from "@/components/MeetLisdalia";
import { MassageFeature } from "@/components/MassageFeature";
import { BigQuote } from "@/components/BigQuote";
import { PricesSection } from "@/components/PricesSection";
import { HowItWorks } from "@/components/HowItWorks";
import { ClinicSection } from "@/components/ClinicSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { VisitSection } from "@/components/VisitSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header activePath="/" />
      <main>
        <Hero />
        <FloorPlanSection />
        <LaserFeature />
        <MeetLisdalia />
        <MassageFeature />
        <BigQuote />
        <PricesSection />
        <HowItWorks />
        <ClinicSection />
        <ReviewsSection />
        <FaqSection />
        <VisitSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
