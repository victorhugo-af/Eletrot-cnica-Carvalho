import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Calculator, CalendarClock, ShieldCheck } from "lucide-react";

export default function ServiceProcess() {
  const steps = [
    {
      num: "01",
      icon: <MessageSquare className="w-8 h-8 text-[#FF8C00]" />,
      title: "Chame no WhatsApp",
      desc: "Inicie uma conversa rápida. Explique sua necessidade e envie fotos ou vídeos se tiver."
    },
    {
      num: "02",
      icon: <Calculator className="w-8 h-8 text-[#FF8C00]" />,
      title: "Receba o orçamento",
      desc: "Avaliamos seu problema de forma rápida e enviamos uma estimativa transparente, sem surpresas."
    },
    {
      num: "03",
      icon: <CalendarClock className="w-8 h-8 text-[#FF8C00]" />,
      title: "Agende a visita",
      desc: "Agendamos o melhor horário. Em caso de pane emergencial, enviamos o técnico de plantão imediatamente."
    },
    {
      num: "04",
      icon: <ShieldCheck className="w-8 h-8 text-[#FF8C00]" />,
      title: "Execução e garantia",
      desc: "Serviço executado sob a norma NBR 5410, com limpeza, organização técnica e garantia formal."
    }
  ];

  return (
    <section id="processo" className="py-14 bg-[#0A0A0A] relative overflow-hidden border-t border-[#1F1F1F]">
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#FF8C00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
            PASSO A PASSO SIMPLES
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mt-2">
            Como funciona o atendimento?
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            Do contato inicial à entrega rápida com segurança, veja como é simples ter a Carvalho resolvendo seus problemas elétricos.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-gradient-to-r from-[#FF8C00]/20 via-[#FFD700]/10 to-[#FF8C00]/20 -translate-y-12 z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group bg-[#0F0F0F] border border-[#1F1F1F] hover:border-[#FF8C00]/30 rounded-2xl p-5 relative z-10 flex flex-col items-center text-center transition-all duration-300 shadow-sm"
            >
              {/* Step number */}
              <div className="absolute top-3 right-5 font-display font-black text-2xl text-white/5 group-hover:text-[#FF8C00]/10 transition-colors">
                {step.num}
              </div>

              {/* Icon Container */}
              <div className="p-3.5 rounded-2xl bg-[#1A1A1A] border border-[#262626] text-[#FF8C00] group-hover:bg-[#FF8C00]/10 group-hover:border-[#FF8C00]/30 transition-all duration-300 mb-5">
                {step.icon}
              </div>

              {/* Step Text */}
              <h3 className="font-display font-bold text-base text-white mb-2">
                {step.title}
              </h3>
              <p className="font-sans text-xs text-gray-400 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quick Help Link */}
        <div className="text-center mt-10">
          <a
            href="https://api.whatsapp.com/send/?phone=5516997796232&text=Olá! Gostaria de entender mais como funciona o atendimento para um serviço elétrico."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display font-bold text-xs sm:text-sm text-[#FF8C00] hover:text-[#FFD700] transition-colors"
          >
            <span>Dúvidas sobre o atendimento? Tire-as agora no WhatsApp</span>
            <span className="text-base">➔</span>
          </a>
        </div>

      </div>
    </section>
  );
}
