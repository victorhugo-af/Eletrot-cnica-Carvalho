import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, Phone } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "Quanto custa o serviço?",
      answer: "O valor é calculado de forma justa com base na complexidade do problema e materiais necessários. Sempre fornecemos um orçamento transparente por escrito antes de iniciar qualquer execução."
    },
    {
      question: "Vocês fazem orçamento sem compromisso?",
      answer: "Sim! Você pode solicitar um orçamento de forma 100% gratuita via WhatsApp. Basta nos enviar uma breve descrição ou fotos do que precisa ser feito para receber uma estimativa rápida."
    },
    {
      question: "O serviço tem garantia?",
      answer: "Com certeza. Todos os nossos serviços acompanham garantia técnica formalizada por escrito, assegurando o cumprimento integral das normas técnicas de segurança NBR 5410."
    },
    {
      question: "Vocês emitem nota fiscal?",
      answer: "Sim. Emitimos Nota Fiscal de prestação de serviços (NFe) para todos os atendimentos, sejam eles residenciais, comerciais, industriais ou para condomínios."
    },
    {
      question: "Atendem casos de emergência?",
      answer: "Sim! Possuímos um plantão emergencial de eletricista 24h em Araraquara e região para solucionar panes imediatas, curtos-circuitos e disjuntores desarmando a qualquer hora."
    },
    {
      question: "Qual o horário de atendimento?",
      answer: "Para serviços planejados (reformas, projetos, laudos, SPDA), atendemos em horário comercial. Para panes, curtos-circuitos e emergências elétricas, nosso plantão funciona 24 horas por dia."
    },
    {
      question: "Atendem empresas e condomínios?",
      answer: "Sim. Realizamos manutenção comercial e industrial, adequações elétricas completas, adequação do SPDA e emissão de laudos de conformidade técnica exigidos pelo Corpo de Bombeiros (AVCB) com assinatura de TRT."
    },
    {
      question: "Quanto tempo demora para o técnico chegar?",
      answer: "Para chamados de emergência em Araraquara, nosso tempo médio de deslocamento e chegada ao local é de aproximadamente 30 a 45 minutos."
    }
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#0A0A0A] relative overflow-hidden border-t border-[#1F1F1F]">
      {/* Background ambient lighting */}
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-[#FF8C00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
            DÚVIDAS FREQUENTES
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-2">
            Perguntas Frequentes
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full mx-auto mt-3 mb-4" />
          <p className="text-gray-400 font-sans text-sm sm:text-base max-w-xl mx-auto">
            Esclareça suas principais dúvidas sobre nossos prazos, preços, garantias e formas de atendimento.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#111] border-[#FF8C00]/40 shadow-[0_0_15px_rgba(255,140,0,0.05)]"
                    : "bg-[#0F0F0F] border-[#1F1F1F] hover:border-[#FF8C00]/20"
                }`}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm sm:text-base text-white focus:outline-none gap-4"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? "text-[#FF8C00]" : "text-gray-500"}`} />
                    <span>{item.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-[#FF8C00]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-[#1F1F1F]/50 font-sans text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick bottom callout to WhatsApp */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-gradient-to-r from-[#141414] to-[#0A0A0A] border border-[#1F1F1F]">
          <p className="font-sans text-sm text-gray-300">
            Ainda tem alguma dúvida ou precisa de suporte agora?
          </p>
          <a
            href="https://api.whatsapp.com/send/?phone=5516997796232&text=Olá! Estive lendo o FAQ no site e gostaria de tirar uma dúvida sobre serviços elétricos."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] hover:from-[#FFA500] hover:to-[#FF8C00] text-black font-display font-extrabold text-sm rounded-xl transition-all duration-300 shadow-md hover:scale-102"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Falar com o Rodrigo agora</span>
          </a>
        </div>

      </div>
    </section>
  );
}
