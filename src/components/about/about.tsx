import { TimelineSection } from "../timeline";
import Splash from "@/assets/img/tag.png";
import Image from "next/image";
import { AboutHero } from "./hero/about-hero";
import { Skills } from "../skills";

export const About = () => {
  return (
    <main className="relative z-0 w-full bg-white pb-15 [clip-path:inset(0)]">
      <AboutHero />
      <div>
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
        <div className="mt-20">
          <Skills />
        </div>
        <TimelineSection variant="experience" />
        <TimelineSection variant="education" />
      </div>
    </main>
  );
};
