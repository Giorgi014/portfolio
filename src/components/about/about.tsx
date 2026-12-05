"use client";

import { useTranslations } from "next-intl";
import { skillsData } from "./data";
import { skillCategories } from "./skillCategories";
import Image from "next/image";
import ProfileIcon from "@/assets/img/giorgi014.png";
import Splash from "@/assets/img/tag.png";
import { TimelineSection } from "../timeline";

export const About = () => {
  const t = useTranslations("about");

  return (
    <main className="relative z-0 -mt-12.5 w-full bg-white pb-15 pt-27.5 [clip-path:inset(0)]">
      <Image
        src={Splash}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-svh w-[clamp(90%,calc(100%-(100vw-640px)/5),100%)] select-none object-cover object-center opacity-70 blur-[2px] mix-blend-multiply"
      />
      <section>
        <p>{"// PROFILE"}</p>
        <h2>{t("title")}</h2>
        <div />
      </section>

      <div>
        <Image src={ProfileIcon} width={250} height={250} alt={t("bio")} />
        <section>
          <p>{t("bio")}</p>
        </section>
      </div>

      <section>
        <h3>{t("arsenal.title")}</h3>
        <span>{t("subtitle")}</span>
      </section>
      <section>
        {skillCategories.map((category) => (
          <div key={category}>
            <div>
              <span>{t(`arsenal.skills.${category}.title`)}</span>
            </div>
            <div>
              {skillsData[category].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section>
        <div>
          <span>
            <span />
            <span />
          </span>
          <span>{t("status")}</span>
        </div>
      </section>
      <TimelineSection />
    </main>
  );
};
