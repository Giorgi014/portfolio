"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import Splash from "@/assets/img/tag.png";
import { UpRightIcon } from "@/assets/img/icons";
import { Card } from "@/components/card";
import { Form } from "@/components/form";
import { gsap, useGSAP } from "@/lib/gsap";
import { links } from "./data";

const Contact = () => {
  const t = useTranslations("contact");
  const aboutT = useTranslations("about");
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.fromTo(
        "[data-contact-reveal]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        },
      );

      gsap.fromTo(
        "[data-contact-form]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.15,
          ease: "power3.out",
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <main
      ref={containerRef}
      className="relative isolate flex min-h-svh w-full items-center overflow-hidden bg-black bg-(image:--hero-background) px-5 pt-32 pb-20 text-white sm:px-8 md:pt-36 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src={Splash}
          alt=""
          className="fixed inset-0 h-svh w-[clamp(90%,calc(100%-(100vw-640px)/5),100%)] select-none object-cover object-center opacity-40 blur-[2px] mix-blend-screen"
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="flex flex-col">
          <div data-contact-reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-white" />
              </span>
              <span className="font-league-spartan-semi-bold text-xs tracking-[0.18em] uppercase text-dark-grey">
                {aboutT("status")}
              </span>
            </div>
          </div>

          <h1
            data-contact-reveal
            className="mt-6 font-league-spartan-black text-[clamp(3rem,6.5vw,6rem)] leading-[0.88] tracking-tight uppercase text-white drop-shadow-[0_0_24px_#ffffff40]"
          >
            {t("title")}
          </h1>

          <p
            data-contact-reveal
            className="mt-4 max-w-md font-league-spartan-light text-lg leading-relaxed text-dark-grey sm:text-xl"
          >
            {t("subtitle")}
          </p>

          <section
            aria-label={t("title")}
            className="mt-8 flex flex-col gap-4 sm:mt-10"
          >
            {links.map((item) => {
              const isExternal = item.href.startsWith("http");

              return (
                <div key={item.id} data-contact-reveal>
                  <Card variant="link">
                    <Link
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center justify-between gap-4 p-4 sm:p-5"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <h2 className="font-league-spartan-semi-bold text-xs tracking-[0.22em] uppercase text-dark-grey">
                            {item.header}
                          </h2>
                          <p className="mt-0.5 truncate font-league-spartan-medium text-base text-white sm:text-lg">
                            {item.label}
                          </p>
                        </div>
                      </div>

                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-dark-grey transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:text-white">
                        <UpRightIcon size={18} />
                      </span>
                    </Link>
                  </Card>
                </div>
              );
            })}
          </section>
        </div>

        <div data-contact-form className="w-full">
          <Form />
        </div>
      </div>
    </main>
  );
};

export default Contact;
