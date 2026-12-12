"use client";

import { useTheme } from "next-themes";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <button
        className="p-2 rounded-md transition-colors text-foreground/50 opacity-70"
        aria-label="Toggle theme"
        disabled
      >
        <MdDarkMode size={18} />
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="p-2 rounded-md hover:bg-foreground/10 transition-colors text-foreground/60 hover:text-foreground cursor-pointer"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
    </button>
  );
}
