"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { WhatsappLogo } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#produtos", label: "Produtos" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

interface NavbarProps {
  whatsappLink: string;
}

export function Navbar({ whatsappLink }: NavbarProps) {
  const [activeId, setActiveId] = useState<string | null>("inicio");

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.slice(1));
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveId(sections[i]);
          return;
        }
      }
      setActiveId(sections[0]);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="absolute md:fixed w-full z-50 bg-transparent pr-4 md:px-20 pt-8 pb-4 md:p-0 flex justify-between items-center gap-4">
      {/* Logo — esquerda */}
      <a href="#inicio" onClick={(e) => scrollToSection(e, "#inicio")} className="shrink-0 flex items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative h-20 md:h-24 w-auto"
        >
          <Image
            src="/images/logo.svg"
            alt="Pink Art"
            width={120}
            height={40}
            className="h-full w-auto object-contain object-left"
            priority
          />
        </motion.div>
      </a>

      {/* Navegação — centro (pill) */}
      <div className="hidden sm:flex flex-1 justify-center">
        <div className="flex items-center gap-1 p-1.5 rounded-full bg-primary-soft/60 shadow-sm">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`relative px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                  isActive
                    ? "text-primary bg-surface shadow-sm"
                    : "text-primary hover:text-primary-dark"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-surface shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                    style={{ zIndex: -1 }}
                  />
                )}
                <span className="relative z-0">{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Botão Encomendar — direita */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 flex items-center justify-center gap-2 bg-primary text-white px-4 md:px-6 py-2.5 rounded-full font-bold text-sm md:text-base hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
      >
        <WhatsappLogo size={22} weight="fill" />
        Encomendar
      </a>
    </nav>
  );
}
