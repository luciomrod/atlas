import type { ElementType, ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  /** Wider variant for editorial/full-bleed-ish sections. */
  size?: "default" | "wide";
  className?: string;
}

const SIZES = {
  default: "max-w-[1280px]",
  wide: "max-w-[1480px]",
} as const;

export function Container({
  children,
  as,
  size = "default",
  className = "",
}: ContainerProps) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag className={`mx-auto w-full px-6 sm:px-8 lg:px-12 ${SIZES[size]} ${className}`}>
      {children}
    </Tag>
  );
}
