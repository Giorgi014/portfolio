"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { FooterNavProps } from "@/types";

export const FooterNav = ({ ariaLabel, label, items }: FooterNavProps) => {
  const pathname = usePathname();

  return (
    <nav
      data-footer-reveal
      aria-label={ariaLabel}
      className="flex flex-col items-start"
    >
      <h3 className="font-league-spartan-semi-bold text-xs tracking-[0.22em] uppercase text-dark-grey">
        {label}
      </h3>

      <ul className="mt-5 flex flex-col gap-3">
        {items.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(`${item.href}/`));

          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-block py-1 font-league-spartan-medium text-base tracking-[0.06em] transition-colors duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] after:pointer-events-none after:absolute after:-bottom-0.5 after:h-0.5 after:bg-(--white) after:transition-[width,left] after:duration-500 after:ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                  isActive
                    ? "text-white after:left-0 after:w-full"
                    : "text-dark-grey after:left-1/2 after:w-0 hover:text-white hover:after:left-0 hover:after:w-full focus-visible:text-white focus-visible:after:left-0 focus-visible:after:w-full"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
