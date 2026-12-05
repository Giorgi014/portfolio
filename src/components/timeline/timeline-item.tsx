"use client";

import { useGSAP } from "@gsap/react";
import { useLocale } from "next-intl";
import { useRef } from "react";
import type { Experience } from "../type";
import { gsap } from "gsap";

export const TimelineItem = ({ company, description }: Experience) => {
  const locale = useLocale();
  const itemRef = useRef<HTMLLIElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const [title, period] = company.split(" | ");

  useGSAP(
    () => {
      const reveal = (target: HTMLElement | null, x: number) => {
        gsap.fromTo(
          target,
          { opacity: 0, x },
          {
            opacity: 1,
            x: 0,
            ease: "sine.out",
            scrollTrigger: {
              trigger: itemRef.current,
              start: "top 90%",
              end: "top 60%",
              scrub: 1.2,
            },
          },
        );
      };

      reveal(companyRef.current, 70);
      reveal(descriptionRef.current, -70);

      gsap.fromTo(
        dotRef.current,
        { scale: 0 },
        {
          scale: 1,
          ease: "sine.inOut",
          scrollTrigger: {
            trigger: itemRef.current,
            start: "top 78%",
            end: "top 64%",
            scrub: 1.2,
          },
        },
      );
    },
    { scope: itemRef, dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <li
      ref={itemRef}
      className="relative grid grid-cols-1 gap-4 pl-12 md:grid-cols-2 md:gap-32 md:pl-0"
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 size-5.5 md:left-1/2 md:top-2 md:size-9.5 md:-translate-x-1/2"
      >
        <span
          ref={dotRef}
          className="flex size-full items-center justify-center rounded-full bg-black/30"
        >
          <span className="size-1/2 rounded-full bg-white" />
        </span>
      </span>

      <div ref={companyRef} className="md:text-right">
        <h3 className="font-league-spartan-bold text-2xl uppercase text-black lg:text-4xl">
          {title}
        </h3>
        {period && (
          <p className="mt-2 font-league-spartan-semi-bold text-xl text-dim-grey lg:text-2xl">
            {period}
          </p>
        )}
      </div>

      <p
        ref={descriptionRef}
        className="font-league-spartan-regular text-base leading-relaxed text-header-text md:pt-2 lg:text-xl"
      >
        {description}
      </p>
    </li>
  );
};
