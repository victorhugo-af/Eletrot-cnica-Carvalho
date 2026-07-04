import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageSquare, X } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    if (hasShown) return;

    const triggerPopup = () => {
      setShowTooltip(true);
      setHasShown(true);
    };

    // 1. Inactivity trigger (8 seconds)
    const idleTimer = setTimeout(() => {
      triggerPopup();
    }, 8000);

    // 2. Scroll trigger (approx 40% of page)
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && (scrollPosition / totalHeight) >= 0.4) {
        triggerPopup();
      }
    };

    // 3. Exit intent trigger
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20) {
        triggerPopup();
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown]);

  const whatsappUrl = "https://api.whatsapp.com/send/?phone=5516997796232&text&type=phone_number&app_absent=0&utm_source=ig";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Dynamic Pop-up Greeting bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="p-4 rounded-2xl bg-[#121212] border border-[#25D366]/40 text-white font-sans text-xs sm:text-sm max-w-[260px] shadow-[0_4px_25px_rgba(37,211,102,0.15)] relative"
          >
            {/* Close tooltip button */}
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 p-1 text-gray-500 hover:text-white transition-colors"
              aria-label="Fechar pop-up"
            >
              <X className="w-3 h-3" />
            </button>
            
            <p className="font-semibold text-[#25D366] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
              Plantão Elétrico 24h
            </p>
            <p className="text-gray-300 mt-1.5 leading-relaxed">
              Olá! Precisa de eletricista urgente ou quer fazer um orçamento? Fale comigo agora.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar via WhatsApp com o plantão Eletrotécnica Carvalho"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.5)] hover:shadow-[0_12px_35px_rgba(37,211,102,0.7)] hover:bg-[#20BA56] transition-all duration-300 group focus-visible:outline-2 focus-visible:outline-[#25D366]"
      >
        {/* Glowing pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping -z-1" />
        <span className="absolute inset-[-4px] rounded-full bg-[#25D366]/15 -z-2" />

        <Phone className="w-6 h-6 fill-current" />
      </motion.a>

    </div>
  );
}
