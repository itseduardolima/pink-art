"use client";

import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, x: -20 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

interface CtaSectionProps {
  whatsappLink: string;
}

export function CtaSection({ whatsappLink }: CtaSectionProps) {
  return (
    <section
      id="contato"
      className=" grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden max-w-7xl 2xl:max-w-[1480px] mx-auto px-4 md:px-0"
    >
      {/* Esquerda: texto */}
      <div className="flex flex-col justify-center py-16 lg:py-20 order-1">
        <motion.div {...fadeIn} className="max-w-xl">
          <p className=" text-sm font-bold uppercase tracking-widest mb-4">
            Última chance de garantir o seu
          </p>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-black  mb-6 leading-tight">
            Pronto para surpreender alguém hoje?
          </h3>
          <p className=" text-lg mb-10">
            Não deixe para a última hora. Nossos produtos são artesanais e as vagas
            na agenda são limitadas.
          </p>
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex bg-white hover:bg-primary-light text-primary px-8 py-4 md:px-10 md:py-5 rounded-full text-lg md:text-xl font-black"
          >
            Falar com a Pink Art
          </motion.a>
        </motion.div>
      </div>

      {/* Direita: vídeo (largura e altura completas, sem corte) */}
      <div className="relative order-2 flex items-center justify-center p-0 md:p-8">
        <video
          src="/videos/video-cta.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="object-contain rounded-2xl h-auto w-[400px]"
        />
      </div>
    </section>
  );
}
