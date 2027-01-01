"use client";

import Image from "next/image";
import Splash from "@/assets/img/tag.png";
import { Skills } from "../skills";
import { TimelineSection } from "../timeline";
import { ScrollDown } from "@/components/ui";
import { useScrollReveal } from "@/hooks";
import { useTranslations } from "next-intl";
import { projectsInfo } from "../projects";
import { ProjectsLoop } from "../projects/projects-loop";

export const AboutSection = () => {
  const t = useTranslations("projects");
  const sectionTitleRef = useScrollReveal<HTMLHeadingElement>();

  return (
    <article className="relative z-0 -mt-12.5 w-full bg-white pb-15 pt-27.5 [clip-path:inset(0)]">
      <Image
        src={Splash}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-svh w-[clamp(90%,calc(100%-(100vw-640px)/5),100%)] select-none object-cover object-center opacity-70 blur-[2px] mix-blend-multiply"
      />
      <div className="relative z-10">
        <Skills />
        <TimelineSection variant="experience" />
      </div>
      <section className="relative isolate z-10 mt-12 w-full overflow-hidden rounded-t-[50px] bg-black bg-(image:--hero-background) text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)]">
        <div className="relative isolate flex min-h-svh w-full flex-col items-center justify-center px-5 py-12 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 [clip-path:inset(0_round_0_0_50px_50px)]"
          >
            <Image
              src={Splash}
              alt=""
              className="fixed inset-0 h-svh w-[clamp(90%,calc(100%-(100vw-640px)/5),100%)] select-none object-cover object-center opacity-40 blur-[2px] mix-blend-multiply"
            />
          </div>
          <h2
            ref={sectionTitleRef}
            className="max-w-full text-[clamp(3rem,7vw,7rem)] mb-10 leading-[0.85] font-league-spartan-black tracking-tight text-white drop-shadow-[0_0_24px_#ffffff40]"
          >
            {t("title")}
          </h2>
          <ScrollDown />
        </div>
        <ProjectsLoop projects={projectsInfo} />
      </section>
    </article>
  );
};
