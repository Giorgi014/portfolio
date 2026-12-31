import Image from "next/image";
import { useTranslations } from "next-intl";
import Splash from "@/assets/img/tag.png";
import { Hero, ProfileImage } from "@/components/hero";
import { ScrollDown } from "@/components/scroll-down";
import { Skills } from "../skills";
import { TimelineSection } from "../timeline";

export const About = () => {
  const t = useTranslations("main");

  return (
    <main className="relative z-0 w-full bg-white pb-15 [clip-path:inset(0)]">
      <Hero
        title={t("name")}
        subtitle={t("profession")}
        description={t("about")}
        actions={[
          { label: t("view_projects"), href: "/projects" },
          { label: t("contact"), href: "/contact" },
        ]}
        media={<ProfileImage />}
        bottom={<ScrollDown />}
      />
      <div>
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
        <div className="mt-20">
          <Skills />
        </div>
        <TimelineSection variant="experience" />
        <TimelineSection variant="education" />
      </div>
    </main>
  );
};
