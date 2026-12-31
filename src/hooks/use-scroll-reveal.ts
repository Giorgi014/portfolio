"use client";

import { type RefObject, useRef } from "react";
import { useLocale } from "next-intl";
import { gsap, useGSAP } from "@/lib/gsap";
import type { ScrollRevealOptions } from "@/types";

export const useScrollReveal = <T extends HTMLElement = HTMLElement>(
  options: ScrollRevealOptions = {},
): RefObject<T | null> => {
  const {
    x = -70,
    y = 0,
    stagger = 0,
    ease = "power3.inOut",
    start = "top 90%",
    end = "top 50%",
    scrub = 2.5,
    animateChildren = false,
    triggerRef,
  } = options;

  const targetRef = useRef<T>(null);
  const locale = useLocale();

  useGSAP(
    () => {
      const element = targetRef.current;
      if (!element) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const targets = animateChildren ? element.children : element;
      const trigger = triggerRef?.current ?? element;

      gsap.fromTo(
        targets,
        { x, y, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          ...(stagger ? { stagger } : {}),
          ease,
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub,
          },
        },
      );
    },
    {
      scope: triggerRef ?? targetRef,
      dependencies: [locale],
      revertOnUpdate: true,
    },
  );

  return targetRef;
};
