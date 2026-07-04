import { motion } from "motion/react";
import { ShieldCheck, Award, Zap, HeartHandshake } from "lucide-react";

export default function AboutUs() {
  const metrics = [
    { value: "262+", label: "Avaliações 5 estrelas" },
    { value: "1.200+", label: "Serviços realizados" },
    { value: "5+", label: "Anos de experiência" },
    { value: "100%", label: "Garantia técnica" },
  ];

  const values = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#FF8C00]" />,
      title: "Segurança Rigorosa",
      description: "Serviços sob normas NBR 5410 e NR10 para proteção total da sua família ou negócio."
    },
    {
      icon: <Award className="w-6 h-6 text-[#FF8C00]" />,
      title: "Rigor Técnico & TRT",
      description: "Responsabilidade oficial com CRT/CFT nº 32628233843 e emissão de TRT rápida."
    },
    {
      icon: <Zap className="w-6 h-6 text-[#FF8C00]" />,
      title: "Prontidão Emergencial",
      description: "Atendimento expresso 24h para resolver panes, curtos ou desarmes urgentes."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#FF8C00]" />,
      title: "Transparência Total",
      description: "Preço justo, orçamento claro por escrito e sem qualquer surpresa desagradável."
    },
  ];

  return (
    <section id="sobre" className="py-16 bg-[#0A0A0A] relative overflow-hidden border-t border-[#1F1F1F]">
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF8C00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Grid Column - Left side */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square max-w-sm mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-[#262626]/80 bg-gradient-to-br from-[#121212] to-[#1A1A1A] p-1 shadow-xl"
            >
              {/* Image showing professional engineer/electrician setup */}
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80"
                  alt="Equipe Eletrotécnica Carvalho executando instalação segura"
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                {/* Embedded dynamic badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#0A0A0A]/90 backdrop-blur-md border border-[#FF8C00]/30 shadow-md">
                  <p className="font-display font-bold text-base text-[#FF8C00] flex items-center gap-2">
                    <Zap className="w-4 h-4 fill-current" />
                    Aberto 24 Horas
                  </p>
                  <p className="font-sans text-[11px] text-gray-300 mt-0.5">
                    Pronto atendimento para curtos, panes e fiações aquecidas em toda a grande Araraquara.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Metrics Counter Grid */}
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((metric, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-4 rounded-xl bg-gradient-to-br from-[#121212] to-[#0F0F0F] border border-[#1F1F1F] text-center shadow-sm"
                >
                  <p className="font-display font-extrabold text-2xl text-white bg-gradient-to-r from-white to-[#FF8C00] bg-clip-text text-transparent">
                    {metric.value}
                  </p>
                  <p className="font-sans text-[11px] text-gray-400 mt-0.5 font-medium">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Text Content Column - Right side */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="font-display font-bold text-xs tracking-widest text-[#FF8C00] uppercase block">
                CONFIANÇA E ENGENHARIA
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-none">
                Quem Somos
              </h2>
              <div className="h-1 w-16 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] rounded-full" />
            </div>

            <div className="font-sans text-gray-300 space-y-4 text-sm sm:text-base leading-relaxed">
              <p>
                Oferecemos soluções de alta qualidade em elétrica sob a responsabilidade de Rodrigo Carvalho (<span className="text-[#FF8C00] font-mono font-bold text-sm">CRT/CFT 32628233843</span>), com foco total na segurança, agilidade e conformidade com as normas NBR 5410 e NBR 5419.
              </p>
            </div>

            {/* Diferenciais da Empresa */}
            <div className="space-y-3 pt-3">
              <h3 className="font-display font-bold text-xs sm:text-sm text-white uppercase tracking-wider text-[#FF8C00]">Nossos Diferenciais:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Atendimento rápido",
                  "Profissionais qualificados",
                  "Garantia de serviço",
                  "Orçamento sem compromisso",
                  "Atendimento residencial, comercial e industrial"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-200 font-sans text-xs sm:text-sm font-semibold">
                    <span className="text-[#FF8C00] font-bold text-base shrink-0">✔</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sub-grid of values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#1F1F1F]">
              {values.map((v, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex-shrink-0 p-2 rounded-lg bg-[#FF8C00]/10 border border-[#FF8C00]/20 h-fit">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xs sm:text-sm text-white">{v.title}</h3>
                    <p className="font-sans text-[11px] text-gray-400 mt-0.5 leading-normal">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
