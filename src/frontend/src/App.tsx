import { CTABannerSection } from "@/components/CTABannerSection";
import { DashboardSection } from "@/components/DashboardSection";
import { DifferentiatorsSection } from "@/components/DifferentiatorsSection";
import { FAQSection } from "@/components/FAQSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { FloatingAICompanion } from "@/components/FloatingAICompanion";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { TemplatesSection } from "@/components/TemplatesSection";
import { ToolsSection } from "@/components/ToolsSection";
import { WaitlistSection } from "@/components/WaitlistSection";
import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { AppBuilderPage } from "./pages/AppBuilderPage";
import { BuilderPage } from "./pages/BuilderPage";

type AppPage =
  | { view: "home" }
  | { view: "builder"; projectName: string; initialPrompt: string }
  | { view: "app-builder"; projectName: string; initialPrompt: string };

export default function App() {
  const [page, setPage] = useState<AppPage>({ view: "home" });

  const openBuilder = (projectName: string, initialPrompt: string) => {
    setPage({ view: "builder", projectName, initialPrompt });
  };

  const openAppBuilder = (projectName: string, initialPrompt: string) => {
    setPage({ view: "app-builder", projectName, initialPrompt });
  };

  const goHome = () => {
    setPage({ view: "home" });
  };

  useEffect(() => {
    // Generic open handlers (used by hero/navbar buttons)
    const handler = () =>
      setPage({
        view: "builder",
        projectName: "My Website",
        initialPrompt: "Build a professional landing page",
      });
    const appHandler = () =>
      setPage({
        view: "app-builder",
        projectName: "My App",
        initialPrompt: "Build a productivity mobile app",
      });

    // Template-specific handlers (carry prompt + project name from TemplatesSection)
    const templateWebsiteHandler = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt: string; projectName: string }>)
        .detail;
      setPage({
        view: "builder",
        projectName: detail.projectName,
        initialPrompt: detail.prompt,
      });
    };
    const templateAppHandler = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt: string; projectName: string }>)
        .detail;
      setPage({
        view: "app-builder",
        projectName: detail.projectName,
        initialPrompt: detail.prompt,
      });
    };

    window.addEventListener("buildai:open-website-builder", handler);
    window.addEventListener("buildai:open-app-builder", appHandler);
    window.addEventListener(
      "buildai:open-builder-with-template",
      templateWebsiteHandler,
    );
    window.addEventListener(
      "buildai:open-app-builder-with-template",
      templateAppHandler,
    );

    return () => {
      window.removeEventListener("buildai:open-website-builder", handler);
      window.removeEventListener("buildai:open-app-builder", appHandler);
      window.removeEventListener(
        "buildai:open-builder-with-template",
        templateWebsiteHandler,
      );
      window.removeEventListener(
        "buildai:open-app-builder-with-template",
        templateAppHandler,
      );
    };
  }, []);

  if (page.view === "builder") {
    return (
      <>
        <div className="scanline-overlay" aria-hidden="true" />
        <Toaster position="top-right" richColors />
        <BuilderPage
          projectName={page.projectName}
          initialPrompt={page.initialPrompt}
          onBack={goHome}
        />
      </>
    );
  }

  if (page.view === "app-builder") {
    return (
      <>
        <div className="scanline-overlay" aria-hidden="true" />
        <Toaster position="top-right" richColors />
        <AppBuilderPage
          projectName={page.projectName}
          initialPrompt={page.initialPrompt}
          onBack={goHome}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="scanline-overlay" aria-hidden="true" />
      <Toaster position="top-right" richColors />
      <FloatingAICompanion />
      <Navbar />
      <main>
        <HeroSection
          onOpenBuilder={openBuilder}
          onOpenAppBuilder={openAppBuilder}
        />
        <FeaturesSection />
        <TemplatesSection />
        <ToolsSection />
        <DifferentiatorsSection />
        <HowItWorksSection />
        <PricingSection />
        <DashboardSection onOpenBuilder={openBuilder} />
        <FAQSection />
        <WaitlistSection />
        <CTABannerSection />
      </main>
      <Footer />
    </div>
  );
}
