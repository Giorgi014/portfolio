import type { TimelineEntry } from "@/types";

export const TimelineItem = ({
  title,
  subtitle,
  period,
  description,
}: TimelineEntry) => {
  return (
    <li
      data-timeline-item
      className="relative grid grid-cols-1 gap-4 pl-12 md:grid-cols-2 md:gap-32 md:pl-0"
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 size-5.5 md:left-1/2 md:top-2 md:size-9.5 md:-translate-x-1/2"
      >
        <span
          data-timeline-dot
          className="flex size-full items-center justify-center rounded-full bg-black/30"
        >
          <span className="size-1/2 rounded-full bg-white" />
        </span>
      </span>

      <div data-timeline-heading className="md:text-right">
        <h3 className="font-league-spartan-bold text-2xl uppercase text-black lg:text-4xl">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1 font-league-spartan-medium text-lg text-header-text lg:text-2xl">
            {subtitle}
          </p>
        )}
        {period && (
          <p className="mt-2 font-league-spartan-semi-bold text-xl text-dim-grey lg:text-2xl">
            {period}
          </p>
        )}
      </div>

      <p
        data-timeline-description
        className="font-league-spartan-regular text-base leading-relaxed text-header-text md:pt-2 lg:text-xl"
      >
        {description}
      </p>
    </li>
  );
};
