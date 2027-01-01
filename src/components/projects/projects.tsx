"use client";

import Image from "next/image";
import Splash from "@/assets/img/tag.png";
import { useTranslations } from "next-intl";
import { useScrollReveal } from "@/hooks";
import { projectsInfo } from "./projects-info";
import { ProjectsLoop } from "./projects-loop";
import { ScrollDown } from "@/components/ui";

const Projects = () => {
  const t = useTranslations("projects");
  const sectionTitleRef = useScrollReveal<HTMLHeadingElement>();

  return (
    <main>
      <div className="relative isolate z-10 flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-black bg-(image:--hero-background) px-5 py-12 text-center text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 [clip-path:inset(0_round_0_0_50px_50px)]"
        >
          <Image
            src={Splash}
            alt=""
            className="fixed inset-0 h-svh w-[clamp(90%,calc(100%-(100vw-640px)/5),100%)] select-none object-cover object-center opacity-40 blur-[2px] mix-blend-screen"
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
    </main>
  );
};

export default Projects;
