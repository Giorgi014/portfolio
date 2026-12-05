"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";
import { TimelineItem } from "./timeline-item";
import type { Experience } from "../type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const TimelineSection = () => {
  const t = useTranslations("about");
  const rootT = useTranslations();
  const locale = useLocale();
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const sectionTitleRef = useRef<HTMLHeadingElement>(null);
  const experience: Record<string, Experience> = t.raw("experience");

  useGSAP(
    () => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 1.2,
          },
        },
      );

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
    },
    { dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <section className="overflow-x-clip px-6 py-16 sm:px-8">
      <h2
        ref={sectionTitleRef}
        className="w-full pb-16 text-center text-[clamp(3rem,13vw,9rem)] leading-[0.85] font-league-spartan-black tracking-tight text-black"
      >
        {rootT("content")}
      </h2>
      <ol
        ref={listRef}
        className="relative mx-auto flex max-w-7xl flex-col gap-24"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-2.25 w-1 bg-grey md:left-1/2 md:-translate-x-1/2"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-2.25 w-1 md:left-1/2 md:-translate-x-1/2"
        >
          <span ref={lineRef} className="block size-full bg-dark-grey" />
        </span>

        {Object.entries(experience).map(([key, entry]) => (
          <TimelineItem key={key} {...entry} />
        ))}
      </ol>
    </section>
  );
};
