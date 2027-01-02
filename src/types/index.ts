import type { StaticImageData } from "next/image";
import type {
  ButtonHTMLAttributes,
  ComponentProps,
  InputHTMLAttributes,
  ReactNode,
  RefObject,
  TextareaHTMLAttributes,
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

// Loader Types
export type LoaderPhase = "visible" | "fading" | "hidden";

export type LoaderSlice = {
  id: number;
  wrapperClass: string;
  gradientClass?: string;
};

export type LoaderProps = {
  autoHide?: boolean;
  className?: string;
};

// Form Types
export type FormStatus = "sending" | "sent" | "error" | "validationError" | null;

export type ContactFieldLabelKey = "name" | "email" | "message";
export type ContactFieldPlaceholderKey = "namePh" | "emailPh" | "msgPh";

export type ContactFieldConfig =
  | {
      kind: "input";
      id: string;
      name: "name" | "email";
      type: "text" | "email";
      labelKey: ContactFieldLabelKey;
      placeholderKey: ContactFieldPlaceholderKey;
      autoComplete: string;
      maxLength: number;
    }
  | {
      kind: "textarea";
      id: string;
      name: "message";
      rows: number;
      labelKey: ContactFieldLabelKey;
      placeholderKey: ContactFieldPlaceholderKey;
      autoComplete: string;
      maxLength: number;
    };

export type FormActionsProps = {
  status: FormStatus;
  isSending: boolean;
  sendLabel: string;
  sendingLabel: string;
  statusMessage?: string;
};

// Input & Textarea Props
export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  wrapperClassName?: string;
};

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  wrapperClassName?: string;
};

// Badge Props
export type BadgeProps = ComponentProps<"span"> & {
  variant?: "status" | "modal" | "tag";
  pulse?: boolean;
  children: ReactNode;
};

// Footer Types
export type FooterShellProps = {
  children: ReactNode;
};

export type FooterCtaProps = {
  heading: string;
  subtitle: string;
  ctaLabel: string;
  ctaProjectsLabel: string;
};

export type FooterBrandProps = {
  bio: string;
  location: string;
};

export type FooterNavItem = {
  key: string;
  href: string;
  label: string;
};

export type FooterNavProps = {
  ariaLabel: string;
  label: string;
  items: FooterNavItem[];
};

export type FooterSocialsProps = {
  label: string;
};

export type FooterBottomProps = {
  rights: string;
  backToTopLabel: string;
};
