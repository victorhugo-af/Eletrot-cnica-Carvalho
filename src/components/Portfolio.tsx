import React from "react";
import { motion } from "motion/react";
import { PROJECTS, AWARDS } from "../data";
import { Calendar, MapPin, Trophy, Award, Zap, HelpCircle, CheckCircle } from "lucide-react";

export default function Portfolio() {

  return (
    <section id="portfolio" className="py-16 bg-[#0A0A0A] relative overflow-hidden">
      {/* Absolute ambient lights */}
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-[#FF8C00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
            PROVAS DE EXECUÇÃO TÉCNICA
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight mt-2">
            1.200+ Serviços Executados com Excelência
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-gray-400 font-sans text-sm sm:text-base">
            Veja alguns trabalhos reais realizados por nossa equipe.
          </p>
        </div>

        {/* Asymmetrical Gallery of Case Studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {PROJECTS.map((project, idx) => {
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col bg-[#0F0F0F] rounded-2xl overflow-hidden border border-[#1F1F1F] hover:border-[#FF8C00]/30 shadow-2xl hover:shadow-[0_8px_30px_rgba(255,140,0,0.05)] transition-all duration-300"
              >
                {/* Image Container with zoom */}
                <div className="relative aspect-video overflow-hidden bg-black/60">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1461088945293-0c17689e48ac?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
                  
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-[#FF8C00]/30 font-display font-bold text-[10px] text-[#FFA500] uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                {/* Case Study Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    
                    {/* Meta markers */}
                    <div className="flex flex-wrap items-center gap-4 font-sans text-xs text-gray-400 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#FF8C00]" />
                        {project.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#FF8C00]" />
                        Ano: {project.year}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug group-hover:text-[#FF8C00] transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="font-sans text-sm text-gray-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Problem -> Solution -> Result Display */}
                    {project.problem && project.solution && project.result && (
                      <div className="space-y-2.5 pt-3 border-t border-[#1F1F1F] text-xs font-sans">
                        <div className="flex flex-col gap-0.5 bg-red-950/20 border-l-2 border-red-500/50 p-2.5 rounded-r-lg">
                          <span className="font-bold uppercase tracking-wider text-red-400">⚠️ Problema:</span>
                          <span className="text-gray-300">{project.problem}</span>
                        </div>
                        <div className="flex flex-col gap-0.5 bg-[#141414] border-l-2 border-[#FF8C00] p-2.5 rounded-r-lg">
                          <span className="font-bold uppercase tracking-wider text-[#FF8C00]">🔧 Solução:</span>
                          <span className="text-gray-300">{project.solution}</span>
                        </div>
                        <div className="flex flex-col gap-0.5 bg-green-950/20 border-l-2 border-green-500/50 p-2.5 rounded-r-lg">
                          <span className="font-bold uppercase tracking-wider text-green-400">✅ Resultado:</span>
                          <span className="text-gray-300 font-semibold">{project.result}</span>
                        </div>
                      </div>
                    )}

                    {/* Executed Tasks List */}
                    <div className="space-y-2 pt-4 border-t border-[#1F1F1F]">
                      <p className="font-display font-bold text-xs text-white uppercase tracking-wider">
                        Escopo Técnico Executado:
                      </p>
                      <ul className="space-y-1.5 font-sans text-xs text-gray-300">
                        {project.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2.5">
                            <CheckCircle className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Inline CTA */}
                  <div className="pt-4">
                    <a
                      href={`https://api.whatsapp.com/send/?phone=5516997796232&text=Olá! Estive vendo o projeto "${project.title}" no seu site e gostaria de solicitar um orçamento similar.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-[#FF8C00] hover:text-[#FFD700] transition-colors duration-200 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Solicitar projeto semelhante</span>
                      <Zap className="w-4 h-4 fill-current" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Why Choose Us sub-section (Diferenciais) */}
        <div className="pt-12 border-t border-[#1F1F1F]">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="font-display font-bold text-xs text-[#FF8C00] tracking-widest uppercase block">
              COMPROMISSO E QUALIDADE
            </span>
            <h3 className="font-display font-extrabold text-2xl text-white tracking-tight mt-2">
              Por que escolher a Carvalho?
            </h3>
            <div className="h-1 w-12 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mx-auto mt-2" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-4 rounded-xl bg-gradient-to-br from-[#0F0F0F] to-[#121212] border border-[#1F1F1F] flex items-start gap-3 hover:border-[#FF8C00]/30 transition-all duration-300 shadow-md"
            >
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 shrink-0">
                <span className="text-base font-black">✔</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Atendimento 24 horas</h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">Pronto atendimento de urgência para panes, curtos ou desarmes.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="p-4 rounded-xl bg-gradient-to-br from-[#0F0F0F] to-[#121212] border border-[#1F1F1F] flex items-start gap-3 hover:border-[#FF8C00]/30 transition-all duration-300 shadow-md"
            >
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 shrink-0">
                <span className="text-base font-black">✔</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Orçamento gratuito</h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">Sem taxas de visita surpresa. Solicite seu orçamento de forma clara.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="p-4 rounded-xl bg-gradient-to-br from-[#0F0F0F] to-[#121212] border border-[#1F1F1F] flex items-start gap-3 hover:border-[#FF8C00]/30 transition-all duration-300 shadow-md"
            >
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 shrink-0">
                <span className="text-base font-black">✔</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Garantia por escrito</h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">Segurança e compromisso com o serviço prestado.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="p-4 rounded-xl bg-gradient-to-br from-[#0F0F0F] to-[#121212] border border-[#1F1F1F] flex items-start gap-3 hover:border-[#FF8C00]/30 transition-all duration-300 shadow-md"
            >
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 shrink-0">
                <span className="text-base font-black">✔</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Responsável técnico</h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">Supervisão técnica qualificada por Rodrigo Carvalho (CRT/CFT).</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="p-4 rounded-xl bg-gradient-to-br from-[#0F0F0F] to-[#121212] border border-[#1F1F1F] flex items-start gap-3 hover:border-[#FF8C00]/30 transition-all duration-300 shadow-md"
            >
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 shrink-0">
                <span className="text-base font-black">✔</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Materiais certificados</h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">Apenas componentes certificados pelo INMETRO das melhores marcas.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="p-4 rounded-xl bg-gradient-to-br from-[#0F0F0F] to-[#121212] border border-[#1F1F1F] flex items-start gap-3 hover:border-[#FF8C00]/30 transition-all duration-300 shadow-md"
            >
              <div className="p-2 bg-green-500/10 rounded-lg border border-green-500/20 text-green-400 shrink-0">
                <span className="text-base font-black">✔</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Atendimento rápido</h4>
                <p className="font-sans text-xs text-gray-400 mt-0.5">Envio imediato de orçamento via WhatsApp e agendamento célere.</p>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
