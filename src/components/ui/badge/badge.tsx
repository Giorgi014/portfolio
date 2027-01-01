import type { BadgeProps } from "@/types";

type BadgeVariant = NonNullable<BadgeProps["variant"]>;

const containerVariants: Record<BadgeVariant, string> = {
  status:
    "inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 backdrop-blur-sm",
  modal:
    "inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm",
  tag: "inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-sm",
};

const textVariants: Partial<Record<BadgeVariant, string>> = {
  status:
    "font-league-spartan-semi-bold text-xs tracking-[0.18em] uppercase text-dark-grey",
  modal:
    "font-league-spartan-semi-bold text-xs tracking-[0.2em] uppercase text-white/90",
};

export const Badge = ({
  variant = "tag",
  pulse,
  children,
  className,
  ...props
}: BadgeProps) => {
  const showPulse = pulse ?? (variant === "status" || variant === "modal");
  const textClassName = textVariants[variant];

  return (
    <span
      data-variant={variant}
      className={`${containerVariants[variant]} ${className ?? ""}`.trim()}
      {...props}
    >
      {showPulse && (
        <span aria-hidden="true" className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-white" />
        </span>
      )}
      {textClassName ? (
        <span className={textClassName}>{children}</span>
      ) : (
        children
      )}
    </span>
  );
};
