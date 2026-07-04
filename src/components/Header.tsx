import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ];

  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5516997796232&text&type=phone_number&app_absent=0&utm_source=ig";

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#262626]/60 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            id="header-logo-link"
            href="#inicio"
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#FF8C00]"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#FF8C00] to-[#FFD700] p-0.5 shadow-[0_0_15px_rgba(255,140,0,0.3)] group-hover:shadow-[0_0_20px_rgba(255,140,0,0.5)] transition-all duration-300">
              <div className="w-full h-full bg-[#0A0A0A] rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#FF8C00] fill-[#FFD700] group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-none tracking-tight bg-gradient-to-r from-white via-gray-100 to-[#FFD700] bg-clip-text text-transparent">
                Eletrotécnica
              </span>
              <span className="font-display font-medium text-xs leading-none tracking-widest text-[#FF8C00] mt-0.5">
                CARVALHO
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav id="desktop-navigation" aria-label="Navegação Principal" className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                id={`nav-link-${item.href.substring(1)}`}
                href={item.href}
                className="font-sans font-medium text-sm text-gray-300 hover:text-[#FF8C00] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[2px] after:bg-[#FF8C00] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a
              id="desktop-header-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] hover:from-[#FFA500] hover:to-[#FF8C00] text-black font-display font-bold text-sm rounded-lg transition-all duration-300 shadow-[0_4px_15px_rgba(255,140,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,140,0,0.4)] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#FF8C00]"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#1A1A1A] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF8C00]"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Abrir menu principal"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation with Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#0F0F0F] border-b border-[#262626] overflow-hidden"
          >
            <nav aria-label="Navegação Mobile" className="px-4 pt-3 pb-6 flex flex-col gap-4">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  id={`mobile-nav-link-${item.href.substring(1)}`}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="font-sans font-medium text-base text-gray-300 hover:text-[#FF8C00] py-2 border-b border-[#1A1A1A] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                id="mobile-header-cta"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 mt-2 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] text-black font-display font-bold text-base rounded-lg shadow-md hover:from-[#FFA500] hover:to-[#FF8C00] transition-colors duration-300"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Falar no WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
