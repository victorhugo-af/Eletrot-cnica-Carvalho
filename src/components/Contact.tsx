import React from "react";
import { Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5516997796232&text=Olá! Gostaria de solicitar um orçamento rápido pelo WhatsApp.";
  const phoneUrl = "tel:+5516997796232";
  const mapsUrl = "https://maps.app.goo.gl/35TRzd78tUbfQGLq9";

  return (
    <section id="contato" className="py-20 bg-[#0A0A0A] relative overflow-hidden border-t border-[#1F1F1F]">
      {/* Glow highlight */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
            ATENDIMENTO IMEDIATO
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-2">
            Entre em Contato Agora
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-gray-400 font-sans text-sm sm:text-base max-w-xl mx-auto">
            Sem burocracia ou formulários lentos. Fale diretamente pelo WhatsApp ou ligue para resolver sua emergência imediatamente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Direct Actions Column - Left (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              {/* WhatsApp Premium CTA Block */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 rounded-2xl bg-[#0F0F0F] border-2 border-[#25D366]/40 hover:border-[#25D366] transition-all duration-300 shadow-[0_4px_25px_rgba(37,211,102,0.05)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.15)] group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-[#25D366]/10 rounded-xl text-[#25D366] group-hover:scale-105 transition-transform shrink-0">
                    <Phone className="w-6 h-6 fill-current" />
                  </div>
                  <div className="space-y-0.5 text-left font-sans">
                    <p className="text-[10px] text-[#25D366] font-bold uppercase tracking-wider">Canal Principal • Resposta Rápida</p>
                    <h3 className="text-white font-extrabold text-lg sm:text-xl">Conversar no WhatsApp</h3>
                    <p className="text-xs text-gray-400">Solicite seu orçamento sem compromisso em menos de 5 minutos.</p>
                  </div>
                </div>
              </a>

              {/* Direct Call Phone Block */}
              <a
                href={phoneUrl}
                className="block p-6 rounded-2xl bg-[#0F0F0F] border border-[#1F1F1F] hover:border-[#FF8C00]/40 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-[#FF8C00]/10 rounded-xl text-[#FF8C00] group-hover:scale-105 transition-transform shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="space-y-0.5 text-left font-sans">
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Atendimento Telefônico Direto</p>
                    <h3 className="text-white font-bold text-lg sm:text-xl">(16) 99779-6232</h3>
                    <p className="text-xs text-gray-400">Clique para ligar a qualquer momento para plantão ou emergências.</p>
                  </div>
                </div>
              </a>

              {/* Physical Address & Plus Code */}
              <div className="p-6 rounded-2xl bg-[#0F0F0F] border border-[#1F1F1F] space-y-3">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-900 rounded-xl text-gray-400 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 font-sans text-xs sm:text-sm text-left">
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Área de Cobertura e Sede</p>
                    <p className="text-gray-200 font-medium leading-relaxed">
                      Av. Octaviano de Arruda Campos, 979 - Vila Cidade Industrial, Araraquara - SP, 14810-227
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono">
                      Plus Code: <strong className="text-gray-300">6RFW+PR</strong>
                    </p>
                  </div>
                </div>
              </div>

              {/* Availability Hours Badge */}
              <div className="p-4 rounded-xl bg-red-950/10 border border-red-500/20 flex items-center gap-3">
                <Clock className="w-5 h-5 text-red-400 shrink-0" />
                <p className="font-sans text-xs sm:text-sm text-gray-300 font-medium">
                  <strong>Plantão de Emergência 24 Horas</strong> ativo em Araraquara e Região.
                </p>
              </div>

            </div>
          </div>

          {/* Interactive Google Map - Right (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="rounded-2xl overflow-hidden border border-[#1F1F1F] hover:border-[#FF8C00]/30 transition-all duration-300 h-full min-h-[300px] shadow-2xl bg-[#0F0F0F] relative flex flex-col justify-between">
              <div className="flex-grow">
                <iframe
                  title="Localização Eletrotécnica Carvalho"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3698.5312788572183!2d-48.1633519!3d-21.7918388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b8f15d2a0ab6e5%3A0xa6cf0e3fb9bc2b8d!2sAv.%20Octaviano%20de%20Arruda%20Campos%2C%20979%20-%20Vila%20Cidade%20Industrial%2C%20Araraquara%20-%20SP%2C%2014810-227!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "260px" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-4 bg-black/40 border-t border-[#1F1F1F] flex items-center justify-between gap-4">
                <span className="font-sans text-xs text-gray-400">Localizada na Vila Cidade Industrial, Araraquara - SP</span>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#FF8C00] hover:text-[#FFD700] font-bold font-display transition-colors shrink-0"
                >
                  <span>Abrir no GPS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
