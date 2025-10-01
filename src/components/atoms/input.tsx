"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";

const inputVariants = cva(
  [
    // layout
    "block w-full appearance-none transition",
    // text
    "text-gray-900 placeholder:text-gray-400",
    // bg
    "bg-white",
    // borders/rings
    "outline-none",
    // disabled
    "disabled:opacity-60 disabled:cursor-not-allowed",
  ].join(" "),
  {
    variants: {
      variant: {
        outline:
          "ring-1 ring-gray-300 focus:ring-2 focus:ring-primary1 focus:ring-offset-0",
        solid:
          "bg-gray-50 ring-1 ring-gray-200 focus:ring-2 focus:ring-primary1",
        filled:
          "bg-gray-100 ring-1 ring-gray-200 focus:ring-2 focus:ring-primary1",
        ghost:
          "bg-transparent ring-1 ring-transparent focus:ring-2 focus:ring-primary1",
        underline:
          "bg-transparent rounded-none border-b border-gray-300 focus:border-primary1",
      },
      size: {
        sm: "h-9 text-sm px-3",
        md: "h-10 text-base px-3.5",
        lg: "h-12 text-base px-4",
      },
      radius: {
        sm: "rounded-md",
        md: "rounded-lg",
        lg: "rounded-xl",
        full: "rounded-full",
        none: "rounded-none",
      },
      tone: {
        neutral: "",
        success: "focus:ring-green-500",
        danger: "focus:ring-red-500",
        warning: "focus:ring-amber-500",
      },
      invalid: {
        true: "",
        false: "",
      },
      withPrefix: { true: "pl-10", false: "" },
      withSuffix: { true: "pr-10", false: "" },
    },
    compoundVariants: [
      // error styling overrides for bordered styles
      {
        invalid: true,
        variant: ["outline", "solid", "filled", "ghost"],
        class: "ring-1 ring-red-500 focus:ring-red-500",
      },
      // error styling for underline
      {
        invalid: true,
        variant: "underline",
        class: "border-red-500 focus:border-red-500",
      },
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
      radius: "md",
      tone: "neutral",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string;
  helperText?: string;
  error?: string;
  leftSlot?: React.ReactNode; // icon or custom node
  rightSlot?: React.ReactNode; // icon or custom node
  prefix?: string; // small text inside start
  suffix?: string; // small text inside end
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      className,
      leftSlot,
      rightSlot,
      prefix,
      suffix,
      variant,
      size,
      radius,
      tone,
      fullWidth = true,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const helpId = `${inputId}-help`;
    const errId = `${inputId}-error`;
    const isInvalid = Boolean(error);

    return (
      <div className={clsx(fullWidth && "w-full")}>
        {label ? (
          <label
            htmlFor={inputId}
            className="mb-1 block text-sm font-medium text-gray-800"
          >
            {label}
            {props.required ? <span className="text-red-600"> *</span> : null}
          </label>
        ) : null}

        <div className="relative">
          {/* Left slot */}
          {leftSlot ? (
            <span className="pointer-events-none absolute inset-y-0 left-0 grid w-9 place-items-center text-gray-400">
              {leftSlot}
            </span>
          ) : null}

          {/* Prefix */}
          {prefix ? (
            <span className="pointer-events-none absolute inset-y-0 left-2 flex items-center text-gray-500 text-sm">
              {prefix}
            </span>
          ) : null}

          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            aria-invalid={isInvalid || undefined}
            aria-describedby={clsx(
              helperText ? helpId : undefined,
              isInvalid ? errId : undefined
            )}
            className={clsx(
              inputVariants({
                variant,
                size,
                radius,
                tone,
                invalid: isInvalid,
                withPrefix: Boolean(leftSlot || prefix),
                withSuffix: Boolean(rightSlot || suffix),
              }),
              // Adjust padding for explicit text prefix/suffix
              prefix && "pl-9",
              suffix && "pr-9",
              // For underline variant we do not want extra rounding
              variant === "underline" ? "rounded-none px-0" : "",
              className
            )}
            {...props}
          />

          {/* Right slot */}
          {rightSlot ? (
            <span className="absolute inset-y-0 right-0 grid w-9 place-items-center text-gray-400">
              {rightSlot}
            </span>
          ) : null}

          {/* Suffix */}
          {suffix ? (
            <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm">
              {suffix}
            </span>
          ) : null}
        </div>

        {helperText && !isInvalid ? (
          <p id={helpId} className="mt-1 text-xs text-gray-500">
            {helperText}
          </p>
        ) : null}

        {isInvalid ? (
          <p id={errId} className="mt-1 text-xs text-red-600">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
