import { useTranslations } from "next-intl";
import { Hero, ProfileImage } from "@/components/hero";
import { InfiniteCarousel } from "@/components/infinite-carousel";
import { AboutSection } from "./about-section";

const Home = () => {
  const t = useTranslations("main");

  return (
    <main>
      <Hero
        title={t("name")}
        subtitle={t("profession")}
        description={t("about")}
        actions={[
          { label: t("view_projects"), href: "/projects" },
          { label: t("contact"), href: "/contact" },
        ]}
        media={<ProfileImage />}
        bottom={<InfiniteCarousel />}
      />
      <AboutSection />
    </main>
  );
};

export default Home;
