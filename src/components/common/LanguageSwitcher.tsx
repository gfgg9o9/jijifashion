import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { SUPPORTED_LANGUAGES, Language } from '../../i18n';
import { Globe, Check, Sparkles } from 'lucide-react';

interface LanguageSwitcherProps {
  variant?: 'header' | 'mobile' | 'footer';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'header',
  className = ''
}) => {
  const { language, setLanguage, wasAutoDetected, isRTL } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLangObj = SUPPORTED_LANGUAGES.find(l => l.code === language) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  // Mobile full-width list variant
  if (variant === 'mobile') {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#121212]/60">
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#9E824C]" />
            <span>Language / اللغة</span>
          </span>
          {wasAutoDetected && (
            <span className="text-[9px] bg-[#9E824C]/15 text-[#866D3D] px-2 py-0.5 rounded-full font-mono flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Auto
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {SUPPORTED_LANGUAGES.map(lang => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#121212] text-white border-[#121212] shadow-sm'
                    : 'bg-white text-[#121212]/80 border-[#121212]/10 hover:border-[#121212]/30'
                }`}
              >
                <span className="text-base mb-0.5">{lang.flag}</span>
                <span className="text-[11px] leading-tight">{lang.nativeName}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Footer inline selector (Classic Ivory/Obsidian matching light footer)
  if (variant === 'footer') {
    return (
      <div className={`flex items-center gap-2 flex-wrap ${className}`}>
        <span className="text-xs font-semibold text-neutral-500 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#9E824C]" />
          <span>Language:</span>
        </span>
        <div className="flex items-center gap-1 bg-[#FAF9F6] border border-[#121212]/10 p-1 rounded-xl">
          {SUPPORTED_LANGUAGES.map(lang => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#121212] text-white font-bold shadow-2xs'
                    : 'text-neutral-600 hover:text-[#121212] hover:bg-white'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.nativeName}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Header Dropdown (Default)
  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        id="language-dropdown-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-full border border-[#121212]/15 hover:border-[#121212] bg-white/80 hover:bg-white text-[#121212] transition-all shadow-2xs cursor-pointer"
        aria-label="Change language"
      >
        <span className="text-sm">{currentLangObj.flag}</span>
        <span className="hidden sm:inline font-mono text-[10px]">{currentLangObj.code.toUpperCase()}</span>
        {wasAutoDetected && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#9E824C]" title="Auto-detected language" />
        )}
      </button>

      {isOpen && (
        <div
          id="language-dropdown-menu"
          className={`absolute ${
            isRTL ? 'left-0' : 'right-0'
          } top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#121212]/10 p-2 z-50 animate-in fade-in zoom-in-95 duration-150`}
        >
          <div className="px-2.5 py-1.5 mb-1 text-[9px] font-black uppercase tracking-widest text-[#121212]/45 border-b border-neutral-100 flex items-center justify-between">
            <span>Select Language</span>
            {wasAutoDetected && (
              <span className="text-[#9E824C] flex items-center gap-1 lowercase text-[9px]">
                <Sparkles className="w-2.5 h-2.5" /> auto
              </span>
            )}
          </div>

          <div className="space-y-1">
            {SUPPORTED_LANGUAGES.map(lang => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors text-start cursor-pointer ${
                    isSelected
                      ? 'bg-[#121212] text-white font-bold'
                      : 'text-[#121212]/80 hover:bg-[#FAF9F6] hover:text-[#121212]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{lang.flag}</span>
                    <div>
                      <span className="block leading-tight">{lang.nativeName}</span>
                      <span
                        className={`block text-[10px] ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                      >
                        {lang.name}
                      </span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#C8B38A]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
