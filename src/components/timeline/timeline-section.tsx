"use client";

import { useTranslations } from "next-intl";
import type { TimelineEntry, TimelineSectionProps } from "../type";
import { Timeline } from "./timeline";

export const TimelineSection = ({
  variant = "experience",
}: TimelineSectionProps) => {
  const t = useTranslations(`timeline.${variant}`);
  const rawItems = t.raw("items") as Record<string, Omit<TimelineEntry, "id">>;

  const items: TimelineEntry[] = Object.entries(rawItems).map(
    ([id, entry]) => ({
      id,
      ...entry,
    }),
  );

  return <Timeline title={t("title")} items={items} />;
};
