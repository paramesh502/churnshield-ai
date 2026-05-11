"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import ParticleBackground from "@/components/layout/ParticleBackground";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const pathname = usePathname();
  const isLanding = pathname === "/";

  useEffect(() => {
    document.documentElement.className = theme === "light" ? "light" : "";
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div className={`min-h-screen ${theme === "dark" ? "animated-bg" : "bg-gray-50"} relative`}>
      {theme === "dark" && <ParticleBackground />}

      {/* Background glow orbs */}
      {theme === "dark" && (
        <>
          <div className="fixed top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none z-0" />
          <div className="fixed top-1/3 right-1/4 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl pointer-events-none z-0" />
          <div className="fixed bottom-1/4 left-1/3 w-72 h-72 bg-cyan-600/6 rounded-full blur-3xl pointer-events-none z-0" />
        </>
      )}

      <div className="relative z-10">
        <Navbar theme={theme} onThemeToggle={toggleTheme} />
        <main className={isLanding ? "" : "pt-16"}>
          {children}
        </main>
      </div>
    </div>
  );
}
