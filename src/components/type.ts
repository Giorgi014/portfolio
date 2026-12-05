import { StaticImageData } from "next/image";
import { ComponentProps, ReactNode } from "react";

// HEADER TYPE
export type headerType = {
  id: number;
  key: string;
  href: string;
};

// Button Props
export type buttonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "read_more" | "send" | "filter";
  children: React.ReactNode;
};

// Icon PROPS
export type IconProps = ComponentProps<"svg"> & {
  size?: number | string;
  color?: string;
};

// Card Props
export type CardProps = ComponentProps<"div"> & {
  children: React.ReactNode;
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

// Project Type
export type ProjectCategory =
  | "web"
  | "game"
  | "creative"
  | "e-commerce"
  | "utility";

export type CategoryKey = "all" | ProjectCategory;

// Project Type
export type ProjectType = {
  id: number;
  img: StaticImageData | string;
  project: string;
  key: string;
  category: ProjectCategory;
  technologies: string[];
  src: string;
};

// Category Type
export type CategoryType = {
  id: number;
  category: CategoryKey;
};

// Categories Props
export type CategoriesProps = {
  activeCategory: CategoryKey;
  onCategoryChange: (category: CategoryKey) => void;
};

// Experience
export type Experience = {
  company: string;
  description: string;
};
