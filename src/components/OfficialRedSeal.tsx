import React from 'react';

interface OfficialRedSealProps {
  companyName?: string;
  taxCode?: string;
  certificateNo?: string;
  issuerTitle?: string;
  issuerName?: string;
  className?: string;
}

export const OfficialRedSeal: React.FC<OfficialRedSealProps> = ({
  companyName = 'CÔNG TY CỔ PHẦN SƠN SÀI GÒN',
  taxCode = '0301429888',
  certificateNo = 'SGL-Y76CWD-2026',
  issuerTitle = 'TỔNG GIÁM ĐỐC',
  issuerName = 'Trần Văn Sài Gòn',
  className = ''
}) => {
  return (
    <div className={`relative flex flex-col items-center justify-center text-center ${className}`}>
      
      {/* Signature & Seal Container */}
      <div className="relative w-52 h-44 flex flex-col items-center justify-center select-none">
        
        {/* Official Red Stamp (Mộc tròn đỏ) - Rotated -6deg for realism */}
        <div className="absolute right-2 top-0 w-36 h-36 transform -rotate-6 pointer-events-none opacity-90 drop-shadow-sm">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              {/* Circular Path for Top Text */}
              <path
                id="sealTopArc"
                d="M 25, 100 A 75,75 0 1,1 175,100"
                fill="none"
              />
              {/* Circular Path for Bottom Text */}
              <path
                id="sealBottomArc"
                d="M 175, 100 A 75,75 0 0,1 25,100"
                fill="none"
              />
            </defs>

            {/* Outer Thick Border */}
            <circle cx="100" cy="100" r="92" fill="none" stroke="#c92a2a" strokeWidth="5" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#c92a2a" strokeWidth="1.5" />

            {/* Top Text Along Arc */}
            <text fill="#c92a2a" fontSize="11" fontWeight="900" letterSpacing="0.8">
              <textPath href="#sealTopArc" startOffset="50%" textAnchor="middle">
                {companyName}
              </textPath>
            </text>

            {/* Bottom Text Along Arc */}
            <text fill="#c92a2a" fontSize="10" fontWeight="800" letterSpacing="0.5">
              <textPath href="#sealBottomArc" startOffset="50%" textAnchor="middle">
                ★ MST: {taxCode} ★
              </textPath>
            </text>

            {/* Center Inner Ring */}
            <circle cx="100" cy="100" r="50" fill="none" stroke="#c92a2a" strokeWidth="1.5" strokeDasharray="3 2" />

            {/* Center Star & Content */}
            <g transform="translate(100, 82)">
              {/* 5-Pointed Star */}
              <polygon points="0,-12 3.5,-3.6 11.4,-3.6 5,-1 7.4,6.4 0,2 -7.4,6.4 -5,-1 -11.4,-3.6 -3.5,-3.6" fill="#c92a2a" />
            </g>

            <text x="100" y="106" fill="#c92a2a" fontSize="11" fontWeight="900" textAnchor="middle" letterSpacing="0.5">
              ĐÃ XÁC NHẬN
            </text>
            <text x="100" y="122" fill="#c92a2a" fontSize="8" fontWeight="800" textAnchor="middle">
              BẢO HÀNH CHÍNH HÃNG
            </text>
            <text x="100" y="133" fill="#c92a2a" fontSize="7" className="font-mono" textAnchor="middle">
              {certificateNo}
            </text>
          </svg>
        </div>

        {/* Cursive Blue Ink Handwritten Signature Overlapping Seal */}
        <div className="relative z-10 w-44 h-24 flex flex-col items-center justify-center transform -rotate-3">
          <svg viewBox="0 0 200 80" className="w-full h-full filter drop-shadow">
            <path
              d="M 20 45 Q 40 10, 60 50 T 90 20 Q 120 70, 150 30 T 180 50 M 35 35 C 70 5, 110 65, 165 25"
              fill="none"
              stroke="#0f3c96"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 45 60 Q 80 50, 130 55"
              fill="none"
              stroke="#0f3c96"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

      </div>

      {/* Title & Issuer Name Info */}
      <div className="space-y-0.5 mt-1 font-mono">
        <p className="text-[10px] text-slate-400 print:text-slate-800 font-bold uppercase tracking-wider">
          {issuerTitle}
        </p>
        <p className="text-xs font-black text-white print:text-slate-900 uppercase">
          {issuerName}
        </p>
        <p className="text-[9px] text-emerald-400 print:text-emerald-700 font-semibold uppercase flex items-center justify-center space-x-1">
          <span>✓ ĐÃ KÝ SỐ & ĐÓNG DẤU MỘC ĐỎ</span>
        </p>
      </div>

    </div>
  );
};
