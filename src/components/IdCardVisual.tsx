import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Download, Wifi, User } from 'lucide-react';
import QRCode from 'qrcode';
import { portfolioData } from '../data/portfolioData';

const QrCodeSvg: React.FC<{ size?: number }> = ({ size = 44 }) => {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(portfolioData.profile.qrValue, {
      width: 140,
      margin: 1,
      color: {
        dark: '#1A1A1A',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  if (!dataUrl) {
    return <div style={{ width: size, height: size }} className="bg-[#F1EFE9] rounded-sm" />;
  }

  return (
    <a
      href={portfolioData.profile.qrValue}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      title="Scan or click to open link"
      className="block"
    >
      <img
        src={dataUrl}
        alt="QR Code"
        width={size}
        height={size}
        className="block rounded-[2px]"
      />
    </a>
  );
};

interface IdCardVisualProps {
  isFlipped?: boolean;
  showLanyard?: boolean;
  className?: string;
}

export const IdCardVisual: React.FC<IdCardVisualProps> = ({
  isFlipped = false,
  showLanyard = true,
  className = '',
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(portfolioData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className={`relative select-none ${className}`}>
      {/* Lanyard Cord + Metal Clasp */}
      {showLanyard && (
        <div className="absolute -top-44 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20">
          {/* Thin braided cord */}
          <div className="w-[2px] h-36 bg-gradient-to-b from-[#B8B5AD] via-[#D2CFC7] to-[#8F8C84] shadow-sm" />
          {/* Metal loop & clasp */}
          <div className="w-3.5 h-4 rounded-full border-2 border-[#9B9890] bg-gradient-to-b from-[#EAE8E1] to-[#B7B4AC] -mt-1 shadow-sm" />
          <div className="w-5 h-3 rounded-sm bg-gradient-to-b from-[#D9D6CE] to-[#A6A39B] border border-[#8E8B83] -mt-0.5 shadow-sm flex items-center justify-center">
            <div className="w-2.5 h-[2px] bg-[#6E6D68]/50 rounded-full" />
          </div>
        </div>
      )}

      {/* 3D Flip Container */}
      <div className="perspective-1200 w-[268px] sm:w-[290px] h-[388px] sm:h-[416px]">
        <div
          className="relative w-full h-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* ================= FRONT FACE ================= */}
          <div className="absolute inset-0 backface-hidden rounded-[20px] bg-[#FAF9F5] border border-[#E5E2DA] shadow-[0_24px_60px_-15px_rgba(26,26,26,0.16),0_4px_16px_-4px_rgba(26,26,26,0.06)] p-5 flex flex-col justify-between overflow-hidden">
            {/* Punch-hole slot at top */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-[#E5E2DA] shadow-inner" />

            {/* Top Header */}
            <div className="pt-3 flex items-center justify-between">
              <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1A1A1A]">
                {portfolioData.meta.brandName}
              </span>
              <Wifi className="w-3.5 h-3.5 text-[#8A8882] rotate-90" />
            </div>

            {/* Portrait Frame */}
            <div className="my-2 w-full h-[212px] sm:h-[230px] rounded-xl overflow-hidden bg-white border border-[#E2DFD7] flex items-center justify-center relative">
              {portfolioData.profile.avatarUrl ? (
                <img
                  src={portfolioData.profile.avatarUrl}
                  alt={portfolioData.profile.firstName}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_28%] scale-[1.14] brightness-[1.02] contrast-[1.03] saturate-[1.04]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-[#8A8882] gap-2">
                  <div className="w-16 h-16 rounded-full bg-[#DFDCD3] flex items-center justify-center">
                    <User className="w-8 h-8 text-[#9E9B93]" />
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase">
                    [YOUR PHOTO]
                  </span>
                </div>
              )}
            </div>

            {/* Name + Title + QR */}
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <div className="font-serif-editorial text-2xl sm:text-[26px] font-medium text-[#1A1A1A] leading-tight truncate">
                  {portfolioData.profile.fullName}
                </div>
                <div className="mt-0.5 font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[#6E6D68] truncate">
                  {portfolioData.profile.title}
                </div>
              </div>
              <div className="shrink-0 p-1 bg-white rounded-md border border-[#EAE7DF]">
                <QrCodeSvg size={40} />
              </div>
            </div>

            {/* Bottom Status & Pass Info */}
            <div className="pt-3 mt-2 border-t border-[#EAE7DF] space-y-2">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F1EFE9] border border-[#E5E2DA]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-medium text-[#4A4945]">
                    {portfolioData.meta.availabilityStatus}
                  </span>
                </div>
                <span className="font-mono-tech text-[9px] tracking-[0.12em] text-[#8A8882]">
                  {portfolioData.meta.passNumber}
                </span>
              </div>
              <div className="font-mono-tech text-[8.5px] tracking-[0.18em] uppercase text-[#9B9890]">
                {portfolioData.meta.passEdition}
              </div>
            </div>
          </div>

          {/* ================= BACK FACE ================= */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[20px] bg-[#FAF9F5] border border-[#E5E2DA] shadow-[0_24px_60px_-15px_rgba(26,26,26,0.16),0_4px_16px_-4px_rgba(26,26,26,0.06)] p-5 flex flex-col justify-between overflow-hidden">
            {/* Punch-hole slot at top */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-[#E5E2DA] shadow-inner" />

            <div className="pt-3 flex items-center justify-between">
              <span className="font-mono-tech text-[9px] tracking-[0.18em] uppercase text-[#8A8882]">
                CONTACT
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[#8A8882]">
                {portfolioData.meta.passNumber}
              </span>
            </div>

            <div className="mt-2">
              <div className="font-sans text-lg font-medium tracking-[0.12em] uppercase text-[#1A1A1A] truncate">
                {portfolioData.meta.brandName}
              </div>
              <div className="font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[#8A8882] mt-0.5 truncate">
                {portfolioData.profile.title}
              </div>
            </div>

            {/* Contact Links Table */}
            <div className="my-3 divide-y divide-[#EAE7DF] border-y border-[#EAE7DF]">
              <button
                onClick={handleCopyEmail}
                className="w-full py-2.5 flex items-center justify-between text-left group cursor-pointer"
                title="Click to copy email"
              >
                <span className="font-mono-tech text-[8.5px] tracking-[0.16em] uppercase text-[#8A8882] w-16 shrink-0">
                  EMAIL
                </span>
                <span className="text-[11px] font-medium text-[#1A1A1A] group-hover:text-[#1D3C8A] truncate flex-1">
                  {copiedEmail ? 'Copied to clipboard!' : portfolioData.contact.email}
                </span>
                {copiedEmail ? (
                  <Check className="w-3 h-3 text-emerald-600 shrink-0 ml-1" />
                ) : (
                  <ArrowUpRight className="w-3 h-3 text-[#8A8882] group-hover:text-[#1D3C8A] shrink-0 ml-1" />
                )}
              </button>

              <a
                href={portfolioData.contact.github.startsWith('http') ? portfolioData.contact.github : `https://${portfolioData.contact.github}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 flex items-center justify-between text-left group"
              >
                <span className="font-mono-tech text-[8.5px] tracking-[0.16em] uppercase text-[#8A8882] w-16 shrink-0">
                  GITHUB
                </span>
                <span className="text-[11px] font-medium text-[#1A1A1A] group-hover:text-[#1D3C8A] truncate flex-1">
                  {portfolioData.contact.github}
                </span>
                <ArrowUpRight className="w-3 h-3 text-[#8A8882] group-hover:text-[#1D3C8A] shrink-0 ml-1" />
              </a>

              <a
                href={portfolioData.contact.linkedin.startsWith('http') ? portfolioData.contact.linkedin : `https://${portfolioData.contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 flex items-center justify-between text-left group"
              >
                <span className="font-mono-tech text-[8.5px] tracking-[0.16em] uppercase text-[#8A8882] w-16 shrink-0">
                  LINKEDIN
                </span>
                <span className="text-[11px] font-medium text-[#1A1A1A] group-hover:text-[#1D3C8A] truncate flex-1">
                  {portfolioData.contact.linkedin}
                </span>
                <ArrowUpRight className="w-3 h-3 text-[#8A8882] group-hover:text-[#1D3C8A] shrink-0 ml-1" />
              </a>

              <a
                href={portfolioData.contact.resumeUrl}
                download="Nehal_K_S_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 flex items-center justify-between text-left group"
              >
                <span className="font-mono-tech text-[8.5px] tracking-[0.16em] uppercase text-[#8A8882] w-16 shrink-0">
                  RESUME
                </span>
                <span className="text-[11px] font-medium text-[#1A1A1A] group-hover:text-[#1D3C8A] truncate flex-1">
                  {portfolioData.contact.resumeLabel}
                </span>
                <Download className="w-3 h-3 text-[#8A8882] group-hover:text-[#1D3C8A] shrink-0 ml-1" />
              </a>
            </div>

            {/* Bottom QR */}
            <div className="flex items-center gap-3 pt-1">
              <div className="p-1.5 bg-white rounded-lg border border-[#EAE7DF]">
                <QrCodeSvg size={42} />
              </div>
              <div>
                <div className="font-mono-tech text-[8.5px] tracking-[0.16em] uppercase text-[#8A8882]">
                  QR CODE
                </div>
                <div className="font-serif-editorial text-sm italic text-[#1A1A1A]">
                  Scan to connect
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
