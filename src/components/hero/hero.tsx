import Image from "next/image";
import Splash from "@/assets/img/tag.png";
import type { HeroProps } from "@/types";
import { HeroContent } from "./hero-content";

export const Hero = ({
  title,
  subtitle,
  description,
  actions,
  media,
  bottom,
  className,
}: HeroProps) => {
  return (
    <article
      className={`relative isolate z-10 flex min-h-svh w-full flex-col items-center justify-center overflow-hidden rounded-b-[50px] bg-black bg-(image:--hero-background) px-5 py-12 text-center text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] ${className ?? ""}`}
    >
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

      <div
        className={`relative my-15 z-10 grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:gap-12 ${
          media ? "md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]" : ""
        }`}
      >
        <HeroContent
          title={title}
          subtitle={subtitle}
          description={description}
          actions={actions}
          centered={!media}
        />
        {media}
      </div>

      {bottom}
    </article>
  );
};
