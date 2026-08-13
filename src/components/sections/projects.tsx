"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ArrowUpRight, Github } from "lucide-react";
import { CoverflowCarousel } from "../ui/coverflow-carousel";

const ProjectsSection = () => {
  const projectItems = projects.map((project, index) => (
    <ProjectCard key={project.id} project={project} />
  ));

  return (
    <section id="projects" className="max-w-7xl mx-auto py-32 px-4 space-y-16 overflow-hidden">
      <div className="text-center space-y-4">
        <Link href="#projects">
          <h2
            className={cn(
              "bg-clip-text text-4xl text-center text-transparent md:text-7xl font-bold",
              "bg-gradient-to-b from-black/80 to-black/50",
              "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20"
            )}
          >
            PROJECTS
          </h2>
        </Link>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
          Explore a 3D perspective of technical architectural solutions and full-cycle developments.
        </p>
      </div>

      <div className="w-full">
        <CoverflowCarousel items={projectItems} />
      </div>
    </section>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Card className="h-[550px] w-full flex flex-col overflow-hidden bg-white/80 dark:bg-zinc-900/60 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 shadow-2xl transition-all duration-300">
      <CardHeader className="p-0">
        <div className="aspect-[16/9] relative overflow-hidden bg-slate-100 dark:bg-zinc-800">
          <Image
            src={project.src}
            alt={project.title}
            fill
            className="object-contain p-8"
          />
        </div>
      </CardHeader>
      
      <CardContent className="p-6 flex-1 space-y-4 overflow-y-auto custom-scrollbar">
        <div className="space-y-2">
          <Badge variant="outline" className="text-[10px] uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 border-blue-600/20">
            {project.category}
          </Badge>
          <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </CardTitle>
        </div>
        
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {[...(project.skills.frontend || []), ...(project.skills.backend || [])].map((skill, idx) => (
            <Badge key={idx} variant="secondary" className="text-[10px] bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-300 border-none">
              {skill.title}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-2 flex gap-3 bg-slate-50/50 dark:bg-white/5 mt-auto">
        <Link href={project.live} target="_blank" className="flex-1">
          <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
            Live Demo
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
        {project.github && (
          <Link href={project.github} target="_blank">
            <Button size="sm" variant="outline" className="px-3 border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800">
              <Github className="w-4 h-4" />
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProjectsSection;
