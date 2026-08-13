"use client";
import React from "react";
import { DiMongodb, DiNginx, DiNpm, DiPostgresql, DiVim } from "react-icons/di";
import {
  FaAws,
  FaCss3,
  FaDocker,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaHtml5,
  FaLinkedin,
  FaLinux,
  FaNodeJs,
  FaPhone,
  FaReact,
  FaVuejs,
  FaYarn,
} from "react-icons/fa6";
import {
  RiFirebaseFill,
  RiJavascriptFill,
  RiNextjsFill,
  RiTailwindCssFill,
} from "react-icons/ri";
import {
  SiExpress,
  SiJavascript,
  SiKubuntu,
  SiPm2,
  SiPrettier,
  SiTypescript,
  SiVercel,
  SiVscodium,
} from "react-icons/si";
import { TbTerminal2 } from "react-icons/tb";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CONTACT_LINKS = [
  {
    name: "Email",
    content: "navinder.tech@gmail.com",
    href: "mailto:navinder.tech@gmail.com",
    icon: <FaEnvelope className="w-5 h-5" />,
  },
  {
    name: "LinkedIn",
    href: "https://my.linkedin.com/in/navinder-tech-b2600538a",
    content: "/Navinder-Dinesh-Ram",
    icon: <FaLinkedin className="w-5 h-5" />,
  },
  {
    name: "GitHub",
    href: "https://github.com/NeoV55",
    content: "NeoV55",
    icon: <FaGithub className="w-5 h-5" />,
  },
];

const TOOLS = [
  { name: "TypeScript", icon: <SiTypescript className="w-8 h-8 text-[#007acc]" /> },
  { name: "JavaScript", icon: <SiJavascript className="w-8 h-8 text-[#f0db4f]" /> },
  { name: "Next.js", icon: <RiNextjsFill className="w-8 h-8 text-black dark:text-white" /> },
  { name: "React", icon: <FaReact className="w-8 h-8 text-[#61dafb]" /> },
  { name: "Node.js", icon: <FaNodeJs className="w-8 h-8 text-[#6cc24a]" /> },
  { name: "Tailwind", icon: <RiTailwindCssFill className="w-8 h-8 text-[#06b6d4]" /> },
  { name: "Docker", icon: <FaDocker className="w-8 h-8 text-[#2496ed]" /> },
  { name: "PostgreSQL", icon: <DiPostgresql className="w-8 h-8 text-[#336791]" /> },
  { name: "MongoDB", icon: <DiMongodb className="w-8 h-8 text-[#4db33d]" /> },
  { name: "AWS", icon: <FaAws className="w-8 h-8 text-[#FF9900]" /> },
  { name: "Linux", icon: <FaLinux className="w-8 h-8 text-black dark:text-white" /> },
  { name: "Git", icon: <FaGit className="w-8 h-8 text-[#f05032]" /> },
];

import { CERTIFICATIONS } from "@/data/certifications";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-transparent pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 space-y-6 text-center lg:text-left">
            <div className="relative inline-block group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <img
                src="/assets/me.jpg"
                alt="Navinder Dinesh Ram"
                className="relative rounded-full w-48 h-48 md:w-64 md:h-64 object-cover border-4 border-white dark:border-zinc-800 shadow-2xl mx-auto lg:mx-0"
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                Navinder <br />
                <span className="text-blue-600 dark:text-blue-400 font-display">Dinesh Ram</span>
              </h1>
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-none">
                  Full-Stack Architect
                </Badge>
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-none">
                  Web3 Security
                </Badge>
              </div>
            </div>
            
            <div className="flex flex-col gap-3 pt-4">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 transition-all shadow-sm group"
                >
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-zinc-800 group-hover:text-blue-600">
                    {link.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{link.name}</span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{link.content}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="prose dark:prose-invert max-w-none">
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">The Journey</h2>
              <div className="space-y-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  I am a cross-domain technologist specializing in <span className="text-slate-900 dark:text-white font-semibold italic underline decoration-blue-500/50 underline-offset-4 cursor-pointer">cybersecurity</span>, 
                  <span className="text-slate-900 dark:text-white font-semibold italic underline decoration-emerald-500/50 underline-offset-4 ml-1 cursor-pointer">blockchain architecture</span>, and 
                  <span className="text-slate-900 dark:text-white font-semibold italic underline decoration-purple-500/50 underline-offset-4 ml-1 cursor-pointer">AI-driven automation</span>. 
                  My passion lies in bridging the gap between high-performance infrastructure and scalable, secure software.
                </p>
                <p>
                  With a background in deep-tech research and full-cycle engineering, I thrive on turning complex technical challenges 
                  into production-ready solutions. Whether it's auditing decentralized protocols or deploying MLOps pipelines, 
                  I approach every project with a security-first mindset and a drive for optimization.
                </p>
                <p>
                  When I'm not architecting systems, you'll find me contributing to open-source research, exploring emerging 
                  technologies, or mentoring the next generation of engineers through technical education.
                </p>
              </div>
            </div>

            {/* Stats/Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Experience", value: "5+ Years" },
                { label: "Projects", value: "24+ Live" },
                { label: "Certifications", value: "12+" },
                { label: "Commitment", value: "100%" },
              ].map((stat) => (
                <Card key={stat.label} className="bg-white/50 dark:bg-zinc-900/50 border-none shadow-sm backdrop-blur-sm">
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stat.value}</p>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Technical Stack</h2>
              <p className="text-slate-500 dark:text-slate-400">Tools and platforms I use to build production-grade systems.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-blue-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="transition-transform duration-300 group-hover:scale-110">
                  {tool.icon}
                </div>
                <span className="mt-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications Grid */}
        <section className="space-y-8">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Professional Credentials</h2>
            <p className="text-slate-500 dark:text-slate-400">Industry-recognized certifications in security, networking, and systems.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                id={`cert-card-${cert.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="flex items-center gap-6 p-6 rounded-2xl bg-gradient-to-br from-white to-slate-50 dark:from-zinc-900 dark:to-zinc-950 border border-slate-200 dark:border-zinc-800 hover:border-blue-500/50 transition-all"
              >
                <div className="relative w-16 h-16 flex-shrink-0">
                  <img
                    src={cert.icon}
                    alt={cert.name}
                    className="w-full h-full object-contain filter drop-shadow-md"
                    onError={(e) => {
                       // Fallback if path is wrong
                       (e.target as HTMLImageElement).src = '/assets/badges/all_badges.png';
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white">{cert.name}</h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-widest leading-none">Verified Badge</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
