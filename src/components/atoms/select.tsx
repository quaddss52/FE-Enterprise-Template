"use client";

import * as React from "react";
import * as RSelect from "@radix-ui/react-select";
import clsx from "clsx";
import { cva, type VariantProps } from "class-variance-authority";

type Option = {
  value: string;
  label: string;
  disabled?: boolean;
  leftSlot?: React.ReactNode; // icon/avatar per option
};

const triggerStyles = cva(
  [
    "inline-flex w-full items-center justify-between gap-2",
    "whitespace-nowrap rounded-md border outline-none",
    "bg-background text-foreground",
    "transition focus-visible:ring-2 focus-visible:ring-ring",
    "disabled:cursor-not-allowed disabled:opacity-60",
    "data-[placeholder]:text-muted-foreground",
  ].join(" "),
  {
    variants: {
      variant: {
        outline: "border-border hover:bg-muted/40",
        filled: "border-transparent bg-muted hover:bg-muted/80",
        ghost: "border-transparent hover:bg-muted",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-3.5 text-sm",
        lg: "h-12 px-4 text-base",
      },
      radius: {
        sm: "rounded-md",
        md: "rounded-lg",
        lg: "rounded-xl",
        full: "rounded-full",
        none: "rounded-none",
      },
      invalid: {
        true: "border-destructive focus-visible:ring-destructive",
        false: "",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      radius: "md",
      invalid: false,
      fullWidth: true,
    },
  }
);

const contentStyles =
  "z-50 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground w-full shadow-xl";

const itemStyles = [
  "relative flex cursor-default select-none items-center gap-2",
  "px-3 py-2 text-sm outline-none",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  "data-[highlighted]:bg-muted data-[highlighted]:text-foreground",
  "data-[state=checked]:font-medium",
].join(" ");

export interface SelectProps
  extends Omit<RSelect.SelectProps, "value" | "onValueChange">,
    VariantProps<typeof triggerStyles> {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;

  /** Controlled value (string) and change handler */
  value?: string;
  onValueChange?: (val: string) => void;

  /** Options helper (you can also render children manually if you prefer) */
  options?: Option[];

  /** Icons around the trigger text */
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  /** For form integration */
  name?: string;
  disabled?: boolean;
  className?: string;
}

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      id,
      label,
      helperText,
      error,
      placeholder = "Select…",
      options,
      value,
      onValueChange,
      leftIcon,
      rightIcon,
      variant,
      size,
      radius,
      fullWidth,
      name,
      disabled,
      className,
      children, // if you want to pass custom <RSelect.Item>s
      ...rootProps
    },
    _ref
  ) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const helpId = `${selectId}-help`;
    const errId = `${selectId}-error`;
    const isInvalid = Boolean(error);

    return (
      <div className={clsx(fullWidth !== false && "w-full")}>
        {label ? (
          <label
            htmlFor={selectId}
            className="mb-1 block text-sm font-medium text-mid-grey"
          >
            {label}
          </label>
        ) : null}

        <RSelect.Root
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          {...rootProps}
        >
          <RSelect.Trigger
            ref={_ref}
            id={selectId}
            aria-invalid={isInvalid || undefined}
            aria-describedby={clsx(
              helperText ? helpId : undefined,
              isInvalid ? errId : undefined
            )}
            name={name}
            className={clsx(
              triggerStyles({
                variant,
                size,
                radius,
                fullWidth,
                invalid: isInvalid,
              }),
              className
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              {leftIcon ? (
                <span aria-hidden className="text-[1.1em]">
                  {leftIcon}
                </span>
              ) : null}
              <RSelect.Value placeholder={placeholder} />
            </span>

            <span className="flex items-center gap-1">
              {rightIcon ? (
                <span aria-hidden className="text-[1.1em]">
                  {rightIcon}
                </span>
              ) : null}
              {/* Chevron */}
              <RSelect.Icon aria-hidden>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className="opacity-70"
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </RSelect.Icon>
            </span>
          </RSelect.Trigger>

          <RSelect.Portal>
            <RSelect.Content
              className={contentStyles}
              position="popper"
              sideOffset={6}
              align="start"
            >
              <RSelect.ScrollUpButton className="grid h-7 place-items-center text-muted-foreground">
                ▲
              </RSelect.ScrollUpButton>
              <RSelect.Viewport className="p-1">
                {options
                  ? options.map((opt) => (
                      <RSelect.Item
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                        className={itemStyles}
                      >
                        {/* left icon / avatar per option */}
                        {opt.leftSlot ? (
                          <span aria-hidden>{opt.leftSlot}</span>
                        ) : null}
                        <div className="flex min-w-0 flex-col">
                          <RSelect.ItemText>
                            <span className="truncate">{opt.label}</span>
                          </RSelect.ItemText>
                        </div>

                        <RSelect.ItemIndicator className="absolute right-2">
                          <svg width="16" height="16" viewBox="0 0 24 24">
                            <path
                              d="M20 6L9 17l-5-5"
                              stroke="currentColor"
                              strokeWidth="2"
                              fill="none"
                              strokeLinecap="round"
                            />
                          </svg>
                        </RSelect.ItemIndicator>
                      </RSelect.Item>
                    ))
                  : children}
              </RSelect.Viewport>
              <RSelect.ScrollDownButton className="grid h-7 place-items-center text-muted-foreground">
                ▼
              </RSelect.ScrollDownButton>
            </RSelect.Content>
          </RSelect.Portal>
        </RSelect.Root>
      </div>
    );
  }
);

Select.displayName = "Select";
