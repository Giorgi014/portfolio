"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { useLocale } from "next-intl";
import { useRef } from "react";
import type { TimelineProps } from "@/types";
import { TimelineItem } from "./timeline-item";

export const Timeline = ({ title, items }: TimelineProps) => {
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const sectionTitleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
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

      const itemElements = gsap.utils.toArray<HTMLElement>(
        "[data-timeline-item]",
        listRef.current,
      );

      itemElements.forEach((item) => {
        const heading = item.querySelector<HTMLElement>(
          "[data-timeline-heading]",
        );
        const description = item.querySelector<HTMLElement>(
          "[data-timeline-description]",
        );
        const dot = item.querySelector<HTMLElement>("[data-timeline-dot]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            end: "top 60%",
            scrub: 1.2,
          },
        });

        if (heading) {
          tl.fromTo(
            heading,
            { opacity: 0, x: 70 },
            { opacity: 1, x: 0, duration: 1, ease: "sine.out" },
            0,
          );
        }

        if (description) {
          tl.fromTo(
            description,
            { opacity: 0, x: -70 },
            { opacity: 1, x: 0, duration: 1, ease: "sine.out" },
            0,
          );
        }

        if (dot) {
          tl.fromTo(
            dot,
            { scale: 0 },
            { scale: 1, duration: 0.47, ease: "sine.inOut" },
            0.4,
          );
        }
      });
    },
    {
      scope: sectionRef,
      dependencies: [locale, items.length],
      revertOnUpdate: true,
    },
  );

  return (
    <section ref={sectionRef} className="overflow-x-clip px-6 py-16 sm:px-8">
      <h2
        ref={sectionTitleRef}
        className="w-full pb-16 text-center text-[clamp(3rem,13vw,9rem)] leading-[0.85] font-league-spartan-black tracking-tight text-black"
      >
        {title}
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

        {items.map((entry, index) => (
          <TimelineItem key={entry.id ?? index} {...entry} />
        ))}
      </ol>
    </section>
  );
};
