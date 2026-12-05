"use client";

import { useGSAP } from "@gsap/react";
import { SkillsCarousel } from "./skills-carousel";
import { gsap } from "gsap";
import { useRef } from "react";

export const Skills = () => {
  const sectionTitleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionTitleRef.current,
      { x: -70, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: sectionTitleRef.current,
          start: "top 90%",
          end: "top 50%",
          scrub: 2.5,
        },
      },
    );
  });
  return (
    <div className="relative w-full">
      <h2
        ref={sectionTitleRef}
        className="w-full text-center text-[clamp(3rem,13vw,9rem)] leading-[0.85] font-league-spartan-black tracking-tight text-black"
      >
        Skills
      </h2>
      <SkillsCarousel />
    </div>
  );
};
