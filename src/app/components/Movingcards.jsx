"use client";

import React from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export default function Movingcards() {
    return (
        <div className="h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-gray-900 dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
            <h1 className="text-4xl font-bold mb-8">Start Your Journey</h1>
            <InfiniteMovingCards items={testimonials} direction="left" speed="slow" />
        </div>
    );
}

const testimonials = [
    {
       
        title: "Flight",
        image: "/air.jpg",
         button: "Book Now",
    },
    {

        title: "Train",
        image: "/train.jpg",
         button: "Book Now",
    },
    {

        title: "Bus",
        image: "/bus.jpg",
        button: "Book Now",
    },
    {
        title: "Car",
        image: "/car.jpg",
        button: "Book Now",
    },
   
];
