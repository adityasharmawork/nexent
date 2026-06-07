import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HonestStrip } from "@/components/sections/HonestStrip";
import { ProofSection } from "@/components/sections/ProofSection";
import { ConceptWork } from "@/components/sections/ConceptWork";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { YouBringWeOwn } from "@/components/sections/YouBringWeOwn";
import { AiEra } from "@/components/sections/AiEra";
import { Principles } from "@/components/sections/Principles";
import { Contact } from "@/components/sections/Contact";
import { TweaksPanel } from "@/components/ui/TweaksPanel";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <HonestStrip />
        <ProofSection />
        <ConceptWork />
        <WhatWeBuild />
        <YouBringWeOwn />
        <AiEra />
        <Principles />
        <Contact />
      </main>
      <Footer />
      <TweaksPanel />
    </>
  );
}
