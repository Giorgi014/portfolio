"use client";

import { useTranslations } from "next-intl";
import { SkillsCarousel } from "./skills-carousel";
import { useScrollReveal } from "@/hooks";

export const Skills = () => {
  const t = useTranslations("about.arsenal");
  const sectionTitleRef = useScrollReveal<HTMLHeadingElement>();

  return (
    <div className="relative w-full">
      <h2
        ref={sectionTitleRef}
        className="w-full text-center text-[clamp(3rem,13vw,9rem)] leading-[0.85] font-league-spartan-black tracking-tight text-black"
      >
        {t("title")}
      </h2>
      <SkillsCarousel />
    </div>
  );
};
