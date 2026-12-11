import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { AboutPageContent } from "@/components/sections/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us | I3 Group — Impact Innovation Investment",
  description:
    "Learn about I3 Group, a diversified investment holding company building, integrating and incubating innovation-led enterprises across essential industries.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070D20] text-[#F5F5F2]">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <AboutPageContent />
      </main>
      <Footer />
    </div>
  );
}
