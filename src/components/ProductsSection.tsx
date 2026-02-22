"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const products = [
  {
    title: "Buquês Eternos",
    desc: "Flores de cetim que nunca murcham.",
    tag: "Mais vendido",
    price: "Sob consulta",
    image: "/images/hellokit.jpeg",
    alt: "Rosa de cetim estilo Hello Kitty",
  },
  {
    title: "Kits Românticos",
    desc: "Pulseiras, fotos polaroid e mimos para o casal.",
    tag: "Exclusivo",
    price: "Sob consulta",
    image: "/images/caixa.jpeg",
    alt: "Caixa presente com fotos polaroid e pulseiras de promessa",
  },
  {
    title: "Papelaria Criativa",
    desc: "Cadernos e itens escolares personalizados.",
    tag: "Novidade",
    price: "Sob consulta",
    image: "/images/cardenos.png",
    alt: "Cadernos personalizados",
  },
  {
    title: "Chaveiros",
    desc: "Chaveiros em acrílico com sua arte ou personagem.",
    tag: "Destaque",
    price: "Sob consulta",
    image: "/images/chaveiros.jpeg",
    alt: "Chaveiros personalizados em acrílico",
  },
  {
    title: "Adesivos",
    desc: "Adesivos personalizados: personagens, estética e muito mais.",
    tag: "Novidade",
    price: "Sob consulta",
    image: "/images/adesivos.jpeg",
    alt: "Adesivos personalizados",
  },
  {
    title: "Fotos Polaroid",
    desc: "Fotos no estilo polaroid para presentear ou decorar.",
    tag: "Exclusivo",
    price: "Sob consulta",
    image: "/images/polaroid.jpeg",
    alt: "Fotos no estilo polaroid",
  },
  {
    title: "Cesta Presente",
    desc: "Cestas e caixas com ursinho, doces e mimos.",
    tag: "Destaque",
    price: "Sob consulta",
    image: "/images/ursinho.jpeg",
    alt: "Cesta presente com ursinho e doces",
  },
  {
    title: "Kit Festa",
    desc: "Topos de bolo e decoração personalizada para festas.",
    tag: "Novidade",
    price: "Sob consulta",
    image: "/images/kit-festa.jpeg",
    alt: "Kit festa e topos de bolo personalizados",
  },
  {
    title: "Kit Festa Completo",
    desc: "Banner, painéis, topos de bolo, lembrancinhas e decoração temática.",
    tag: "Destaque",
    price: "Sob consulta",
    image: "/images/kit-festa2.jpeg",
    alt: "Kit festa completo personalizado",
  },
];

interface ProductsSectionProps {
  whatsappLink: string;
}

export function ProductsSection({ whatsappLink }: ProductsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const step = scrollRef.current.clientWidth * 0.85;
    scrollRef.current.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section id="produtos" className="py-20 md:py-24 bg-surface px-4 md:px-0">
      <div className="max-w-7xl 2xl:max-w-[1480px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-40 items-stretch">
          {/* Coluna esquerda: texto + 3 cards */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-15">
              <motion.p
                {...fadeIn}
                className="text-sm font-bold uppercase tracking-widest text-primary mb-2"
              >
                Presentes que marcam
              </motion.p>
              <motion.h2
                {...fadeIn}
                className="text-3xl md:text-4xl font-black uppercase tracking-tight text-text-heading mb-4"
              >
                Nossos produtos
              </motion.h2>
              <motion.p
                {...fadeIn}
                className="text-text-secondary text-sm md:text-base leading-relaxed"
              >
                Tudo feito à mão e 100% personalizado. Buquês que não murcham,
                kits românticos e papelaria criativa — inspirados nas suas fotos
                e nos seus momentos.
              </motion.p>
            </div>

            {/* Cards de produtos + setas */}
            <motion.div {...fadeIn} className="relative flex-1 min-h-[380px]">
              <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scroll-smooth py-4 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                style={{ scrollSnapType: "x mandatory" }}
              >
                {products.map((product, index) => (
                  <div
                    key={index}
                    className="shrink-0 w-[220px] sm:w-[240px] rounded-xl overflow-hidden "
                    style={{ scrollSnapAlign: "start" }}
                  >
                    <div className="aspect-4/5 bg-zinc-100 relative">
                      
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        sizes="240px"
                        className="object-cover rounded-xl"
                      />
                    </div>
                    <div className="py-4">
                      <h3 className="text-sm font-black uppercase tracking-tight text-text-heading mb-1">
                        {product.title}
                      </h3>
                      <p className="text-primary font-bold text-base mb-3">
                        {product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Produtos anteriores"
                className="absolute left-0 -top-4 -translate-y-1/2 md:w-10 md:h-10 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors z-10"
              >
                <CaretLeft size={20} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Próximos produtos"
                className="absolute right-0 -top-4 -translate-y-1/2 md:w-10 md:h-10 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors z-10"
              >
                <CaretRight size={20} weight="bold" />
              </button>
            </motion.div>
          </div>

          {/* Coluna direita: imagem grande (banner promocional) */}
          <motion.div
            {...fadeIn}
            className="lg:col-span-1 relative aspect-square rounded-2xl overflow-hidden p-4 bg-zinc-50"
          >
            <Image
              src="/images/3images.png"
              alt="Produtos Pink Art — cadernos personalizados, marcadores de foto e chaveiros"
              fill
              
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
