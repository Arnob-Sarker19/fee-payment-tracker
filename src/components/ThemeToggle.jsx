import React, { useEffect, useState } from "react";

export default function ThemeToggle() {
  // Initialize from localStorage or system preference
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="fixed top-4 right-4 p-2 bg-gray-700 rounded text-white hover:bg-gray-600 z-50"
      aria-label="Toggle Dark Mode"
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
