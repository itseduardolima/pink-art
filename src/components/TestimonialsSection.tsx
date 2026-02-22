"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretUp, CaretDown } from "@phosphor-icons/react";

const testimonials = [
  {
    quote: "Fiz um buquê eterno para minha mãe e ela amou! O cuidado com cada detalhe e a qualidade do cetim superaram as expectativas. Recomendo demais.",
    name: "Maria Silva",
    role: "Cliente",
  },
  {
    quote: "O kit romântico que encomendei foi a surpresa perfeita pro aniversário do namoro. As fotos polaroid e as pulseirinhas vieram lindas e bem embaladas.",
    name: "Ana Costa",
    role: "Cliente",
  },
  {
    quote: "Pedir na Pink Art foi a melhor escolha. Presente único, feito com carinho e super personalizado. Já indiquei pra várias amigas!",
    name: "Juliana Santos",
    role: "Cliente",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () => {
    setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  };
  const goNext = () => {
    setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  };

  // Troca automática a cada 3 segundos
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
    }, 10000);
    return () => clearInterval(id);
  }, []);

  const current = testimonials[activeIndex];
  const nextIndex = (activeIndex + 1) % testimonials.length;
  const next = testimonials[nextIndex];

  const cardClass = "bg-surface rounded-2xl shadow-lg border border-border";

  return (
    <section
      id="depoimentos"
      className="py-20 md:py-28 px-4 md:px-0 border-b-2 border-border"
    >
      <div className="max-w-7xl 2xl:max-w-[1480px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Esquerda: título + dots (desktop) / no mobile dots+setas vão na linha junto abaixo */}
        <div className="lg:col-span-5">
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            Depoimentos
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-text-heading leading-tight mb-8">
            O que dizem sobre nós.
          </h2>
          {/* Desktop: só os dots */}
          <div className="hidden lg:flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Ver depoimento ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  i === activeIndex ? "bg-primary scale-125" : "bg-zinc-300 hover:bg-zinc-400"
                }`}
              />
            ))}
          </div>
          {/* Mobile: dots + setas na mesma linha, alinhados */}
          <div className="flex justify-between lg:hidden items-center gap-4 mb-4">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Ver depoimento ${i + 1}`}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    i === activeIndex ? "bg-primary scale-125" : "bg-zinc-300 hover:bg-zinc-400"
                  }`}
                />
              ))}
            </div>
            <div className="flex flex-row gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Depoimento anterior"
                className="w-10 h-10 rounded-full border-2 border-zinc-300 text-zinc-500 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <CaretUp size={20} weight="bold" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Próximo depoimento"
                className="w-10 h-10 rounded-full border-2 border-zinc-300 text-zinc-500 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <CaretDown size={20} weight="bold" />
              </button>
            </div>
          </div>
        </div>

        {/* Direita: no mobile botões em cima em linha; no desktop botões ao lado */}
        <div className="lg:col-span-7 relative flex flex-col-reverse lg:flex-row items-center gap-4 overflow-visible">
          <div className="flex-1 w-full relative min-h-[340px] pt-10 overflow-visible">
            {/* Card por baixo (próximo) — margem à esquerda, aparece só a faixa de baixo */}
            <div
              className={`absolute left-6 md:left-8 right-0 top-8 ${cardClass} z-0 shadow-md overflow-hidden`}
              style={{ height: "calc(100% - 16px)" }}
            >
              <div className="h-full flex flex-col justify-end p-6 pb-6">
                <p className="font-bold text-text-heading">{next.name}</p>
                <p className="text-text-muted text-sm mt-0.5">{next.role}</p>
              </div>
            </div>

            {/* Card da frente (ativo) — overflow-visible para o avatar não cortar */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className={`relative z-10 overflow-visible ${cardClass} p-8 pt-14`}
              >
                {/* Avatar (sobrepondo o topo do card; pt-10 no container evita corte) */}
                <div className="absolute -top-8 left-8 w-16 h-16 rounded-full bg-primary-light border-4 border-surface shadow-md flex items-center justify-center text-primary text-xl font-black">
                  {current.name.charAt(0)}
                </div>
                <blockquote className="text-text-secondary text-base md:text-lg leading-relaxed mb-6 pl-0 md:pl-2">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <p className="font-bold text-text-heading">{current.name}</p>
                <p className="text-text-muted text-sm mt-0.5">{current.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Setas: só no desktop (ao lado dos cards); no mobile ficam em cima alinhadas aos dots */}
          <div className="hidden lg:flex flex-col gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Depoimento anterior"
              className="w-10 h-10 rounded-full border-2 border-zinc-300 text-zinc-500 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <CaretUp size={20} weight="bold" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo depoimento"
              className="w-10 h-10 rounded-full border-2 border-zinc-300 text-zinc-500 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <CaretDown size={20} weight="bold" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
