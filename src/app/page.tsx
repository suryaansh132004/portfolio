import React from "react";
import { IDEShell } from "@/components/ide/IDEShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkStrip } from "@/components/sections/WorkStrip";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PhotographySection } from "@/components/sections/PhotographySection";
import { MiscSection } from "@/components/sections/MiscSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { CertificatesSection } from "@/components/certificates/CertificatesSection";
import { OffDutyStrip } from "@/components/sections/OffDutyStrip";

export default function Home() {
  return (
    <IDEShell>
      <HeroSection />
      <AboutSection />
      <WorkStrip />
      <TechStackSection />
      <ProjectsSection />
      <CertificatesSection />
      <OffDutyStrip />
      <PhotographySection />
      <MiscSection />
      <ContactFooter />
    </IDEShell>
  );
}
