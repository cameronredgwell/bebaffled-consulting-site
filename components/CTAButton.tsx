"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/tracking";

const baseClasses =
  "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500";

const variants = {
  primary: "bg-sky-600 text-white shadow-sm hover:bg-sky-500",
  secondary: "bg-white text-slate-900 ring-1 ring-inset ring-slate-200 hover:bg-slate-50",
};

type Variant = keyof typeof variants;

interface CTAButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  eventName?: string;
  eventData?: Record<string, unknown>;
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  eventName = "cta_click",
  eventData = {},
  onClick,
  type = "button",
}: CTAButtonProps) {
  const classes = `${baseClasses} ${variants[variant] ?? variants.primary}${className ? ` ${className}` : ""}`;

  const handleClick: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement> = (
    event,
  ) => {
    trackEvent(eventName, {
      label: typeof children === "string" ? children : undefined,
      href,
      ...eventData,
    });

    if (onClick) {
      onClick(event);
    }
  };

  if (href) {
    return (
      <Link href={href} className={classes} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={handleClick}>
      {children}
    </button>
  );
}
