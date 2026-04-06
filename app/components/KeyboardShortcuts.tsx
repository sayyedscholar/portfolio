"use client";

import { useEffect, useCallback } from "react";

export default function KeyboardShortcuts() {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Don't trigger shortcuts if user is typing in an input
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    // Handle keyboard shortcuts
    switch (event.key.toLowerCase()) {
      case "h":
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        break;

      case "j":
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
        }
        break;

      case "p":
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
        break;

      case "s":
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        }
        break;

      case "c":
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        }
        break;

      case "t":
        if (event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
        }
        break;

      case "d":
        if (event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          const themeToggle = document.querySelector('[aria-label="Toggle theme"]') as HTMLElement;
          themeToggle?.click();
        }
        break;

      case "l":
        if (event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          const langToggle = document.querySelector('[aria-label="Toggle language"]') as HTMLElement;
          langToggle?.click();
        }
        break;

      case "?":
        if (event.shiftKey) {
          event.preventDefault();
          // Toggle help modal - could be implemented
          console.log("Keyboard shortcuts help: H-Home, J-Journey, P-Projects, S-Skills, C-Contact, T-Tools, Shift+D-Dark Mode, Shift+L-Language");
        }
        break;

      case "escape":
        // Close any open modals or dialogs
        const closeButtons = document.querySelectorAll('[data-close]');
        closeButtons.forEach((btn) => (btn as HTMLElement).click());
        break;

      default:
        break;
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return null; // This component doesn't render anything
}
