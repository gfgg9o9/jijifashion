import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentPage, language } = useStore();

  // Hide on admin dashboard and lift above mobile sticky bar on product page
  if (currentPage === 'admin') return null;

  const whatsappUrl = `https://wa.me/21655123456?text=${encodeURIComponent(
    'Bonjour jiji Fahion! J’ai besoin d’aide pour choisir ma taille ou poser une question sur ma commande.'
  )}`;

  return (
    <div
      id="whatsapp-floating-container"
      className={`fixed left-4 sm:left-6 z-40 flex flex-col items-start font-sans ${
        currentPage === 'product' ? 'bottom-20 lg:bottom-6' : 'bottom-5 sm:bottom-6'
      }`}
    >
      {isOpen && (
        <div
          id="whatsapp-popup-card"
          className="mb-3 w-72 bg-white border border-[#121212]/12 rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200 text-[#121212]"
        >
          <div className="flex items-center justify-between pb-3 border-b border-[#121212]/8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#121212] font-serif tracking-wide">jiji Fahion Concierge</h4>
                <p className="text-[10px] text-emerald-700 flex items-center gap-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {language === 'ar' ? 'متصل الآن · تونس' : 'Online in Tunis'}
                </p>
              </div>
            </div>
            <button
              id="close-whatsapp-popup"
              onClick={() => setIsOpen(false)}
              className="text-neutral-400 hover:text-[#121212] p-1 rounded-full hover:bg-neutral-100 cursor-pointer"
              aria-label="Close WhatsApp assistant"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="py-3 text-xs text-neutral-600 space-y-2">
            <p className="bg-[#FAF9F6] p-3 rounded-xl border border-[#121212]/8 leading-relaxed">
              {language === 'ar'
                ? 'مرحباً! تحب نصيحة في القياس أو متابعة طلبك؟ تواصل معنا مباشرة على واتساب.'
                : "👋 Salam! Need sizing guidance or delivery updates? Chat directly with our Tunis style team."}
            </p>
          </div>

          <a
            id="start-whatsapp-chat-link"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-black text-white font-semibold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>{language === 'ar' ? 'تحدث على واتساب' : 'Chat on WhatsApp'}</span>
          </a>
        </div>
      )}

      <button
        id="toggle-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 bg-white/95 hover:bg-white border border-[#121212]/15 hover:border-[#9E824C] text-[#121212] px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 cursor-pointer"
        aria-label="Contact jiji Fahion on WhatsApp"
      >
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
            <MessageCircle className="w-4 h-4" />
          </div>
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full" />
        </div>
        <div className="hidden sm:flex flex-col text-start pr-1.5">
          <span className="text-[9px] text-neutral-400 uppercase tracking-widest font-semibold leading-tight">
            {language === 'ar' ? 'مساعدة فورية' : 'Style Support'}
          </span>
          <span className="text-xs font-bold text-[#121212] group-hover:text-[#9E824C] transition-colors">
            WhatsApp jiji Fahion
          </span>
        </div>
      </button>
    </div>
  );
};
