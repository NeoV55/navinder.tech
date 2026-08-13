"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CoverflowCarouselProps {
    items: React.ReactNode[];
    initialIndex?: number;
    className?: string;
}

export const CoverflowCarousel = ({
    items,
    initialIndex = 0,
    className,
}: CoverflowCarouselProps) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
        setIsAutoPlaying(false);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
        setIsAutoPlaying(false);
    };

    useEffect(() => {
        if (isAutoPlaying) {
            autoPlayRef.current = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % items.length);
            }, 5000);
        } else {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        }
        return () => {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        };
    }, [isAutoPlaying, items.length]);

    return (
        <div className={cn("relative w-full overflow-hidden py-20 px-4", className)}>
            <div className="flex items-center justify-center min-h-[600px] perspective-[1500px]">
                <div className="relative w-full max-w-[450px] flex items-center justify-center transform-style-3d">
                    {items.map((item, index) => {
                        const offset = index - currentIndex;
                        
                        // Handle circular wrap
                        let displayOffset = offset;
                        if (offset > items.length / 2) displayOffset -= items.length;
                        if (offset < -items.length / 2) displayOffset += items.length;
                        
                        const isCenter = index === currentIndex;
                        const isVisible = Math.abs(displayOffset) <= 2;

                        if (!isVisible) return null;

                        return (
                            <motion.div
                                key={index}
                                initial={false}
                                animate={{
                                    x: displayOffset * 300, // Increased spread
                                    scale: isCenter ? 1 : 0.85, // Less scaling down
                                    rotateY: displayOffset * -20, // Reduced rotation for more "normal" look
                                    z: isCenter ? 0 : -150,
                                    opacity: 1 - Math.abs(displayOffset) * 0.2,
                                    filter: isCenter ? "blur(0px)" : "blur(1px)",
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 20,
                                }}
                                onClick={() => {
                                    setCurrentIndex(index);
                                    setIsAutoPlaying(false);
                                }}
                                className={cn(
                                    "absolute w-full cursor-pointer transition-all duration-300",
                                    isCenter ? "z-20" : "z-10"
                                )}
                                style={{
                                    transformStyle: "preserve-3d",
                                }}
                            >
                                {item}
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-center items-center gap-6 mt-12">
                <button
                    onClick={handlePrev}
                    className="p-3 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 shadow-lg hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 active:scale-95 group"
                >
                    <ChevronLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
                </button>
                
                <div className="flex gap-2">
                    {items.map((_, i) => (
                        <div
                            key={i}
                            onClick={() => {
                                setCurrentIndex(i);
                                setIsAutoPlaying(false);
                            }}
                            className={cn(
                                "h-1.5 transition-all duration-300 rounded-full cursor-pointer",
                                i === currentIndex ? "w-8 bg-blue-600" : "w-2 bg-slate-300 dark:bg-zinc-700 hover:bg-blue-400"
                            )}
                        />
                    ))}
                </div>

                <button
                    onClick={handleNext}
                    className="p-3 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 shadow-lg hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 active:scale-95 group"
                >
                    <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                </button>
            </div>
        </div>
    );
};
