"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { WhatsappLogo } from "@phosphor-icons/react";
import Image from "next/image";

const INSTA_POSTS = [
  { src: "/images/instapost.png", alt: "Buquê de flores de cetim azul e amarelo" },
  { src: "/images/instapost2.png", alt: "Buquê de girassóis de tecido" },
  { src: "/images/instapost3.png", alt: "Buquê de rosas vermelho e azul com tema Spider-Man" },
] as const;

interface HeroSectionProps {
  whatsappLink: string;
}

const FLOATS = ["animate-float", "animate-float-delay-1", "animate-float-delay-2"];
const Z_ORDERS = [1, 3, 2];

// Posições do leque (esquerda, centro, direita) — mesmo layout em mobile e desktop
const SLOT_POSITIONS = [
  { left: 0, top: "50%", x: -16, y: "calc(-50% + 12px)", rotate: -22 },
  { left: "50%", top: "50%", x: "-50%", y: "-50%", rotate: 0 },
  { left: "100%", top: "50%", x: "calc(-100% - 16px)", y: "calc(-50% + 12px)", rotate: 22 },
] as const;

export function HeroSection({ whatsappLink }: HeroSectionProps) {
  const [offset, setOffset] = useState(0);

  // Imagens trocam de lugar a cada 3 segundos (mobile e desktop)
  useEffect(() => {
    const id = setInterval(() => {
      setOffset((o) => (o + 1) % INSTA_POSTS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="inicio" className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl 2xl:max-w-[1480px] mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 text-center md:text-left"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary-light text-primary text-sm font-bold mb-6">
            ✨ Presentes que contam histórias
          </span>
          <h2 className="text-4xl md:text-7xl font-black leading-tight">
            Sua ideia virando{" "} <br />
            <span className="text-primary">arte real.</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary max-w-lg">
            De buquês temáticos a kits de promessa. Na Pink Art, cada detalhe é
            feito à mão para transformar momentos comuns em lembranças eternas.
          </p>

          <div className="mt-10 mx-10 md:mx-0 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={whatsappLink}
              className="bg-primary text-white px-4 py-4 md:px-8 md:py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-soft flex items-center justify-center gap-3"
            >
              <WhatsappLogo size={28} weight="fill" />
              Encomendar Agora
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 relative w-full max-w-lg mx-auto md:max-w-none"
        >
          {/* Leque responsivo — no mobile container mais estreito para imagens juntas */}
          <div
            className="relative w-full max-w-[220px] sm:max-w-none mx-auto h-[300px] sm:h-[360px] md:h-[480px] lg:h-[520px]"
          >
            {INSTA_POSTS.map((post, postIndex) => {
              const slotIndex = (postIndex - offset + INSTA_POSTS.length) % INSTA_POSTS.length;
              const pos = SLOT_POSITIONS[slotIndex];
              return (
                <motion.div
                  key={post.src}
                  initial={false}
                  animate={{
                    left: pos.left,
                    top: pos.top,
                    x: pos.x,
                    y: pos.y,
                    rotate: pos.rotate,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 24,
                    mass: 0.8,
                  }}
                  className="absolute w-[200px] sm:w-[140px] md:w-[220px] lg:w-[280px] xl:w-[340px]"
                  style={{
                    zIndex: Z_ORDERS[slotIndex],
                    transformOrigin: "center bottom",
                  }}
                >
                  <div className={`${FLOATS[postIndex]} h-full`}>
                    <div className="relative w-full aspect-4/5 rounded-xl md:rounded-2xl overflow-hidden md:shadow-lg">
                      <Image
                        src={post.src}
                        alt={post.alt}
                        fill
                        sizes="(max-width: 640px) 100px, (max-width: 768px) 140px, (max-width: 1024px) 220px, (max-width: 1280px) 280px, 340px"
                        className="object-cover"
                        priority={postIndex === 0}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
