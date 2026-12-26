import { Hero } from "@/components/home/Hero";
import { Branches } from "@/components/home/Branches";
import { CampusTour } from "@/components/home/CampusTour";
import { TrustBar } from "@/components/home/TrustBar";
import { About } from "@/components/home/About";
import { WhyChoose } from "@/components/home/WhyChoose";
import { MissionVision } from "@/components/home/MissionVision";
import { Academics } from "@/components/home/Academics";
import { Campus } from "@/components/home/Campus";
import { Houses } from "@/components/home/Houses";
import { PrincipalMessage } from "@/components/home/PrincipalMessage";
import { SchoolLife } from "@/components/home/SchoolLife";
import { Admissions } from "@/components/home/Admissions";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";
import { FinalCta } from "@/components/home/FinalCta";
import { admissionsPageJsonLd, faqJsonLd, jsonLdString } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString([admissionsPageJsonLd(), faqJsonLd()]) }}
      />
      <Hero />
      <TrustBar />
      <Branches />
      <About />
      <CampusTour />
      <WhyChoose />
      <Academics />
      <Admissions />
      <Campus />
      <SchoolLife />
      <Houses />
      <PrincipalMessage />
      <MissionVision />
      <Faq />
      <Contact />
      <FinalCta />
    </>
  );
}
