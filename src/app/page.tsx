"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DiferenciaisSection } from "@/components/DiferenciaisSection";
import { ProductsSection } from "@/components/ProductsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

const WHATSAPP_LINK =
  "https://wa.me/+559281513368?text=Olá! Vi o site da Pink Art e gostaria de fazer um orçamento personalizado.";

export default function ArtPinkLanding() {
  return (
    <div className="min-h-screen page-landing">
      <Navbar whatsappLink={WHATSAPP_LINK} />
      <HeroSection whatsappLink={WHATSAPP_LINK} />
      <DiferenciaisSection />
      <ProductsSection whatsappLink={WHATSAPP_LINK} />
      <TestimonialsSection />
      <CtaSection whatsappLink={WHATSAPP_LINK} />
      <Footer />
    </div>
  );
}
