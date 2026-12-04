
import React, { useState, useRef, useEffect } from 'react';

interface LanguageSelectorProps {
  selected: string;
  options: string[];
  onChange: (val: string) => void;
  accentColor: string;
}

const LANGUAGE_EMOJIS: Record<string, string> = {
  'Global': '🌐',
  'Hindi': '🇮🇳',
  'English': '🇺🇸',
  'Punjabi': '🌾',
  'Bengali': '🐯',
  'Tamil': '🛕',
  'Telugu': '🌶️',
  'Marathi': '🏰',
  'Gujarati': '🦁',
  'Malayalam': '🌴',
  'Kannada': '☕',
  'Urdu': '🌙',
  'Bhojpuri': '💃',
  'Odia': '☸️',
  'Assamese': '🍵',
  'Spanish': '🇪🇸'
};

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selected, options, onChange, accentColor }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-full px-5 py-2.5 text-xs font-bold border border-white/10 transition-all active:scale-95 group shadow-lg"
      >
        <span className="text-base group-hover:scale-110 transition-transform">
          {LANGUAGE_EMOJIS[selected] || '🌐'}
        </span>
        <span className="tracking-widest uppercase opacity-80">{selected}</span>
        <svg 
          width="12" 
          height="12" 
          fill="currentColor" 
          viewBox="0 0 256 256" 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 glass rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 py-3 z-[100] animate-slide-up overflow-hidden max-h-[400px] overflow-y-auto no-scrollbar">
          <div className="px-4 py-2 mb-2 border-b border-white/5">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30">Choose Language</p>
          </div>
          <div className="grid grid-cols-1 gap-1 px-2">
            {options.map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  onChange(lang);
                  setIsOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all text-left group
                  ${selected === lang ? 'bg-white text-black font-black' : 'hover:bg-white/5 text-white/60 hover:text-white'}
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{LANGUAGE_EMOJIS[lang] || '🌐'}</span>
                  <span className="text-sm font-bold">{lang}</span>
                </div>
                {selected === lang && (
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
