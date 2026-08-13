"use client";

import React from "react";
import { TechnicalEngagementForm } from "../TechnicalEngagementForm";
import Link from "next/link";
import { cn } from "@/lib/utils";

const ContactSection = () => {
  return (
    <section id="contact" className="relative z-[100] min-h-screen max-w-7xl mx-auto px-4 py-24 pointer-events-auto">
      <Link href={"#contact"}>
        <h2
          className={cn(
            "bg-clip-text text-4xl text-center text-transparent md:text-7xl pt-16 mb-12 font-bold",
            "bg-gradient-to-b from-black/80 to-black/50",
            "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20 dark:bg-opacity-50"
          )}
        >
          ENGAGEMENT <br />
        </h2>
      </Link>

      <div className="flex flex-col items-center justify-center space-y-12 relative z-[101]">
        <div className="max-w-2xl text-center space-y-4">
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-200">
            Professional Consultation & Technical Strategy
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Looking for security audits, blockchain architecture, or AI-driven automation? 
            Fill out the form below to initiate a formal technical engagement.
          </p>
        </div>

        <div className="w-full max-w-4xl relative z-[102]">
          <TechnicalEngagementForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
