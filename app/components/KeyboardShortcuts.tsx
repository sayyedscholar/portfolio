"use client";

import { useEffect } from "react";

type Shortcut = { keys: string; target: string; label: string };

const shortcuts: Shortcut[] = [
  { keys: "Alt+H", target: "home", label: "Home" },
  { keys: "Alt+A", target: "about", label: "About" },
  { keys: "Alt+J", target: "journey", label: "Journey" },
  { keys: "Alt+P", target: "projects", label: "Projects" },
  { keys: "Alt+S", target: "skills", label: "Skills" },
  { keys: "Alt+C", target: "contact", label: "Contact" },
];

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/**
 * Keyboard navigation uses Alt+key only, so single letters stay free for
 * typing, find-in-page and screen-reader shortcuts.
 */
export default function KeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      if (isTypingTarget(event.target)) return;

      const key = event.key.toLowerCase();

      if (key === "d") {
        event.preventDefault();
        (
          document.querySelector('[aria-label*="theme"]') as HTMLElement | null
        )?.click();
        return;
      }

      const shortcut = shortcuts.find(
        (item) => item.keys.toLowerCase() === `alt+${key}`,
      );
      if (shortcut) {
        event.preventDefault();
        document
          .getElementById(shortcut.target)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
