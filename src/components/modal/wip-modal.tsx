"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CloseIcon } from "@/assets/img/icons";
import { Button } from "@/components/button";
import { gsap, useGSAP } from "@/lib/gsap";

const STORAGE_KEY = "portfolio_wip_modal_dismissed";

export const WipModal = () => {
  const t = useTranslations("wipModal");
  const [isOpen, setIsOpen] = useState(false);
  const isClosingRef = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 400);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    sessionStorage.setItem(STORAGE_KEY, "true");

    gsap
      .timeline({
        onComplete: () => {
          setIsOpen(false);
          isClosingRef.current = false;
        },
      })
      .to(dialogRef.current, {
        opacity: 0,
        scale: 0.94,
        y: 16,
        duration: 0.22,
        ease: "power2.in",
      })
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        },
        "<0.05",
      );
  }, []);

  useGSAP(
    () => {
      if (!isOpen) return;

      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" },
      );

      gsap.fromTo(
        dialogRef.current,
        { opacity: 0, scale: 0.92, y: 24 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          delay: 0.05,
          ease: "power3.out",
        },
      );
    },
    { scope: overlayRef, dependencies: [isOpen] },
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleClose}
      className="fixed inset-0 z-1000 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wip-modal-title"
        aria-describedby="wip-modal-description"
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[linear-gradient(145deg,#1c1c1c_0%,#0e0e0e_55%,#050505_100%)] p-6 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_28px_60px_-12px_rgba(0,0,0,0.9)] sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-white" />
            </span>
            <span className="font-league-spartan-semi-bold text-xs tracking-[0.2em] uppercase text-white/90">
              {t("badge")}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t("closeLabel")}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition-colors duration-200 hover:border-white/50 hover:bg-white/15 hover:text-white"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <h2
          id="wip-modal-title"
          className="mt-6 font-league-spartan-black text-3xl leading-none tracking-tight uppercase text-white drop-shadow-[0_0_24px_#ffffff40] sm:text-4xl"
        >
          {t("title")}
        </h2>

        <p
          id="wip-modal-description"
          className="mt-4 font-league-spartan-regular text-base leading-relaxed text-white/85 sm:text-lg"
        >
          {t("description")}
        </p>

        <div className="mt-7 flex justify-end border-t border-white/10 pt-6">
          <Button
            type="button"
            variant="default"
            onClick={handleClose}
            className="w-full sm:w-auto sm:min-w-48"
          >
            {t("action")}
          </Button>
        </div>
      </div>
    </div>
  );
};
