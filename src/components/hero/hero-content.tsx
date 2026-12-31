import { ButtonLink } from "@/components/button";
import type { HeroContentProps } from "@/types";

export const HeroContent = ({
  title,
  subtitle,
  description,
  actions,
  centered = false,
}: HeroContentProps) => {
  return (
    <div
      className={`flex w-full min-w-0 flex-col items-center text-center ${
        centered ? "" : "lg:items-start lg:text-left"
      }`}
    >
      <h1 className="max-w-full text-[clamp(3rem,7vw,7rem)] leading-[0.85] font-league-spartan-black tracking-tight text-white drop-shadow-[0_0_24px_#ffffff40]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2.5 lg:mt-5 text-[clamp(1.1rem,3vw,2.25rem)] font-league-spartan-light tracking-[0.3em] uppercase">
          {subtitle}
        </p>
      )}
      {description && (
        <p className="mt-4 lg:mt-8 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          {description}
        </p>
      )}
      {actions && actions.length > 0 && (
        <div
          className={`mt-4 lg:mt-8 flex flex-wrap items-center justify-center gap-6 ${
            centered ? "" : "lg:justify-start"
          }`}
        >
          {actions.map((action) => (
            <ButtonLink
              key={action.href}
              href={action.href}
              variant={action.variant ?? "default"}
              className="min-w-40"
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      )}
    </div>
  );
};
