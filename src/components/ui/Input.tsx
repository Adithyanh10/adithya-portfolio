import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const fieldStyles = "w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-white placeholder:text-neutral-400 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/30";

type InputProps = InputHTMLAttributes<HTMLInputElement> & { as?: "input"; error?: string };
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { as: "textarea"; error?: string };

export function Input({ as = "input", error, className, ...props }: InputProps | TextareaProps) {
  const describedBy = [props["aria-describedby"], error ? `${props.id ?? "field"}-error` : undefined].filter(Boolean).join(" ") || undefined;
  const errorClass = error ? "border-red-400 focus:border-red-400 focus:ring-red-400/30" : "";
  if (as === "textarea") {
    const textareaProps = props as TextareaProps;
    return <><textarea className={cn(fieldStyles, "min-h-36 resize-y", errorClass, className)} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...textareaProps} />{error && <span id={`${props.id ?? "field"}-error`} className="mt-1 block text-sm text-red-300">{error}</span>}</>;
  }
  const inputProps = props as InputProps;
  return <><input className={cn(fieldStyles, errorClass, className)} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...inputProps} />{error && <span id={`${props.id ?? "field"}-error`} className="mt-1 block text-sm text-red-300">{error}</span>}</>;
}
