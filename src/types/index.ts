import type { StaticImageData } from "next/image";
import type {
  ButtonHTMLAttributes,
  ComponentProps,
  ReactNode,
  RefObject,
} from "react";

// Header Type
export type HeaderType = {
  id: number;
  key: string;
  href: string;
};

// Button Props
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "read_more" | "send" | "filter";
  children: ReactNode;
};

// Icon Props
export type IconProps = ComponentProps<"svg"> & {
  size?: number | string;
  color?: string;
};

// Card Props
export type CardProps = ComponentProps<"div"> & {
  children: ReactNode;
  variant?: "form" | "link" | "project";
  onClick?: () => void;
};

// Contact Link
export type ContactLink = {
  id: number;
  header: string;
  href: string;
  label: string;
  icon: ReactNode;
};

// Burger Menu Props
export type BurgerMenuProps = {
  isOpen: boolean;
  onToggle: () => void;
};

// Project Types
export type ProjectCategory =
  | "web"
  | "game"
  | "creative"
  | "e-commerce"
  | "utility";

export type CategoryKey = "all" | ProjectCategory;

export type ProjectType = {
  id: number;
  img: StaticImageData | string;
  project: string;
  key: string;
  category: ProjectCategory;
  technologies: string[];
  src: string;
};

export type CategoryType = {
  id: number;
  category: CategoryKey;
};

export type CategoriesProps = {
  activeCategory: CategoryKey;
  onCategoryChange: (category: CategoryKey) => void;
};

// Timeline Types
export type TimelineVariant = "experience" | "education";

export type TimelineEntry = {
  id?: string;
  title: string;
  subtitle?: string;
  period?: string;
  description: string;
};

export type TimelineProps = {
  title: string;
  items: TimelineEntry[];
};

export type TimelineSectionProps = {
  variant?: TimelineVariant;
};

// Hero Types
export type HeroAction = {
  label: string;
  href: string;
  variant?: ButtonProps["variant"];
};

export type HeroContentProps = {
  title: string;
  subtitle?: string;
  description?: string;
  actions?: HeroAction[];
  centered?: boolean;
};

export type HeroProps = Omit<HeroContentProps, "centered"> & {
  media?: ReactNode;
  bottom?: ReactNode;
  className?: string;
};

export type ProfileImageProps = {
  src?: StaticImageData | string;
  alt?: string;
  className?: string;
};

// GSAP Hook Options
export type ScrollRevealOptions = {
  x?: number;
  y?: number;
  stagger?: number;
  ease?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  animateChildren?: boolean;
  triggerRef?: RefObject<HTMLElement | null>;
};
