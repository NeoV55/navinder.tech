"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  FaShieldAlt,
  FaBrain,
  FaCloud,
  FaLaptopCode,
  FaNetworkWired,
  FaGraduationCap,
} from "react-icons/fa";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SERVICES_DATA = [
  {
    title: "Cyber Security Consulting & Strategy",
    icon: FaShieldAlt,
    description:
      "Expert risk mitigation and architectural hardening to safeguard your digital infrastructure.",
    items: [
      "Vulnerability Assessment & Gap Analysis",
      "Zero-Trust Architecture & Governance",
      "Blockchain & Smart Contract Audits",
      "Regulatory & Compliance Standards",
    ],
  },
  {
    title: "Data Science & AI Solutions",
    icon: FaBrain,
    description:
      "Unlock actionable insights with advanced machine learning and analytics.",
    items: [
      "Data Lakes, Warehouses & Pipelines",
      "Machine Learning Solutions",
      "AI-Driven Blockchain Solutions",
      "Computer Vision & Edge Intelligence",
      "NLP & LLM Model Integration",
    ],
  },
  {
    title: "Cloud & Virtualization Solutions",
    icon: FaCloud,
    description:
      "Scalable infrastructure designed for resilience and performance.",
    items: [
      "Enterprise Virtualization Solutions",
      "Disaster Recovery & Backup Management",
      "High-Performance Compute (HPC) Clusters",
      "Hyper-Converged Infrastructure Design",
      "Multi-Cloud Strategy & Hybrid Integration",
    ],
  },
  {
    title: "Software, Blockchain and AI Developments",
    icon: FaLaptopCode,
    description:
      "Bespoke software tailored to your unique business requirements.",
    items: [
      "Full-Cycle Software Engineering",
      "Decentralized Protocol dApp Architecture",
      "Neural Network Design & Fine-Tuning",
      "DevSecOps & Automated CI/CD Pipelines",
      "Cross-Platform Mobile & Web Ecosystems",
    ],
  },
  {
    title: "ICT Services, Ops and Management",
    icon: FaNetworkWired,
    description:
      "Strategic IT operations to optimize efficiency and reliable growth.",
    items: [
      "IT Governance & Framework Alignment",
      "Enterprise Asset & Lifecycle Management",
      "Business Continuity & Resilience Planning",
      "MSP & Vendor Ecosystem Orchestration",
      "Infrastructure Monitoring & AIOps",
    ],
  },
  {
    title: "Education and Publications",
    icon: FaGraduationCap,
    description:
      "Empowering minds through comprehensive ICT and cybersecurity education.",
    items: [
      "Custom Corporate Training Programs",
      "Technical Research Publications",
      "Professional Certification Coaching",
      "Deep-Tech Mentorship & Coding Labs",
      "Security Awareness & Behavioral Science",
    ],
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="min-h-screen max-w-7xl mx-auto px-4 py-24 space-y-20">
      <div className="text-center space-y-4">
        <Link href="#services">
          <h2
            className={cn(
              "bg-clip-text text-4xl text-center text-transparent md:text-7xl font-bold",
              "bg-gradient-to-b from-black/80 to-black/50",
              "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20"
            )}
          >
            SERVICES
          </h2>
        </Link>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
          Specialized technical consulting and engineering services across multiple domains.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_DATA.map((service, index) => {
          const Icon = service.icon;

          return (
            <Card key={index} className="flex flex-col h-full bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 hover:border-blue-500/50 transition-all duration-500 group">
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-500">
                  <Icon className="text-2xl text-blue-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex-1 pt-0">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-zinc-800 to-transparent mb-6" />
                <ul className="space-y-3">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <div className="p-6 pt-0">
                <Link href="/#contact">
                    <Badge variant="outline" className="cursor-pointer hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all py-1.5 px-4 rounded-full border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-slate-400 font-medium">
                        Inquire Engagement
                    </Badge>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
