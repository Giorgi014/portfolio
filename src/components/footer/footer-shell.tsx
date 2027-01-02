"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { FooterShellProps } from "@/types";

export const FooterShell = ({ children }: FooterShellProps) => {
  const locale = useLocale();
  const pathname = usePathname();
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.fromTo(
        "[data-footer-reveal]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        },
      );
    },
    { scope: footerRef, dependencies: [locale], revertOnUpdate: true },
  );

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return (
    <footer
      ref={footerRef}
      className="relative isolate z-20 -mt-12.5 w-full overflow-hidden rounded-t-[50px] border-t border-white/15 bg-[linear-gradient(180deg,#151515_0%,#090909_45%,#000000_100%)] px-5 pt-16 pb-10 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_-25px_50px_-12px_rgba(0,0,0,0.85)] sm:px-8 md:pt-20 md:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-160 max-w-full -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
      />
      <div className="mx-auto flex w-full max-w-7xl flex-col">{children}</div>
    </footer>
  );
};
