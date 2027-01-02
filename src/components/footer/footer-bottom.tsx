"use client";

import { DownRowIcon } from "@/assets/img/icons";
import type { FooterBottomProps } from "@/types";

const CURRENT_YEAR = new Date().getFullYear();

export const FooterBottom = ({
  rights,
  backToTopLabel,
}: FooterBottomProps) => {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      data-footer-reveal
      className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center"
    >
      <p className="font-league-spartan-regular text-sm tracking-[0.04em] text-dark-grey">
        © {CURRENT_YEAR} Giorgi014{" "}
        <span className="mx-1.5 text-white/30">{"//"}</span> {rights}
      </p>

      <button
        type="button"
        onClick={handleBackToTop}
        aria-label={backToTopLabel}
        className="group inline-flex cursor-pointer items-center gap-3 font-league-spartan-semi-bold text-xs tracking-[0.2em] uppercase text-dark-grey transition-colors duration-300 hover:text-white"
      >
        <span>{backToTopLabel}</span>
        <span className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white group-hover:bg-white group-hover:text-black">
          <DownRowIcon size={16} className="rotate-180" />
        </span>
      </button>
    </div>
  );
};
