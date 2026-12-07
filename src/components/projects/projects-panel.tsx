"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { ProjectType } from "@/types";
import { ButtonLink } from "../button";

type ProjectPanelProps = {
  item: ProjectType;
  index: number;
};

export const ProjectPanel = ({ item, index }: ProjectPanelProps) => {
  const t = useTranslations("projects");
  const panelRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current.children,
      { x: -80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top 75%",
          end: "top top",
          scrub: true,
        },
      },
    );
  });

  return (
    <section
      ref={panelRef}
      className="relative h-svh w-full bg-black [clip-path:inset(0)]"
    >
      <div className="pointer-events-none fixed inset-0">
        <Image
          src={item.img}
          alt={t(`items.${item.key}.title`)}
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      <div
        ref={contentRef}
        className="relative flex h-full w-full flex-col justify-center gap-6 bg-black/50 px-8 backdrop-blur-md md:w-[38%] md:min-w-96 lg:pr-[4vw] lg:pl-[12vw]"
      >
        <span className="text-7xl font-league-spartan-light md:text-8xl">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-4xl uppercase font-league-spartan-bold md:text-5xl">
          {t(`items.${item.key}.title`)}
        </h3>
        <p className="max-w-md text-lg leading-loose font-league-spartan-light">
          {t(`items.${item.key}.description`)}
        </p>
        {item.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/20 px-3 py-1 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        <div>
          <ButtonLink href={item.src} target="_blank" rel="noopener noreferrer">
            {t("view_project")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};
