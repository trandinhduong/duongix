import React from 'react';

interface SaigonPaintLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const SaigonPaintLogo: React.FC<SaigonPaintLogoProps> = ({
  className = '',
  size = 'md',
  showText = true
}) => {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24'
  };

  return (
    <div className={`flex items-center space-x-3.5 ${className}`}>
      {/* Official Paint Shield Badge Logo */}
      <div className={`${sizeMap[size]} relative flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-red-500 to-blue-700 p-1 shadow-xl shadow-red-600/30 border border-white/30`}>
        <div className="w-full h-full bg-[#08080a] print:bg-white rounded-[9px] flex flex-col items-center justify-center p-1 relative overflow-hidden">
          {/* Decorative Paint Drop SVG */}
          <svg className="w-3/4 h-3/4 text-red-500 print:text-red-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-black text-[9px] sm:text-[10px] text-yellow-300 tracking-tighter drop-shadow-md uppercase">
              SGP
            </span>
          </div>
        </div>
      </div>

      {showText && (
        <div className="text-left">
          <div className="flex items-center space-x-1.5">
            <span className="text-lg sm:text-2xl font-black uppercase text-white print:text-slate-900 font-display tracking-tight leading-none">
              SƠN SÀI GÒN
            </span>
          </div>
          <p className="text-[10px] sm:text-xs font-extrabold text-red-500 print:text-red-700 font-mono uppercase tracking-widest mt-0.5">
            SAIGON PAINT CORPORATION
          </p>
          <p className="text-[9px] font-mono text-slate-400 print:text-slate-600 uppercase">
            CHỨNG THƯ CHẤT LƯỢNG & BẢO HÀNH CHÍNH HÃNG
          </p>
        </div>
      )}
    </div>
  );
};
