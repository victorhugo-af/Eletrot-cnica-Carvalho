import { Service, Project, Testimonial, Award } from "./types";

export const SERVICES: Service[] = [
  {
    id: "emergencia",
    title: "Atendimento de Emergência",
    subtitle: "Plantão técnico 24h",
    description: "Detecção e resolução rápida de curtos-circuitos, quedas de energia e disjuntores desarmando, restabelecendo sua segurança imediatamente.",
    iconName: "AlertTriangle",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Chegada rápida no local",
      "Resolução segura no mesmo dia",
      "Equipamento profissional de diagnóstico",
      "Atendimento inclusive em feriados"
    ],
    ctaText: "Preciso de atendimento urgente"
  },
  {
    id: "residencial",
    title: "Instalação Residencial",
    subtitle: "Segurança total para sua casa",
    description: "Instalações elétricas residenciais completas, substituição de fiação, iluminação moderna e adequação de tomadas conforme a norma NBR 5410.",
    iconName: "Home",
    image: "/quadro-residencial-alto-padrao-qgd.jpg",
    benefits: [
      "Prevenção ativa contra choques (IDR)",
      "Projetos de iluminação decorativa em LED",
      "Infraestrutura dedicada para ar-condicionado",
      "Garantia estendida de instalação"
    ],
    ctaText: "Preciso de um eletricista"
  },
  {
    id: "comercial",
    title: "Elétrica Comercial",
    subtitle: "Seu negócio sem interrupções",
    description: "Adequação de circuitos comerciais, infraestrutura para computadores, ar-condicionado e iluminação eficiente para evitar perdas financeiras.",
    iconName: "Briefcase",
    image: "/barramento-de-cobre.jpg",
    benefits: [
      "Evite paradas no faturamento",
      "Manutenção preventiva fora do expediente",
      "Equilíbrio de cargas para economizar energia",
      "Adequação rápida às exigências do bombeiro"
    ],
    ctaText: "Solicitar visita técnica"
  },
  {
    id: "industrial",
    title: "Instalação Industrial",
    subtitle: "Força e alta potência",
    description: "Projetos de infraestrutura industrial, instalação de perfilados, comando de motores elétricos e chaves de partida com alta segurança.",
    iconName: "Factory",
    image: "/automacao-e-montagem.jpg",
    benefits: [
      "Fiação reforçada sob rígidas normas técnicas",
      "Montagem de quadros de comando dedicados",
      "Redução de perdas térmicas e elétricas",
      "Suporte imediato para novas máquinas"
    ],
    ctaText: "Solicitar orçamento industrial"
  },
  {
    id: "spda",
    title: "SPDA e Para-Raios",
    subtitle: "Proteção contra descargas",
    description: "Adequação, vistoria técnica e projetos de sistemas de proteção contra raios para manter sua estrutura física protegida sob a norma NBR 5419.",
    iconName: "ShieldAlert",
    image: "/aterramento-dps-spda.jpg",
    benefits: [
      "Instalação de DPS CLAMPER / WEG",
      "Medição precisa com terrômetro calibrado",
      "Adequação ágil de para-raios prediais",
      "Emissão de laudo técnico com TRT"
    ],
    ctaText: "Quero proteger meu imóvel"
  },
  {
    id: "laudos",
    title: "Laudos e Termografia",
    subtitle: "Prevenção ativa de falhas",
    description: "Vistoria especializada e varredura infravermelha de alta precisão para identificar sobrecargas sem interromper a operação da sua empresa.",
    iconName: "Activity",
    image: "/medicao-de-resistencia-spda.jpg",
    benefits: [
      "Termografia ativa sem desligamento",
      "Identificação precoce de pontos de calor",
      "Laudo de conformidade técnica para AVCB",
      "Documento aceito por seguradoras"
    ],
    ctaText: "Solicitar laudo elétrico"
  },
  {
    id: "quadros-eletricos",
    title: "Quadros Elétricos",
    subtitle: "Organização e montagem",
    description: "Montagem, reforma e organização total de quadros de disjuntores, eliminando riscos de curto e fiações soltas.",
    iconName: "Cpu",
    image: "/auditorio-com-socket-tester-pro.jpg",
    benefits: [
      "Circuitos identificados e anilhados",
      "Organização impecável em canaletas",
      "Instalação de dispositivos anti-surtos",
      "Aperto correto com torquímetro"
    ],
    ctaText: "Reformar meu quadro elétrico"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "case-1",
    title: "Quadro Residencial de Alto Padrão (QGD)",
    category: "Montagem & Organização",
    description: "Reforma total e organização de painel residencial em condomínio fechado com dispositivos de segurança.",
    location: "Condomínio Damha, Araraquara - SP",
    year: "2026",
    image: "/quadro-residencial-alto-padrao-qgd.jpg",
    problem: "Quadro antigo superaquecendo, fiação solta e sem nenhuma identificação, gerando curtos-circuitos frequentes na residência.",
    solution: "Substituição completa do quadro elétrico, organização da fiação em canaletas, crimpagem de terminais e inserção de IDR e DPS CLAMPER.",
    result: "Eliminação total de quedas de energia, segurança contra choques elétricos e painel 100% identificado para futuras manutenções.",
    details: [
      "Fiação organizada seguindo a NBR 5410",
      "Proteção contra curtos e fugas de energia",
      "Identificação completa de circuitos"
    ]
  },
  {
    id: "case-2",
    title: "Medição de Resistência de SPDA",
    category: "Engenharia & Proteção",
    description: "Laudo técnico de aterramento predial com medição precisa e adequação de malha de proteção.",
    location: "Vila Xavier, Araraquara - SP",
    year: "2026",
    image: "/medicao-de-resistencia-spda.jpg",
    problem: "Prédio comercial correndo risco de autuação do Corpo de Bombeiros devido ao SPDA desatualizado e sem laudo.",
    solution: "Inspeção completa, medição de resistência com terrômetro digital calibrado e adequação física das conexões de aterramento.",
    result: "Laudo técnico com TRT emitido em tempo recorde, aprovação imediata do AVCB e proteção real contra raios.",
    details: [
      "Medição precisa de resistência de malhas",
      "Laudo técnico detalhado sob a norma NBR 5419",
      "TRT assinado por responsável técnico"
    ]
  },
  {
    id: "case-3",
    title: "Barramentos de Cobre e Anilhas",
    category: "Elétrica Comercial",
    description: "Montagem e balanceamento de painel de distribuição comercial para loja de grande porte.",
    location: "Centro, Araraquara - SP",
    year: "2026",
    image: "/barramento-de-cobre.jpg",
    problem: "Sobrecarga crônica nas fases elétricas, resultando em quedas repentinas de energia em pleno horário de pico da loja.",
    solution: "Montagem de painel estruturado em barramentos de cobre maciço, balanceamento de cargas e anilhamento individual de todos os cabos.",
    result: "Estabilidade total da rede elétrica comercial, zero quedas de energia e facilidade extrema de identificação de circuitos.",
    details: [
      "Circuitos anilhados para rápida manutenção",
      "Aperto com torquímetro contra pontos de calor",
      "Terminais crimpados de alta confiabilidade"
    ]
  },
  {
    id: "case-4",
    title: "Auditoria com Socket Tester Pro",
    category: "Laudo & Prevenção",
    description: "Inspeção e correção preventiva de redes de tomadas em anfiteatro universitário.",
    location: "Jardim Universal, Araraquara - SP",
    year: "2026",
    image: "/auditorio-com-socket-tester-pro.jpg",
    problem: "Alunos relatando choques leves ao plugar notebooks nas tomadas, além de queima recorrente de carregadores.",
    solution: "Varredura ativa utilizando Socket Tester Pro de alta precisão, detectando fases invertidas e ausência de aterramento funcional.",
    result: "Correção imediata das inversões, ativação correta do condutor terra e segurança restabelecida para centenas de usuários.",
    details: [
      "Testes eletrônicos de proteção anti-choques",
      "Varredura em tempo real de fase, neutro e terra",
      "Correção rápida de conexões invertidas"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Carlos Eduardo Silva",
    role: "Morador de Residência",
    comment: "Minha casa ficou totalmente sem energia durante a noite após um forte estouro no quadro. Chamei o plantão e o atendimento foi impressionante: o Rodrigo chegou em menos de 30 minutos, localizou o curto no disjuntor e resolveu tudo com total segurança no mesmo dia. Excelente profissional!",
    rating: 5,
    date: "Março, 2026",
    sourceUrl: "https://maps.app.goo.gl/JhV7dKLSXiWgd91q9",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    verified: true
  },
  {
    id: "test-2",
    name: "Amanda Mendes",
    role: "Síndica de Condomínio",
    comment: "Estávamos correndo risco de multa com o SPDA do condomínio reprovado na vistoria anterior. O Rodrigo fez a adequação física, realizou os testes de resistência com aparelhos calibrados e entregou o laudo completo com TRT super rápido. Resolveu nosso problema com o AVCB sem dor de cabeça.",
    rating: 5,
    date: "Abril, 2026",
    sourceUrl: "https://maps.app.goo.gl/Bk2YVzVsYGmbnJRf9",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    verified: true
  },
  {
    id: "test-3",
    name: "Ricardo Fonseca",
    role: "Diretor Comercial",
    comment: "Nossa loja sofria com disjuntores desarmando no pico do calor por sobrecarga no ar-condicionado. O Rodrigo reorganizou o quadro elétrico com barramentos de cobre, equilibrou as cargas elétricas e resolveu o problema em definitivo, trabalhando fora do expediente para não atrapalhar nossas vendas.",
    rating: 5,
    date: "Janeiro, 2026",
    sourceUrl: "https://maps.app.goo.gl/kiDZTaYQmgTAQGCe6",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    verified: true
  },
  {
    id: "test-4",
    name: "Fernanda Costa",
    role: "Arquiteta e Decoradora",
    comment: "Como arquiteta, prezo pelo capricho máximo. O Rodrigo executou todo o projeto de iluminação em LED decorativo com perfeição absoluta. O quadro elétrico ficou extremamente limpo, com cabos anilhados e organizados. Sem contar a limpeza impecável do local após o término do serviço.",
    rating: 5,
    date: "Fevereiro, 2026",
    sourceUrl: "https://maps.app.goo.gl/At3ydE49dhcHpeP98"
  }
];

export const AWARDS: Award[] = [
  {
    id: "award-1",
    title: "Segurança Elétrica Destaque",
    organization: "Qualidade Regional",
    year: "2025",
    description: "Reconhecimento pelo rigor técnico e ausência de acidentes em SPDA e instalações residenciais."
  },
  {
    id: "award-2",
    title: "Excelência em Atendimento Emergencial",
    organization: "Associação Comercial",
    year: "2024",
    description: "Menor tempo de resposta e resolutividade em panes urgentes em Araraquara."
  }
];

export const HERO_CAROUSEL_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    caption: "Instalações de alto padrão com segurança certificada."
  },
  {
    url: "https://images.unsplash.com/photo-1461088945293-0c17689e48ac?auto=format&fit=crop&w=1200&q=80",
    caption: "Aterramento e Sistemas contra Raios (SPDA) conforme normas."
  },
  {
    url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    caption: "Inspeção térmica preventiva por infravermelho e laudos com TRT."
  },
  {
    url: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=1200&q=80",
    caption: "Montagem de quadros de comandos e soluções de automação sob medida."
  }
];
