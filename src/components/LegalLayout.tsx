"use client";

import React from "react";
import { cn } from "@/lib/utils";
import SmoothScroll from "@/components/smooth-scroll";
import AnimatedBackground from "@/components/animated-background";

interface LegalLayoutProps {
    title: string;
    lastUpdated: string;
    children: React.ReactNode;
}

export const LegalLayout = ({ title, lastUpdated, children }: LegalLayoutProps) => {
    return (
        <SmoothScroll>
            <main className="relative min-h-screen bg-slate-100 dark:bg-transparent">
                <div className="top-0 z-0 fixed w-full h-screen pointer-events-none">
                    <AnimatedBackground showKeyboard={false} />
                </div>
                
                <div className="relative z-10 pt-32 pb-20 px-4 md:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-slate-200 dark:border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl">
                            <div className="space-y-4 mb-12 border-b border-slate-200 dark:border-zinc-800 pb-8">
                                <h1 className={cn(
                                    "text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white"
                                )}>
                                    {title}
                                </h1>
                                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                                    Last Updated: {lastUpdated}
                                </p>
                            </div>
                            
                            <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-li:leading-relaxed prose-strong:text-slate-900 dark:prose-strong:text-white prose-a:text-blue-600 dark:prose-a:text-blue-400">
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </SmoothScroll>
    );
};
