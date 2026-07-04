import React from "react";
import { motion } from "motion/react";
import { SERVICES } from "../data";
import { Home, ShieldAlert, FileSpreadsheet, Activity, Cpu, ArrowRight, Phone, AlertTriangle, Briefcase, Factory } from "lucide-react";

// Map string icon names to Lucide icons
const IconComponent = ({ name, className }: { name: string; className: string }) => {
  switch (name) {
    case "Home":
      return <Home className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "FileSpreadsheet":
      return <FileSpreadsheet className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "AlertTriangle":
      return <AlertTriangle className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Factory":
      return <Factory className={className} />;
    default:
      return <Cpu className={className} />;
  }
};

export default function Services() {
  const handleCtaClick = (serviceTitle: string) => {
    const text = encodeURIComponent(`Olá! Vi o serviço de "${serviceTitle}" no site e gostaria de solicitar um orçamento.`);
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=5516997796232&text=${text}&type=phone_number&app_absent=0&utm_source=ig`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="servicos" className="py-16 bg-[#0F0F0F] relative border-t border-b border-[#1F1F1F]">
      {/* Visual neon lines mimicking copper cables/electric circuit */}
      <div className="absolute top-0 bottom-0 left-10 w-px bg-gradient-to-b from-[#FF8C00]/20 via-transparent to-[#FFD700]/20 pointer-events-none hidden xl:block" />
      <div className="absolute top-0 bottom-0 right-10 w-px bg-gradient-to-b from-[#FFD700]/20 via-transparent to-[#FF8C00]/20 pointer-events-none hidden xl:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block"
          >
            NOSSAS SOLUÇÕES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mt-2"
          >
            Nossos Serviços
          </motion.h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mx-auto mt-3 mb-4" />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-sans text-sm sm:text-base"
          >
            Instalações, projetos e manutenção técnica com garantia de segurança, conformidade técnica e resposta ágil.
          </motion.p>
        </div>

        {/* Dynamic / Modular Grid Layout (Asymmetrical layout achieved by expanding certain cards on larger viewports) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const isEmergency = service.id === "emergencia";
            const isResidencial = service.id === "residencial";
            const isFeatured = isEmergency || isResidencial;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col rounded-2xl overflow-hidden bg-gradient-to-b from-[#161616] to-[#0D0D0D] border transition-all duration-300 group shadow-[0_4px_30px_rgba(0,0,0,0.4)] ${
                  isEmergency
                    ? "border-red-500/40 hover:border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.15)] hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]"
                    : isResidencial
                    ? "border-[#FF8C00]/40 hover:border-[#FF8C00] shadow-[0_0_20px_rgba(255,140,0,0.15)] hover:shadow-[0_0_30px_rgba(255,140,0,0.3)]"
                    : "border-[#262626]/80 hover:border-[#FF8C00]/50 hover:shadow-[0_10px_35px_rgba(255,140,0,0.15)]"
                }`}
              >
                {/* Optimized Service Image */}
                <div className="relative h-56 overflow-hidden bg-black/60">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1461088945293-0c17689e48ac?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/30 to-transparent" />
                  
                  {/* Float Icon Badge */}
                  <div className={`absolute top-4 left-4 p-2.5 rounded-xl backdrop-blur-md border border-white/10 shadow-md transition-colors duration-300 ${
                    isEmergency
                      ? "bg-red-950/90 text-red-400 group-hover:bg-red-600 group-hover:text-white"
                      : isResidencial
                      ? "bg-[#2A1600]/90 text-[#FF8C00] group-hover:bg-[#FF8C00] group-hover:text-black"
                      : "bg-[#0A0A0A]/90 text-[#FF8C00] group-hover:bg-[#FF8C00] group-hover:text-black"
                  }`}>
                    <IconComponent name={service.iconName} className="w-5 h-5" />
                  </div>

                  {/* Hot Badges */}
                  {isEmergency && (
                    <div className="absolute top-4 right-4 bg-red-600 text-white font-display font-black text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full animate-pulse shadow-md">
                      🚨 Plantão 24h
                    </div>
                  )}
                  {isResidencial && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] text-black font-display font-black text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md">
                      ★ Mais Procurado
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className={`font-display font-medium text-xs tracking-wider uppercase block ${
                      isEmergency ? "text-red-400" : "text-[#FF8C00]"
                    }`}>
                      {service.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-lg text-white tracking-tight group-hover:text-[#FFD700] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 font-sans text-xs sm:text-sm leading-relaxed">
                      {service.description}
                    </p>

                    {/* Bullet Benefits list */}
                    <ul className="space-y-1.5 pt-3 border-t border-[#262626] font-sans text-xs text-gray-300">
                      {service.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <ArrowRight className={`w-3 h-3 shrink-0 mt-0.5 ${
                            isEmergency ? "text-red-400" : "text-[#FF8C00]"
                          }`} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Conversion Button */}
                  <button
                    onClick={() => handleCtaClick(service.title)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 font-display font-bold text-xs sm:text-sm rounded-xl transition-all duration-300 focus:outline-none bg-gradient-to-r from-[#FF8C00] to-[#FFD700] hover:from-[#FFA500] hover:to-[#FF8C00] text-black shadow-[0_0_15px_rgba(255,140,0,0.3)] hover:scale-102 active:scale-98"
                  >
                    <Phone className="w-4 h-4 fill-current shrink-0" />
                    <span>{service.ctaText}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Fast CTA Block - High Highlight Emergency Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#150305] border border-red-900/60 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-md"
        >
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-red-600/5 rounded-full blur-2xl" />
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-red-600/5 rounded-full blur-2xl" />
          
          <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 max-w-2xl">
            <div className="p-3 rounded-full bg-red-600/10 border border-red-500/30 text-red-500">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                Pane Elétrica ou Curto-Circuito?
              </h3>
              <p className="font-sans text-sm sm:text-base text-gray-300 font-semibold">
                Atendimento emergencial de plantão 24h com resposta rápida em Araraquara.
              </p>
            </div>
          </div>
          
          <a
            href="https://api.whatsapp.com/send/?phone=5516997796232&text=URGENTE:%20Preciso%20de%20atendimento%20elétrico%20emergencial."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] hover:from-[#FFA500] hover:to-[#FF8C00] text-black font-display font-bold text-base rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(255,140,0,0.3)] hover:scale-102 active:scale-98 relative z-10"
          >
            <span>🚨 Chamar Eletricista 24h</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
