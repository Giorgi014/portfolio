"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { LoaderPhase, LoaderProps } from "@/types";
import {
  LOADER_BOX_CLASS,
  LOADER_LINE_CLASS,
  LOADER_SLICES,
  OVERLAY_BASE_CLASS,
  SCALE_WRAPPER_CLASS,
  SLICE_BASE_CLASS,
  SLICE_TEXT_BASE_CLASS,
} from "./loader-styles";

const MIN_DISPLAY_MS = 900;
const FADE_DURATION_MS = 300;
const MAX_WAIT_MS = 2500;

export const Loader = ({ autoHide = false, className }: LoaderProps) => {
  const t = useTranslations("loader");
  const [phase, setPhase] = useState<LoaderPhase>("visible");

  useEffect(() => {
    if (!autoHide) return;

    const mountedAt = performance.now();
    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;
    let fallbackTimer: number | undefined;
    let dismissed = false;

    const triggerDismiss = () => {
      if (dismissed) return;
      dismissed = true;

      const remaining = Math.max(
        0,
        MIN_DISPLAY_MS - (performance.now() - mountedAt),
      );

      fadeTimer = window.setTimeout(() => {
        setPhase("fading");
        hideTimer = window.setTimeout(() => {
          setPhase("hidden");
        }, FADE_DURATION_MS);
      }, remaining);
    };

    if (document.readyState === "complete") {
      triggerDismiss();
    } else {
      window.addEventListener("load", triggerDismiss, { once: true });
      fallbackTimer = window.setTimeout(triggerDismiss, MAX_WAIT_MS);
    }

    return () => {
      window.removeEventListener("load", triggerDismiss);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [autoHide]);

  if (phase === "hidden") return null;

  const phaseClass =
    phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={phase === "visible"}
      className={`${OVERLAY_BASE_CLASS} ${phaseClass} ${className ?? ""}`.trim()}
    >
      <span className="sr-only">{t("label")}</span>
      <div aria-hidden="true" className={SCALE_WRAPPER_CLASS}>
        <div className={LOADER_BOX_CLASS}>
          {LOADER_SLICES.map(({ id, wrapperClass, gradientClass }) => (
            <div key={id} className={`${SLICE_BASE_CLASS} ${wrapperClass}`}>
              <span
                className={`${SLICE_TEXT_BASE_CLASS} ${gradientClass ?? ""}`.trim()}
              >
                Loading
              </span>
            </div>
          ))}
          <div className={LOADER_LINE_CLASS} />
        </div>
      </div>
    </div>
  );
};
