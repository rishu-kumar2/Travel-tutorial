"use client";

import { cn } from "../../utils/cn";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className
}) => {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty("--animation-direction", "forwards");
      } else {
        containerRef.current.style.setProperty("--animation-direction", "reverse");
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}>
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}>
        {items.map((item, idx) => (
          <li
            className="relative w-[350px] max-w-full shrink-0 rounded-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden md:w-[450px]"
            key={item.title || idx}>
            {item.image && (
              <div className="absolute inset-0 z-0">
                <Image
                  src={item.image}
                  alt={item.title || "background"}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 dark:bg-black/40 z-10" />
              </div>
            )}
            <blockquote className="relative z-20 px-8 py-6 h-full flex flex-col justify-between min-h-[250px]">
              <div
                aria-hidden="true"
                className="user-select-none pointer-events-none absolute -top-0.5 -left-0.5 -z-1 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)]"></div>

              <div className="flex flex-col h-full justify-between mt-auto">
                <div className="mb-4">
                  {item.quote && (
                    <span
                      className="relative z-20 text-sm leading-[1.6] font-normal text-white mb-2 block">
                      {item.quote}
                    </span>
                  )}
                  <div className="relative z-20 flex flex-row items-center">
                    <span className="flex flex-col gap-1">
                      {item.name && (
                        <span
                          className="text-sm leading-[1.6] font-semibold text-white">
                          {item.name}
                        </span>
                      )}
                      {item.title && (
                        <span
                          className="text-lg leading-[1.6] font-bold text-white">
                          {item.title}
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                <button className="relative z-20 mt-4 px-6 py-2 rounded-xl bg-white text-black text-sm font-bold hover:bg-neutral-200 hover:scale-105 transition duration-200 w-fit cursor-pointer shadow-[0_4px_14px_0_rgba(255,255,255,0.39)]">
                  {item.button || "Book Ticket"}
                </button>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
