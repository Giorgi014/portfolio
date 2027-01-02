"use client";

import { ButtonLink } from "@/components/ui";
import { usePathname } from "@/i18n/navigation";
import type { FooterCtaProps } from "@/types";

export const FooterCta = ({
  heading,
  subtitle,
  ctaLabel,
  ctaProjectsLabel,
}: FooterCtaProps) => {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const ctaHref = isContactPage ? "/projects" : "/contact";
  const actionLabel = isContactPage ? ctaProjectsLabel : ctaLabel;

  return (
    <div
      data-footer-reveal
      className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
    >
      <div className="max-w-2xl">
        <h2 className="mt-6 font-league-spartan-black text-[clamp(1.75rem,4.8vw,4.25rem)] leading-[0.9] tracking-tight uppercase text-white drop-shadow-[0_0_24px_#ffffff40]">
          {heading}
        </h2>

        <p className="mt-4 max-w-xl font-league-spartan-light text-base leading-relaxed text-dark-grey sm:text-lg">
          {subtitle}
        </p>
      </div>

      <ButtonLink
        href={ctaHref}
        variant="default"
        className="w-full shrink-0 sm:w-auto sm:min-w-52"
      >
        {actionLabel}
      </ButtonLink>
    </div>
  );
};
