"use client";

import { MouseEvent, ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function BentoCard({ children, className = "", id }: BentoCardProps) {
  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - top}px`);
  }

  return (
    <div
      id={id}
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col overflow-hidden rounded-2xl lg:rounded-3xl border border-foreground/15 bg-foreground/[0.02] backdrop-blur-xs transition-colors duration-500 hover:bg-foreground/[0.04] p-8 lg:p-10 ${className}`}
      style={
        {
          "--mouse-x": "0px",
          "--mouse-y": "0px",
        } as React.CSSProperties
      }
    >
      {/* Light Mode Spotlight Hover Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 dark:opacity-0"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(205,242,43,0.14), transparent 80%)",
        }}
      />
      {/* Dark Mode Spotlight Hover Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 hidden dark:block"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(205,242,43,0.08), transparent 80%)",
        }}
      />
      <div className="relative z-10 flex flex-col h-full w-full">{children}</div>
    </div>
  );
}
