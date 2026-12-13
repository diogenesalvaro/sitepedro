/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import { MotionConfig } from "motion/react";
import LandingPage from "./LandingPage";
import { ProductDetail } from "./components/ProductDetail";
import { CookieBanner, PrivacyPolicyModal } from "./components/PrivacyAndCookies";
import { getProductBySlug } from "./data/products";

const getProductSlugFromPath = (pathname: string): string | null => {
  const match = pathname.match(/^\/produto\/([^/]+)\/?$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
};

const scrollToSection = (sectionId: string) => {
  window.requestAnimationFrame(() => {
    if (sectionId === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
};

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [activeType, setActiveType] = useState<string>("Todos");
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      setPathname(nextPath);
      if (!getProductSlugFromPath(nextPath)) {
        scrollToSection("materiais");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleSelectProduct = useCallback((slug: string) => {
    const targetPath = `/produto/${encodeURIComponent(slug)}`;
    window.history.pushState({ fromVitrine: true }, "", targetPath);
    setPathname(targetPath);
  }, []);

  const handleBackToVitrine = useCallback(() => {
    if (window.history.state?.fromVitrine) {
      window.history.back();
      return;
    }
    window.history.pushState({}, "", "/");
    setPathname("/");
    scrollToSection("materiais");
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    window.history.pushState({}, "", sectionId === "inicio" ? "/" : `/#${sectionId}`);
    setPathname("/");
    window.setTimeout(() => scrollToSection(sectionId), 50);
  }, []);

  const productSlug = getProductSlugFromPath(pathname);
  const selectedProduct = productSlug ? getProductBySlug(productSlug) : undefined;

  return (
    <MotionConfig reducedMotion="user">
      {productSlug !== null ? (
        <ProductDetail
          product={selectedProduct}
          onBack={handleBackToVitrine}
          onNavigateSection={handleNavigateSection}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      ) : (
        <LandingPage
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeType={activeType}
          onTypeChange={setActiveType}
          onSelectProduct={handleSelectProduct}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      )}

      <CookieBanner onOpenPrivacy={() => setIsPrivacyOpen(true)} />
      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </MotionConfig>
  );
}
