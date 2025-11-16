"use client";

import { Toolbar } from "./components/ui/Toolbar";
import { HeroSection } from "./components/sections/HeroSection";
import TechnologiesLit from "./components/sections/TechnologiesLit";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ContactSection } from "./components/sections/ContactSection";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <div className=" bg-background">
      <Toolbar />
      <HeroSection />
      <TechnologiesLit />
      <ProjectsSection />
      {/*<ContactSection />*/}
      <Footer />
    </div>
  );
}
