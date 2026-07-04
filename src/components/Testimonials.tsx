import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquare, Quote, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Google Business Maps main link
  const googleMapsReviewsUrl = "https://maps.app.goo.gl/35TRzd78tUbfQGLq9";

  return (
    <section id="depoimentos" className="py-20 bg-[#0F0F0F] relative border-t border-b border-[#1F1F1F]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-64 bg-[#FF8C00]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Rating Metrics Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-4 text-left">
            <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
              REPUTAÇÃO INCONTESTÁVEL
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              O que nossos clientes dizem
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full" />
            <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
              Trabalhamos focados na máxima segurança e satisfação. Confira as opiniões reais de quem já contratou nosso plantão de eletricista 24h e engenharia em Araraquara.
            </p>
          </div>

          {/* Large Google Score Card */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-6 sm:gap-8">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#121212] to-[#0A0A0A] border-2 border-[#FF8C00]/40 flex items-center justify-center gap-5 w-full sm:w-80 shadow-[0_0_30px_rgba(255,140,0,0.15)] relative overflow-hidden group hover:border-[#FF8C00] transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF8C00] to-[#FFD700]" />
              <p className="font-display font-black text-5xl text-white">4.9</p>
              <div className="space-y-1 text-left">
                <div className="text-[#FFA500] text-sm tracking-tight font-black">
                  ★★★★★
                </div>
                <p className="font-sans text-xs text-gray-300 font-bold leading-tight">
                  262 avaliações no Google
                </p>
                <span className="inline-block text-[10px] text-green-400 font-bold uppercase tracking-wider">
                  ★ Score Máximo Real
                </span>
              </div>
            </div>

            <div className="space-y-4 text-center sm:text-left max-w-xs">
              <p className="font-sans text-xs sm:text-sm text-gray-300 font-medium">
                Garantia de atendimento auditado pela plataforma de busca mais confiável do mundo.
              </p>
              <a
                href={googleMapsReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] hover:bg-gradient-to-r hover:from-[#FF8C00] hover:to-[#FFD700] border border-[#333] hover:border-transparent text-white hover:text-black font-display font-bold text-sm rounded-xl transition-all duration-300 group shadow-lg"
              >
                <span>Ver avaliações reais</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF8C00] group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Desktop grid (3 items) & Mobile responsive slider */}
        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div
              key={testimonial.id}
              className="p-6 rounded-xl bg-[#0A0A0A] border border-[#1F1F1F] hover:border-[#FF8C00]/30 shadow-lg flex flex-col justify-between space-y-6 group hover:shadow-[0_4px_25px_rgba(255,140,0,0.03)] transition-all duration-300 relative"
            >
              <div className="absolute top-8 right-8 text-[#1F1F1F] group-hover:text-[#FF8C00]/10 transition-colors pointer-events-none">
                <Quote className="w-12 h-12 fill-current" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* 5 Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFA500] text-[#FFA500]" />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-sans text-sm text-gray-300 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#1F1F1F] relative z-10">
                {testimonial.avatarUrl ? (
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#262626]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#262626] flex items-center justify-center text-xs font-bold text-gray-400">
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div className="flex-grow">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h4 className="font-display font-bold text-sm text-white">{testimonial.name}</h4>
                    {testimonial.verified && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 text-[9px] font-bold uppercase tracking-wider">
                        ✔ Verificada
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-xs text-gray-500 font-medium mt-0.5">{testimonial.role}</p>
                </div>
                
                {/* Original Google Review Link */}
                <a
                  href={testimonial.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#111] hover:bg-[#FF8C00]/10 text-gray-400 hover:text-[#FF8C00] border border-[#222] transition-colors shrink-0"
                  aria-label={`Ver avaliação original de ${testimonial.name} no Google Maps`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Testimonials Slider (with AnimatePresence) */}
        <div className="block lg:hidden relative">
          <div className="min-h-[250px] p-5 sm:p-6 rounded-xl bg-[#0A0A0A] border border-[#1F1F1F] shadow-lg flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-6 right-6 text-[#1A1A1A]">
              <Quote className="w-12 h-12 fill-current" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="flex gap-1">
                  {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FFA500] text-[#FFA500]" />
                  ))}
                </div>
                <p className="font-sans text-sm text-gray-300 leading-relaxed italic">
                  "{TESTIMONIALS[currentIndex].comment}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4 pt-6 mt-6 border-t border-[#1F1F1F]">
              {TESTIMONIALS[currentIndex].avatarUrl ? (
                <img
                  src={TESTIMONIALS[currentIndex].avatarUrl}
                  alt={TESTIMONIALS[currentIndex].name}
                  className="w-10 h-10 rounded-full object-cover border border-[#262626]"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#262626] flex items-center justify-center text-xs font-bold text-gray-400 animate-pulse">
                  {TESTIMONIALS[currentIndex].name.charAt(0)}
                </div>
              )}
              <div className="flex-grow">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h4 className="font-display font-bold text-sm text-white">
                    {TESTIMONIALS[currentIndex].name}
                  </h4>
                  {TESTIMONIALS[currentIndex].verified && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 text-[9px] font-bold uppercase tracking-wider">
                      ✔ Verificada
                    </span>
                  )}
                </div>
                <p className="font-sans text-xs text-gray-500 mt-0.5">
                  {TESTIMONIALS[currentIndex].role}
                </p>
              </div>
              <a
                href={TESTIMONIALS[currentIndex].sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#111] text-gray-400 hover:text-[#FF8C00] border border-[#222] shrink-0"
                aria-label="Ver no Google"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Slider controls */}
          <div className="flex justify-center items-center gap-5 mt-6">
            <button
              onClick={handlePrev}
              aria-label="Avaliação anterior"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-black text-white hover:bg-[#FF8C00] hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-sans text-xs text-gray-400 font-medium">
              {currentIndex + 1} de {TESTIMONIALS.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Próxima avaliação"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-black text-white hover:bg-[#FF8C00] hover:text-black transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
