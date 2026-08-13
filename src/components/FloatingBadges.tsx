"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { CERTIFICATIONS } from "@/data/certifications";
import { cn } from "@/lib/utils";

export const FloatingBadges = () => {
    const { scrollYProgress } = useScroll();
    const [isVisible, setIsVisible] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const timer = setTimeout(() => setIsVisible(true), 800);
        return () => clearTimeout(timer);
    }, []);

    // Overall scroll journey
    const journeyOpacity = useTransform(scrollYProgress, [0, 0.4, 0.45], [1, 1, 0]);
    const journeyScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.8]);

    if (!isMounted) return null;

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
            <div className="relative w-full h-full max-w-7xl mx-auto">
                <AnimatePresence>
                    {isVisible && CERTIFICATIONS.map((cert, index) => (
                        <FloatingBadge 
                            key={cert.name} 
                            cert={cert} 
                            index={index} 
                            scrollYProgress={scrollYProgress}
                            journeyOpacity={journeyOpacity}
                            journeyScale={journeyScale}
                        />
                    ))}
                </AnimatePresence>
                
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isVisible ? 0.3 : 0 }}
                    style={{ opacity: journeyOpacity }}
                    className="absolute bottom-10 right-10 hidden lg:block"
                >
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400">
                        Verified Credentials
                    </span>
                </motion.div>
            </div>
        </div>
    );
};

const FloatingBadge = ({ cert, index, scrollYProgress, journeyOpacity, journeyScale }: any) => {
    // --- PROFESSIONAL GRID ALIGNMENT (5 columns x 2 rows) ---
    const COLUMNS = 5;
    const col = index % COLUMNS;
    const row = Math.floor(index / COLUMNS);
    
    // Base position (starting point)
    const startX = -15 + (col * 7.5); 
    const startY = 49 + (row * 10); 

    const xPosPercent = `${startX}%`;
    const yPosPercent = `${startY}%`;

    // Target Positions (Converging down to About section)
    const xPos = useTransform(scrollYProgress, [0.1, 0.45], [xPosPercent, "50%"]);
    const yPos = useTransform(scrollYProgress, [0.1, 0.45], [yPosPercent, "110%"]);
    const rotateValue = useTransform(scrollYProgress, [0.1, 0.4], [0, index % 2 === 0 ? 10 : -10]);

    // Extremely subtle idle floating animation
    const floatY = {
        y: [0, -8, 0],
        transition: {
            duration: 4 + (index * 0.5),
            repeat: Infinity,
            ease: "easeInOut",
        }
    };

    return (
        <motion.div
            initial={{ 
                opacity: 0, 
                scale: 0.6, 
                left: xPosPercent, 
                top: `calc(${startY}% + 15px)`,
                rotate: 0 
            }}
            animate={{ 
                opacity: 1, 
                scale: 1, 
                top: yPosPercent,
                rotate: 0,
                transition: {
                    delay: 0.5 + (index * 0.1),
                    duration: 1.2,
                    type: "spring",
                    stiffness: 70,
                    damping: 20
                }
            }}
            style={{
                opacity: journeyOpacity,
                scale: journeyScale,
                left: xPos,
                top: yPos,
                rotate: rotateValue,
                position: "absolute",
            }}
            className="group pointer-events-auto"
        >
            <motion.div animate={floatY} className="relative cursor-help">
                <div className="w-14 h-14 md:w-20 md:h-20 p-3 rounded-2xl bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/10 dark:border-white/5 shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20 group-hover:border-blue-500/50">
                    <img 
                        src={cert.icon} 
                        alt={cert.name}
                        className="w-full h-full object-contain filter drop-shadow-md grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '/assets/badges/all_badges.png';
                        }}
                    />
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none">
                    <div className="bg-slate-900/95 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-lg whitespace-nowrap shadow-2xl border border-white/10">
                        <p className="font-bold tracking-tight">{cert.name}</p>
                        <p className="text-[8px] opacity-50 uppercase tracking-widest mt-0.5 font-medium">Verified Credential</p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
