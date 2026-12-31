"use client";

import { useRef } from "react";
import { Down } from "@/assets/img/icons";
import { gsap, useGSAP } from "@/lib/gsap";

type ScrollDownProps = {
  className?: string;
};

export const ScrollDown = ({ className }: ScrollDownProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const icons = containerRef.current?.children;
      if (!icons) return;

      gsap
        .timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(
          icons,
          { y: -40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            stagger: { each: 0.25, from: "end" },
          },
        )
        .to(
          icons,
          {
            opacity: 0,
            duration: 0.4,
            ease: "power1.in",
            stagger: { each: 0.2, from: "end" },
          },
          "+=0.4",
        );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`flex flex-col items-center ${className ?? ""}`}
    >
      <Down className="size-20" />
      <Down className="-mt-10 size-20" />
    </div>
  );
};
