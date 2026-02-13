"use client";
import React from "react";
import { Boxes } from "./ui/background-boxes";
import { DirectionAwareHover } from "./ui/direction-aware-hover";
import { cn } from "../utils/cn";

export function BackgroundBoxesDemo() {
    return (
        <div
            className="h-auto min-h-[40rem] relative w-full overflow-hidden bg-slate-900 flex flex-col items-center justify-center rounded-lg py-20">
            <div
                className="absolute inset-0 w-full h-full bg-gray-700 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
            <Boxes />
            <div className="max-w-7xl mx-auto p-4 flex flex-col lg:flex-row items-center justify-between gap-12 relative z-30">
                {/* ✅ Left side - Image with Hover Effect */}
                <div className="flex-1 flex justify-center lg:justify-start">
                    <DirectionAwareHover
                        imageUrl="/train.jpg"
                        className="w-full max-w-xl lg:w-[500px] h-[400px] lg:h-[500px] rounded-2xl shadow-2xl"
                    >
                        <p className="font-bold text-2xl text-white">Premium Travel</p>
                        <p className="font-normal text-base text-neutral-300">Book your next flight today</p>
                    </DirectionAwareHover>
                </div>

                {/* ✅ Right side - Text Content */}
                <div className="flex-1 lg:text-left">
                    <h1 className="mb-2 text-2xl md:text-4xl font-bold text-white"> Our Story — TravelFlow (Since 2002)</h1>

                    <p className="text-neutral-400 max-w-xl my-6 text-sm md:text-base leading-relaxed">
                        Founded in 2002, TravelFlow began as a small family-run travel agency rooted in passion, exploration, and a deep love for connecting people with the world. What started as a modest office helping locals plan their dreams soon grew into a premier travel destination—known for curated experiences that inspire and bring adventurers together.<br /><br />

                        At TravelFlow, every journey tells a story—from high-altitude mountain treks and cross-country train rides to vibrant city escapes. We meticulously source every destination, ensuring that every trip is filled with the same care, excitement, and honesty that built our foundation. <br /><br />

                        TravelFlow is more than a booking platform—it&apos;s a community of explorers. Here, travelers are treated like family, journeys become lifelong memories, and every trip feels like a new beginning.<br /><br />

                        For over 22 years, we have been honored to guide your adventures. Our promise remains the same: every ticket is a passport to a new perspective, and every traveler is a part of our story.
                    </p>
                </div>
            </div>
        </div>
    );
}
