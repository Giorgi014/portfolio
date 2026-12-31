import type { CardProps } from "@/types";

type CardVariant = NonNullable<CardProps["variant"]>;

const variantClassNames: Record<CardVariant, string> = {
  form: "rounded-3xl border border-white/15 bg-black/55 p-6 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_25px_50px_-12px_rgba(0,0,0,0.75)] sm:p-8 lg:p-10",
  link: "group rounded-2xl border border-white/15 bg-black/45 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.08]",
  project: "rounded-2xl border border-white/15 bg-black/50 backdrop-blur-md",
};

export const Card = ({
  children,
  variant,
  className,
  onClick,
  ...props
}: CardProps) => {
  const variantStyles = variant ? variantClassNames[variant] : "";

  return (
    <div
      data-variant={variant}
      onClick={onClick}
      className={`${variantStyles} ${className ?? ""}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};
