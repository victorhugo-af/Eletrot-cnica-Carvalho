import React from "react";
import { MapPin, ShieldCheck, Zap } from "lucide-react";

export default function LocalSEO() {
  const cities = [
    "Araraquara",
    "Américo Brasiliense",
    "Matão",
    "Ibaté",
    "Rincão",
    "Santa Lúcia",
    "Boa Esperança do Sul",
    "Motuca",
    "Nova Europa",
    "Gavião Peixoto"
  ];

  return (
    <section id="cobertura" className="py-14 bg-[#070707] border-t border-[#1F1F1F] relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-72 h-72 bg-[#FF8C00]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Visual Title */}
        <div className="mb-8 text-left max-w-3xl">
          <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
            ÁREA DE ATENDIMENTO REGIONAL
          </span>
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight mt-2">
            Eletricista de Plantão em Araraquara e Região
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mt-2" />
        </div>

        {/* SEO Text Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 font-sans text-xs sm:text-sm text-gray-400 space-y-3.5 leading-relaxed text-justify">
            <p>
              A <strong className="text-white">Eletrotécnica Carvalho</strong> oferece segurança e agilidade em serviços elétricos em Araraquara e região. Com estrutura completa de plantão emergencial, atuamos rapidamente na correção de curto-circuito, panes repentinas e adequação de fiações elétricas perigosas, prevenindo sinistros e protegendo seu patrimônio.
            </p>
            <p>
              Liderada por <strong className="text-white">Rodrigo Carvalho</strong>, técnico credenciado CFT/CRT, nossa equipe realiza montagem de quadros elétricos, projetos luminotécnicos e instalações seguindo estritamente a norma <strong className="text-white">NBR 5410</strong>. Realizamos a instalação de dispositivos de proteção contra choques (IDR) e surtos de tensão (DPS), garantindo segurança técnica.
            </p>
            <p>
              Garantimos pronto deslocamento para residências, condomínios e estabelecimentos comerciais na região de <span className="text-[#FF8C00] font-medium">Araraquara, Américo Brasiliense, Matão, Ibaté, Rincão, Santa Lúcia, Boa Esperança do Sul, Motuca, Nova Europa e Gavião Peixoto</span>. Seja para sanar fiações superaquecidas, disjuntores desarmando frequentemente, ou para laudos de aterramento (SPDA) com emissão de TRT, conte com atendimento profissional e imediato.
            </p>
          </div>

          {/* Cities Tags Bento Box */}
          <div className="lg:col-span-4 p-5 rounded-2xl bg-[#0A0A0A] border border-[#1F1F1F] space-y-4">
            <div>
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF8C00]" />
                <span>Cidades Atendidas</span>
              </h4>
              <p className="font-sans text-[11px] text-gray-500 mt-1">Cobertura em Araraquara e cidades vizinhas:</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cities.map((city, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-[#111] hover:bg-[#FF8C00]/10 border border-[#222] hover:border-[#FF8C00]/30 text-[11px] text-gray-300 font-medium transition-all duration-300 flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-[#FF8C00]" />
                  {city}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-[#1F1F1F] flex items-center gap-2 text-[11px] text-gray-400">
              <Zap className="w-4 h-4 text-[#FF8C00] shrink-0" />
              <span>Atendimento imediato e equipe ágil em Araraquara.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
