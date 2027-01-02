import { useTranslations } from "next-intl";
import { navigation } from "@/components/header/navigation";
import { FooterBottom } from "./footer-bottom";
import { FooterBrand } from "./footer-brand";
import { FooterCta } from "./footer-cta";
import { FooterNav } from "./footer-nav";
import { FooterShell } from "./footer-shell";
import { FooterSocials } from "./footer-socials";

export const Footer = () => {
  const t = useTranslations("footer");
  const navT = useTranslations("nav");

  const navItems = navigation.map((item) => ({
    key: item.key,
    href: item.href,
    label: navT(item.key),
  }));

  return (
    <FooterShell>
      <FooterCta
        heading={t("heading")}
        subtitle={t("subtitle")}
        ctaLabel={t("cta")}
        ctaProjectsLabel={t("ctaProjects")}
      />

      <div
        aria-hidden="true"
        className="my-12 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-12">
        <FooterBrand bio={t("bio")} location={t("location")} />
        <FooterNav
          ariaLabel={t("navAriaLabel")}
          label={t("navLabel")}
          items={navItems}
        />
        <FooterSocials label={t("socialsLabel")} />
      </div>

      <FooterBottom rights={t("rights")} backToTopLabel={t("backToTop")} />
    </FooterShell>
  );
};
