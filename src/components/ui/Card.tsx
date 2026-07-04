import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Adds the subtle HUD corner brackets. */
  hud?: boolean;
}

export function Card({ children, className = "", hud = false }: CardProps) {
  return (
    <div className={`panel p-5 sm:p-6 ${hud ? "hud-corners" : ""} ${className}`}>
      {children}
    </div>
  );
}
