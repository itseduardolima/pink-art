"use client";

import { motion } from "framer-motion";
import { Heart, Palette, Clock, Star } from "@phosphor-icons/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const items = [
  {
    icon: <Heart weight="fill" />,
    title: "Feito à Mão",
    desc: "Carinho em cada ponto.",
  },
  {
    icon: <Palette weight="fill" />,
    title: "100% Personalizado",
    desc: "Suas cores, seu tema.",
  },
  {
    icon: <Clock weight="fill" />,
    title: "Flores Eternas",
    desc: "Beleza que não murcha.",
  },
  {
    icon: <Star weight="fill" />,
    title: "Alta Qualidade",
    desc: "Materiais selecionados.",
  },
];

export function DiferenciaisSection() {
  return (
    <section id="diferenciais" className="py-10 md:py-20 bg-surface px-6">
      <div className="max-w-7xl 2xl:max-w-[1480px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {items.map((item, i) => (
          <motion.div
            key={i}
            {...fadeIn}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-primary flex justify-center mb-4 [&>svg]:w-10 [&>svg]:h-10">
              {item.icon}
            </div>
            <h4 className="font-bold text-lg text-text-heading">
              {item.title}
            </h4>
            <p className="text-text-muted text-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
