import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HERO_CAROUSEL_IMAGES } from "../data";
import { Phone, Star, Shield, Clock } from "lucide-react";

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [customCarousel, setCustomCarousel] = useState<Record<number, string>>({});

  // Load custom carousel images from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("eletrotecnica_hero_images");
    if (saved) {
      try {
        setCustomCarousel(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading custom hero images:", e);
      }
    }
  }, []);

  // Auto rotate images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_CAROUSEL_IMAGES.length);
    }, 8000); // 8 seconds for a more relaxed reading pace
    return () => clearInterval(timer);
  }, []);



  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5516997796232&text=Olá! Estive vendo o seu site e gostaria de solicitar um orçamento para serviços elétricos profissionais.";

  const activeImageSrc = customCarousel[currentIndex] || HERO_CAROUSEL_IMAGES[currentIndex].url;

  return (
    <section
      id="inicio"
      className="relative min-h-[85vh] flex items-center justify-center pt-20 pb-12 overflow-hidden bg-black"
    >
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0 bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex + "-" + activeImageSrc.substring(0, 30)}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${activeImageSrc})` }}
          />
        </AnimatePresence>
        {/* Deep Black Gradient Overlay for maximum readability and high-contrast styling */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/40 z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-[#0A0A0A]/65 z-1" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 w-full">
        <div className="max-w-3xl text-left">
          
          {/* Badge Indicators */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 font-sans font-semibold text-xs uppercase tracking-wider rounded-full"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Plantão Emergencial 24h</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF8C00]/10 border border-[#FF8C00]/30 text-[#FFA500] font-sans font-semibold text-xs rounded-full uppercase tracking-wider"
            >
              <Star className="w-3.5 h-3.5 fill-current text-[#FFA500]" />
              <span>Média 4.9 no Google (262+ Avaliações)</span>
            </motion.div>
          </div>

          {/* Main Headline */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight"
          >
            Eletricista 24 horas em Araraquara
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            id="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed font-sans max-w-xl"
          >
            Instalações elétricas seguras, manutenção rápida de quadros e suporte técnico residencial, comercial e industrial com garantia absoluta.
          </motion.p>

          {/* Trust Banner/Faixa de Confiança */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 flex flex-col gap-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs tracking-wide">
              <div className="text-amber-400 font-bold text-sm tracking-widest">★★★★★</div>
              <span className="text-gray-300 font-medium font-sans">
                Atendimento rápido • Orçamento sem compromisso • Profissionais qualificados
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#FF8C00] font-sans text-sm font-bold">
              <span className="text-lg">✔</span>
              <span>Atendimento em Araraquara e Região</span>
            </div>
          </motion.div>

          {/* Highlights checklist */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl text-white font-sans text-xs sm:text-sm font-semibold"
          >
            <div className="flex items-center gap-2">
              <span className="text-[#FF8C00] font-bold text-base">✔</span>
              <span>1.200+ atendimentos realizados</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#FF8C00] font-bold text-base">✔</span>
              <span>262 avaliações 5 estrelas</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#FF8C00] font-bold text-base">✔</span>
              <span>Atendimento 24 horas</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#FF8C00] font-bold text-base">✔</span>
              <span>Orçamento gratuito via WhatsApp</span>
            </div>
          </motion.div>

          {/* Technical responsibility badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-start gap-4 max-w-lg shadow-md"
          >
            <Shield className="w-5 h-5 text-[#FF8C00] shrink-0 mt-0.5" />
            <div className="font-sans text-xs">
              <p className="text-gray-300 font-bold uppercase tracking-wider text-[10px]">Técnico Responsável:</p>
              <p className="text-white font-extrabold text-base mt-0.5">Rodrigo Carvalho</p>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px]">
                <span className="px-1.5 py-0.5 rounded bg-black/60 border border-white/10 text-gray-300 font-mono">CRT/CFT: 32628233843</span>
                <span className="text-gray-400 font-medium">•</span>
                <span className="text-[#FF8C00] font-bold uppercase tracking-wider">NBR 5410 & NBR 5419</span>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <div className="mt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                id="hero-cta-whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] hover:from-[#FFA500] hover:to-[#FF8C00] text-black font-display font-extrabold text-base sm:text-lg rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(255,140,0,0.35)] hover:shadow-[0_0_35px_rgba(255,140,0,0.6)] hover:scale-103 active:scale-97 shrink-0"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Solicitar orçamento</span>
              </a>
              
              <a
                id="hero-cta-services"
                href="#servicos"
                className="flex items-center justify-center px-6 py-4 bg-[#1A1A1A] hover:bg-[#262626] text-white border border-[#333] hover:border-gray-500 font-display font-semibold text-sm sm:text-base rounded-xl transition-colors duration-300"
              >
                Ver Serviços
              </a>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-3 text-gray-400 text-xs font-semibold font-sans flex flex-wrap gap-x-3 gap-y-1"
            >
              <span>⚡ Resposta rápida pelo WhatsApp</span>
              <span className="text-gray-600">•</span>
              <span>Orçamento sem compromisso</span>
              <span className="text-gray-600">•</span>
              <span>Atendimento conforme disponibilidade</span>
            </motion.p>
          </div>

        </div>
      </div>



      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_CAROUSEL_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Ir para slide ${idx + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "w-8 bg-[#FF8C00]"
                : "bg-white/30 hover:bg-white/60"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
