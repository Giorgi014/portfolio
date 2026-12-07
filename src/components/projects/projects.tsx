"use client";

import Image from "next/image";
import Splash from "@/assets/img/tag.png";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { projectsInfo } from "./projects-info";
import { gsap, useGSAP } from "@/lib/gsap";
import { ProjectsLoop } from "./projects-loop";
import { Down } from "@/assets/img/icons";

const Projects = () => {
  const t = useTranslations("projects");
  const sectionTitleRef = useRef<HTMLHeadingElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const icons = iconsRef.current?.children;
    if (!icons) return;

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
  });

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
        <div
          ref={iconsRef}
          aria-hidden="true"
          className="flex flex-col items-center"
        >
          <Down className="size-20" />
          <Down className="-mt-10 size-20" />
        </div>
      </div>
      <ProjectsLoop projects={projectsInfo} />
    </main>
  );
};

export default Projects;
