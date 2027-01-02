import { Link } from "@/i18n/navigation";
import type { FooterBrandProps } from "@/types";

export const FooterBrand = ({ bio, location }: FooterBrandProps) => {
  return (
    <div data-footer-reveal className="flex flex-col items-start">
      <Link
        href="/"
        className="font-league-spartan-bold text-2xl tracking-tight text-white transition-opacity duration-200 hover:opacity-80"
      >
        Giorgi014
      </Link>

      <p className="mt-4 max-w-sm font-league-spartan-light text-base leading-relaxed text-dark-grey">
        {bio}
      </p>

      <p className="mt-5 font-league-spartan-semi-bold text-xs tracking-[0.22em] uppercase text-white/70">
        {location}
      </p>
    </div>
  );
};
