"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import ProfileSummary from "@/app/hieraci/page"
import Services from "@/app/services/page"

function MainPage() {
  return (
    <>
      <SmoothScroll>
        <main className={cn("bg-slate-100 dark:bg-transparent relative z-10")}>
          <div className="top-0 z-0 fixed w-full h-screen pointer-events-none">
            <AnimatedBackground />
          </div>
          <HeroSection />
          <SkillsSection />
          <ProfileSummary />
          <ProjectsSection />
          <Services />
          <ContactSection />
        </main>
      </SmoothScroll>
    </>
  );
}

export default MainPage;
