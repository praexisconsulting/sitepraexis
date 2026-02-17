import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    text: "A Praexis organizou nossa base analítica e finalmente nossos dashboards ficaram confiáveis.",
    author: "Renata M.",
    initials: "RM",
  },
  {
    text: "Automatizamos processos críticos e reduzimos retrabalho de forma absurda.",
    author: "André S.",
    initials: "AS",
  },
  {
    text: "O cuidado com governança e qualidade de dados fez toda a diferença no dia a dia.",
    author: "Camila P.",
    initials: "CP",
  },
  {
    text: "Entregas rápidas, bem documentadas e com visão de negócio.",
    author: "Bruno L.",
    initials: "BL",
  },
  {
    text: "Do diagnóstico à entrega, tudo muito claro e bem documentado.",
    author: "Aline R.",
    initials: "AR",
  },
  {
    text: "Performance melhorou muito depois da reorganização do modelo e das métricas.",
    author: "Marcos V.",
    initials: "MV",
  },
];

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  const testimonial = TESTIMONIALS[current];

  return (
    <div className="bg-white rounded-md border border-[#184E82]/10 shadow-lg p-8 md:p-10" data-testid="testimonials-carousel">
      <div className="flex items-center gap-2 mb-6">
        <Quote className="w-6 h-6 text-[#38B6E8]" />
        <h3 className="text-lg font-bold text-[#0e2a47]">O que nossos clientes dizem</h3>
      </div>

      <div className="min-h-[140px] flex flex-col justify-between">
        <p className="text-[#3a5a7a] text-lg leading-relaxed italic mb-6" data-testid="text-testimonial-quote">
          "{testimonial.text}"
        </p>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#38B6E8]/15 text-[#184E82] flex items-center justify-center font-bold text-sm" data-testid="avatar-testimonial">
              {testimonial.initials}
            </div>
            <span className="font-semibold text-[#0e2a47]" data-testid="text-testimonial-author">{testimonial.author}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-full border border-[#184E82]/15 flex items-center justify-center text-[#3a5a7a] hover:bg-[#f0f7fc] transition-colors"
              aria-label="Depoimento anterior"
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="w-9 h-9 rounded-full border border-[#184E82]/15 flex items-center justify-center text-[#3a5a7a] hover:bg-[#f0f7fc] transition-colors"
              aria-label="Próximo depoimento"
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? "bg-[#184E82] w-6" : "bg-[#184E82]/20"
            }`}
            aria-label={`Ir para depoimento ${i + 1}`}
            data-testid={`button-testimonial-dot-${i}`}
          />
        ))}
      </div>
    </div>
  );
}
