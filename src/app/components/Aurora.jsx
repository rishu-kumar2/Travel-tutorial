"use client";
import { motion } from "motion/react";
import React from "react";
import { AuroraBackground } from "./ui/aurora-background";
import { IconSearch } from "@tabler/icons-react";

export default function Aurora() {
    return (
        <AuroraBackground>
            <motion.div
                initial={{ opacity: 0.0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 0.3,
                    duration: 0.8,
                    ease: "easeInOut",
                }}
                className="relative flex flex-col gap-6 items-center justify-center px-4">
                <div className="text-3xl md:text-7xl font-bold dark:text-white text-center max-w-5xl leading-tight">
                    Travel with confidence — choose journeys backed by trust, reviews, and real experiences
                </div>

                <div className="relative w-full max-w-2xl group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <IconSearch className="h-5 w-5 text-neutral-500 group-focus-within:text-white transition-colors duration-300" />
                    </div>
                    <input
                        type="text"
                        placeholder="Where do you want to go?"
                        className="w-full pl-12 pr-6 py-4 text-base bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/10 rounded-full text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-all duration-300 shadow-2xl"
                    />
                </div>
            </motion.div>
        </AuroraBackground>
    );
}
