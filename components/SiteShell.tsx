"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCityExperience = pathname === "/";

  if (isCityExperience) {
    return (
      <main className="relative h-[100dvh] w-full overflow-hidden bg-[#0a0f1d]">
        {children}
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <PageTransition>{children}</PageTransition>
      <Footer />
    </>
  );
}
