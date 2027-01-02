import { UpRightIcon } from "@/assets/img/icons";
import { links } from "@/components/contact/data";
import type { FooterSocialsProps } from "@/types";

export const FooterSocials = ({ label }: FooterSocialsProps) => {
  return (
    <div
      data-footer-reveal
      className="flex flex-col sm:col-span-2 lg:col-span-1"
    >
      <h3 className="font-league-spartan-semi-bold text-xs tracking-[0.22em] uppercase text-dark-grey">
        {label}
      </h3>

      <ul className="mt-5 flex flex-col gap-3">
        {links.map((item) => {
          const isExternal = item.href.startsWith("http");

          return (
            <li key={item.id}>
              <a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.07]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black [&_svg]:size-4.5">
                    {item.icon}
                  </span>
                  <span className="truncate font-league-spartan-medium text-sm text-white/90 transition-colors duration-300 group-hover:text-white sm:text-base">
                    {item.label}
                  </span>
                </span>

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-dark-grey transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:text-white">
                  <UpRightIcon size={15} />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
