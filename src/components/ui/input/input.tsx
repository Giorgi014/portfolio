import { forwardRef, useId } from "react";
import type { InputProps, TextareaProps } from "@/types";

const baseFieldClassName =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 font-league-spartan-regular text-base text-white placeholder:text-dim-grey outline-none transition-colors duration-200 focus:border-white/60 focus:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60";

const labelClassName =
  "block font-league-spartan-semi-bold text-xs tracking-[0.22em] uppercase text-dark-grey";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, className, wrapperClassName, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? (label ? generatedId : undefined);

    const inputElement = (
      <input
        ref={ref}
        id={inputId}
        className={`${label ? "mt-2.5 " : ""}${baseFieldClassName} ${className ?? ""}`.trim()}
        {...props}
      />
    );

    if (!label) return inputElement;

    return (
      <div className={wrapperClassName}>
        <label htmlFor={inputId} className={labelClassName}>
          {label}
        </label>
        {inputElement}
      </div>
    );
  },
);

Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, id, className, wrapperClassName, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id ?? (label ? generatedId : undefined);

    const textareaElement = (
      <textarea
        ref={ref}
        id={textareaId}
        className={`${label ? "mt-2.5 " : ""}${baseFieldClassName} min-h-36 resize-y ${className ?? ""}`.trim()}
        {...props}
      />
    );

    if (!label) return textareaElement;

    return (
      <div className={wrapperClassName}>
        <label htmlFor={textareaId} className={labelClassName}>
          {label}
        </label>
        {textareaElement}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
