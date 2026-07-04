import { Zap, Instagram, Facebook, Youtube, MapPin, Phone, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "WhatsApp",
      icon: <Phone className="w-5 h-5 fill-current" />,
      href: "https://api.whatsapp.com/send/?phone=5516997796232&text&type=phone_number&app_absent=0&utm_source=ig",
      colorClass: "hover:text-[#25D366] hover:border-[#25D366]"
    },
    {
      name: "Instagram",
      icon: <Instagram className="w-5 h-5" />,
      href: "https://www.instagram.com/eletrotecnica_carvalho/",
      colorClass: "hover:text-[#E1306C] hover:border-[#E1306C]"
    },
    {
      name: "YouTube",
      icon: <Youtube className="w-5 h-5" />,
      href: "https://www.youtube.com/@eletrotecnicacarvalho/videos",
      colorClass: "hover:text-[#FF0000] hover:border-[#FF0000]"
    },
    {
      name: "Facebook",
      icon: <Facebook className="w-5 h-5 fill-current" />,
      href: "https://www.facebook.com/profile.php?id=61565227951817&ref=PROFILE_EDIT_xav_ig_profile_page_web#",
      colorClass: "hover:text-[#1877F2] hover:border-[#1877F2]"
    },
    {
      name: "Google Maps",
      icon: <MapPin className="w-5 h-5" />,
      href: "https://maps.app.goo.gl/35TRzd78tUbfQGLq9",
      colorClass: "hover:text-[#4285F4] hover:border-[#4285F4]"
    }
  ];

  const quickLinks = [
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Nossos Serviços", href: "#servicos" },
    { label: "Projetos Realizados", href: "#portfolio" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Fale Conosco", href: "#contato" }
  ];

  const legalLinks = [
    { label: "Política de Privacidade", href: "#privacidade" },
    { label: "Termos de Uso", href: "#termos" }
  ];

  return (
    <footer id="main-footer" className="bg-[#050505] border-t border-[#1F1F1F] text-gray-400 font-sans pt-12 pb-6 relative z-10">
      
      {/* Decorative vertical divider lines inside footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-[#1A1A1A]">
          
          {/* Col 1: Brand & Credentials (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <a href="#inicio" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#FF8C00] to-[#FFD700] p-0.5 shadow-md">
                <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#FF8C00] fill-[#FFD700]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-none tracking-tight text-white">
                  Eletrotécnica
                </span>
                <span className="font-display font-medium text-xs leading-none tracking-widest text-[#FF8C00] mt-0.5">
                  CARVALHO
                </span>
              </div>
            </a>
            
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Serviços credenciados de eletricista 24 horas e engenharia elétrica para Araraquara e região paulista. Projetos, laudos de AVCB e plantão emergencial contra panes.
            </p>

            {/* Credential Block */}
            <div className="p-3 rounded-xl bg-black/50 border border-[#1F1F1F] space-y-1 max-w-sm">
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <Shield className="w-4 h-4 text-[#FF8C00]" />
                <span className="font-semibold">Responsabilidade Técnica:</span>
              </div>
              <div className="text-xs pl-6 space-y-0.5">
                <p className="text-white font-extrabold text-sm">Rodrigo Carvalho</p>
                <p className="text-gray-400 font-mono text-[11px]">CRT/CFT: 32628233843</p>
                <p className="text-gray-500 font-mono text-[11px]">CNPJ: 54.382.112/0001-85</p>
              </div>
            </div>
          </div>

          {/* Col 2: Contato & Horário (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider border-b border-[#1F1F1F] pb-1.5">
              Contato & Horário
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="space-y-1">
                <p className="text-gray-500 font-semibold uppercase text-[10px] tracking-wider">Telefone & WhatsApp:</p>
                <a href="tel:+5516997796232" className="text-white hover:text-[#FF8C00] font-bold block">(16) 99779-6232</a>
                <a href="https://api.whatsapp.com/send/?phone=5516997796232" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline font-bold block">✔ Chamar no WhatsApp</a>
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 font-semibold uppercase text-[10px] tracking-wider">E-mail Comercial:</p>
                <a href="mailto:contato@eletrotecnicacarvalho.com.br" className="text-white hover:text-[#FF8C00] block break-all">contato@eletrotecnicacarvalho.com.br</a>
              </div>
              <div className="space-y-1 pt-1">
                <p className="text-gray-500 font-semibold uppercase text-[10px] tracking-wider">Horário de Atendimento:</p>
                <p className="text-[#FF8C00] font-extrabold flex items-center gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  Atendimento 24h (Plantão)
                </p>
              </div>
            </div>
          </div>

          {/* Col 3: Localização & Áreas (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider border-b border-[#1F1F1F] pb-1.5">
              Localização
            </h4>
            <div className="space-y-2 text-xs">
              <div className="space-y-1">
                <p className="text-gray-500 font-semibold uppercase text-[10px] tracking-wider">Sede Principal:</p>
                <p className="text-white font-medium">Araraquara - SP</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-500 font-semibold uppercase text-[10px] tracking-wider">Áreas Atendidas:</p>
                <p className="text-gray-300 text-xs leading-relaxed">
                  Araraquara, Américo Brasiliense, Matão, Ibaté, Rincão, Santa Lúcia, Gavião Peixoto, Nova Europa e cidades vizinhas.
                </p>
              </div>
            </div>
          </div>

          {/* Col 4: Links rápidos & Mapa (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider border-b border-[#1F1F1F] pb-1.5">
              Links Rápidos & Mapa
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm mb-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-[#FF8C00] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Embedded map representation */}
            <div className="rounded-xl overflow-hidden border border-[#1F1F1F] relative group bg-[#0A0A0A]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59178.508544299865!2d-48.21639014605929!3d-21.785806651817757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b8f15be77cbf69%3A0x6b13970b777e44a4!2sAraraquara%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100" 
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(100%) contrast(120%)" }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Atendimento Eletrotécnica Carvalho Araraquara"
              />
            </div>
          </div>

        </div>

        {/* Bottom copyright and legal disclaimer */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div className="text-center md:text-left space-y-1">
            <p>© {currentYear} Eletrotécnica Carvalho. Todos os direitos reservados.</p>
            <p className="text-gray-600">Araraquara - SP | CRT CFT Ativo sob responsabilidade técnica de Rodrigo Carvalho.</p>
          </div>

          {/* Legal Pages */}
          <div className="flex items-center gap-6">
            {legalLinks.map((legal, idx) => (
              <a
                key={idx}
                href={legal.href}
                className="hover:text-gray-300 transition-colors"
              >
                {legal.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
