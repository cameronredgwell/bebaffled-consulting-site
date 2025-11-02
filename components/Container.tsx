import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({ children, className = "" }: ContainerProps) {
  const base = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
  const classes = className ? `${base} ${className}` : base;

  return <div className={classes}>{children}</div>;
}
