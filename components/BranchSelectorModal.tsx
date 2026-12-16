"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "next-intl";
import { MapPin, MessageCircle, X, ArrowRight } from "lucide-react";
import { getWebsiteWhatsAppUrl } from "@/lib/whatsapp";
import { reportWhatsAppConversion } from "@/lib/gtag";

interface BranchSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BranchSelectorModal({
  isOpen,
  onClose,
}: BranchSelectorModalProps) {
  const locale = useLocale();
  const isZh = locale === "zh";

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const branches = [
    {
      name: isZh ? "九龍城分校" : "Kowloon City Branch",
      address: isZh
        ? "太子道西 348-352 號 Smart-A 3/B 室"
        : "Room B, 3/F, 352 Prince Edward Road West",
      href: getWebsiteWhatsAppUrl("kowloon", locale),
      accent: "bg-orange-500",
      borderHover: "hover:border-orange-500",
    },
    {
      name: isZh ? "元朗分校" : "Yuen Long Branch",
      address: isZh
        ? "元朗壽富街 55 號元朗中心 218 室"
        : "Room 218, Yuen Long Centre, 55 Sau Fu Street",
      href: getWebsiteWhatsAppUrl("yuenLong", locale),
      accent: "bg-indigo-600",
      borderHover: "hover:border-indigo-600",
    },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "選擇分校" : "Select a Branch"}
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100 text-slate-900 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isZh ? "關閉" : "Close"}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pr-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366]/10 text-[#1aa34a] text-xs font-extrabold uppercase tracking-wider mb-2">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{isZh ? "WhatsApp 免費試堂查詢" : "WhatsApp Free Trial"}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-[1000] text-[#1e1b4b] tracking-tight">
            {isZh ? "請選擇意向分校" : "Select Your Preferred Branch"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isZh
              ? "選擇分校後將直接開啟 WhatsApp 與我們聯絡。"
              : "Choose a branch to open WhatsApp and chat with our team directly."}
          </p>
        </div>

        <div className="space-y-3">
          {branches.map((branch) => (
            <a
              key={branch.name}
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                reportWhatsAppConversion();
                onClose();
              }}
              className={`group block p-4 rounded-2xl bg-slate-50 border-2 border-slate-200/80 ${branch.borderHover} hover:bg-white transition-all shadow-sm`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${branch.accent} shrink-0`}
                    />
                    <span className="font-extrabold text-base text-[#1e1b4b]">
                      {branch.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                    <span>{branch.address}</span>
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
