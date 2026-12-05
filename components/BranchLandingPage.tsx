"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Award,
  BookOpen,
  Brain,
  ChevronDown,
  ExternalLink,
  CheckCircle2,
  Quote,
  Users,
  Sparkles,
} from "lucide-react";
import { reportWhatsAppConversion } from "@/lib/gtag";

export interface BranchLandingConfig {
  id: string;
  branchTag: string;
  branchNameZh: string;
  branchNameEn: string;
  phoneDisplay: string;
  phoneRaw: string; // e.g. "85246144561"
  whatsappPrefill: string;
  addressZh: string;
  addressEn: string;
  openingHoursZh: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCopy: string;
  heroImage: string;
  heroImageAlt: string;
  galleryHeading: string;
  galleryCopy: string;
  galleryImages: { src: string; alt: string }[];
  ctaBranchLine: string;
  achievementImages: { src: string; alt: string }[];
  testimonials: {
    name: string;
    role: string;
    result: string;
    quote: string;
    image: string;
  }[];
}

export default function BranchLandingPage({ config }: { config: BranchLandingConfig }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappUrl = `https://wa.me/${config.phoneRaw}?text=${encodeURIComponent(
    config.whatsappPrefill
  )}`;
  const telUrl = `tel:+${config.phoneRaw}`;

  const handleWhatsAppClick = () => {
    reportWhatsAppConversion();
  };

  const pillars = [
    {
      num: "01",
      icon: <Award className="w-6 h-6 text-[#D6AD55]" />,
      title: "權威專業教練團隊",
      desc: "國際棋聯（FIDE）認證教練指導，因材施教，按照學生的年齡、程度及學習進度制定合適的教學方向。",
    },
    {
      num: "02",
      icon: <BookOpen className="w-6 h-6 text-[#D6AD55]" />,
      title: "系統化國際象棋課程",
      desc: "由啟蒙入門、基礎戰術至進階實戰及比賽訓練，循序漸進建立孩子的棋藝基礎。",
    },
    {
      num: "03",
      icon: <Brain className="w-6 h-6 text-[#D6AD55]" />,
      title: "培養專注力及解難能力",
      desc: "透過每一步棋的思考與分析，訓練孩子的耐性、邏輯思維、獨立判斷及面對挑戰的能力。",
    },
  ];

  const courses = [
    {
      age: "4–6歲",
      title: "幼兒啟蒙班",
      desc: "以生動有趣及適合幼兒節奏的教學方式，認識棋盤及棋子走法、基本規則與棋局禮儀，培養初期專注力與思考習慣。",
      outcomes: ["認識棋盤座標與棋子走法", "掌握基本將殺與吃子規則", "建立課堂專注力與耐性"],
    },
    {
      age: "7–12歲",
      title: "基礎及戰術班",
      desc: "系統學習開局原則、常見戰術組合、步法計算及教練指導實戰對弈，逐步提升觀察力、邏輯分析與判斷力。",
      outcomes: ["掌握開局三大原則與戰術", "學習多步計算與局勢評估", "累積實戰經驗及比賽準備"],
    },
    {
      age: "13–16歲",
      title: "進階及實戰班",
      desc: "深入探討局面理解、中殘局策略、經典對局覆盤分析及高階競技訓練，助學員迎戰公開賽及等級分賽事。",
      outcomes: ["深度局面策略與殘局技巧", "實戰覆盤及時間管理訓練", "備戰學界及國際等級分賽事"],
    },
  ];

  const faqs = [
    {
      q: "小朋友從未接觸過國際象棋，可以報名嗎？",
      a: "可以。我們提供適合零基礎學生的入門課程，家長可先預約免費試堂及程度評估。",
    },
    {
      q: `${config.branchNameZh}的上課時段如何安排？`,
      a: "設有平日放學後及週末不同時段，實際班次及名額請透過 WhatsApp 查詢。",
    },
    {
      q: "試堂需要自備棋盤或教材嗎？",
      a: "不需要。試堂期間所需的棋盤及教學器材均由學院提供。",
    },
    {
      q: "小朋友適合幾歲開始學習？",
      a: "課程適合4–16歲兒童及青少年，會根據年齡和程度安排學習內容。",
    },
    {
      q: "如何預約免費試堂？",
      a: "直接點擊 WhatsApp 預約按鈕，提供孩子年齡及學習經驗，即可查詢合適時段。",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#142B49] font-sans pb-24 md:pb-0">
      {/* 3.1 COMPACT HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Image
              src="/icon.png"
              alt="EC Chess Academy 卓思國際象棋學院標誌"
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
              priority
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0">
              <span className="font-extrabold text-sm sm:text-base text-[#142B49] tracking-tight truncate">
                EC Chess Academy
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#142B49] text-[#D6AD55] text-[11px] font-bold w-fit">
                {config.branchTag}
              </span>
            </div>
          </div>

          <a
            href={telUrl}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F5F7FA] hover:bg-slate-200 border border-slate-200 text-[#142B49] font-bold text-xs sm:text-sm shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
            aria-label={`致電${config.branchNameZh} ${config.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#2878D0]" />
            <span>{config.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <main>
        {/* 3.2 HERO SECTION – ABOVE THE FOLD */}
        <section className="bg-[#142B49] text-white relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D6AD55]/40 text-[#D6AD55] text-xs font-bold tracking-wide">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{config.branchTag} 兒童國際象棋課程｜免費試堂預約</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.2] tracking-tight text-white">
                  {config.heroHeadline}
                </h1>

                <p className="text-sm sm:text-base font-bold text-[#D6AD55] leading-relaxed">
                  {config.heroSubheadline}
                </p>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {config.heroCopy}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/30 transition-all focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>WhatsApp 立即預約免費試堂（1對1程度測試）</span>
                  </a>

                  <a
                    href={telUrl}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-bold text-sm sm:text-base shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <Phone className="w-5 h-5 shrink-0" />
                    <span>立即致電{config.branchNameZh}查詢</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white/15 shadow-2xl">
                  <Image
                    src={config.heroImage}
                    alt={config.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3.3 BRANCH LOCATION & CLASSROOM GALLERY */}
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] mb-3">
                {config.galleryHeading}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {config.galleryCopy}
              </p>
            </div>

            {/* Classroom & Activity Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-10">
              {config.galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Verified Branch Details + Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F5F7FA] rounded-2xl p-5 sm:p-8 border border-slate-200">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#142B49] text-[#D6AD55] text-xs font-bold">
                  {config.branchTag} 分校資訊
                </div>

                <div className="space-y-3 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#142B49]">分校地址</p>
                      <p className="text-slate-700">{config.addressZh}</p>
                      <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        {config.addressEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#142B49]">開放時間</p>
                      <p className="text-slate-700">{config.openingHoursZh}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#142B49]">查詢電話 / WhatsApp</p>
                      <a
                        href={telUrl}
                        className="text-[#2878D0] font-bold hover:underline"
                      >
                        {config.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={config.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#142B49] border-2 border-[#142B49] font-bold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
                  >
                    <MapPin className="w-4 h-4 text-[#2878D0]" />
                    <span>打開 Google 地圖導航</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-slate-200 bg-white">
                  <iframe
                    title={`${config.branchNameZh} Google 地圖位置`}
                    src={config.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3.4 WHY CHOOSE EC CHESS ACADEMY */}
        <section className="py-12 sm:py-16 bg-[#F5F7FA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] mb-2">
                為什麼家長選擇 EC Chess Academy？
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#142B49] flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <span className="text-2xl font-extrabold text-[#D6AD55]">
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#142B49] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3.5 COURSES AND AGE GROUPS */}
        <section className="py-12 sm:py-16 bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] mb-2">
                適合4–16歲不同年齡及程度的兒童
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                小班教學（1:4–1:6），按學員年齡及棋力安排最合適的進度
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-8">
              {courses.map((course, idx) => (
                <div
                  key={idx}
                  className="bg-[#F5F7FA] rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#142B49] text-[#D6AD55] text-xs font-bold mb-4">
                      <Users className="w-3.5 h-3.5" />
                      {course.age}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#142B49] mb-3">
                      {course.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {course.desc}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-slate-200 pt-4">
                    {course.outcomes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#142B49]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#142B49]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>不知道孩子適合哪個程度？立即預約免費程度評估。</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3.6 PARENT TESTIMONIALS AND STUDENT ACHIEVEMENTS */}
        <section className="py-12 sm:py-16 bg-[#F5F7FA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] mb-2">
                家長好評及學員成就
              </h2>
            </div>

            {/* 3 Parent Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10">
              {config.testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-7 h-7 text-[#D6AD55] mb-3" />
                    <p className="text-slate-700 text-sm leading-relaxed mb-5">
                      「{t.quote}」
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden bg-slate-200 shrink-0">
                      <Image
                        src={t.image}
                        alt={`${t.name} 相片`}
                        fill
                        loading="lazy"
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#142B49]">{t.name}</p>
                      <p className="text-xs text-slate-500">
                        {t.role} · {t.result}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Authentic Tournament & Student Achievement Photos */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {config.achievementImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3.7 FREE TRIAL BOOKING CTA SECTION */}
        <section className="py-12 sm:py-16 bg-[#142B49] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              讓孩子踏出學習國際象棋的第一步！
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              無論孩子是第一次接觸國際象棋，還是希望提升現有棋藝，我們都歡迎預約免費試堂及程度評估。由專業教練了解孩子的程度，推薦合適的課程及學習方向。
            </p>
            <p className="text-[#D6AD55] font-bold text-base sm:text-lg">
              {config.ctaBranchLine}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm sm:text-base shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>WhatsApp 立即預約免費試堂（1對1程度測試）</span>
              </a>

              <a
                href={telUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-bold text-sm sm:text-base shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>立即致電{config.branchNameZh}查詢</span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 pt-2">
              4–16歲適用｜零基礎歡迎｜無需自備棋具
            </p>
          </div>
        </section>

        {/* 3.8 FAQ ACCORDION */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] text-center mb-8">
              常見問題 FAQ
            </h2>

            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-[#F5F7FA]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#142B49] hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2878D0]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#142B49] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`px-5 pb-4 text-sm text-slate-600 leading-relaxed ${
                        isOpen ? "block" : "hidden"
                      }`}
                    >
                      {item.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 3.9 FOOTER */}
      <footer className="bg-[#142B49] text-slate-200 py-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-8 border-b border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icon.png"
                  alt="EC Chess Academy 卓思國際象棋學院"
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
                <span className="font-extrabold text-white text-base">
                  EC Chess Academy 卓思國際象棋學院
                </span>
              </div>
              <p className="text-xs text-[#D6AD55] font-bold">
                {config.branchTag}
              </p>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <p className="font-bold text-white">分校地址及開放時間</p>
              <p>{config.addressZh}</p>
              <p>開放時間：{config.openingHoursZh}</p>
              <p>
                電話：
                <a href={telUrl} className="text-[#D6AD55] hover:underline">
                  {config.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 text-xs sm:text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center gap-2 text-[#25D366] font-bold hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp 查詢及預約試堂</span>
              </a>
              <a
                href={config.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white hover:underline"
              >
                <MapPin className="w-4 h-4" />
                <span>Google 地圖路線</span>
              </a>
              <Link href="/policies" className="text-slate-300 hover:text-white hover:underline">
                私隱政策及學院守則
              </Link>
            </div>
          </div>

          <div className="pt-6 text-center text-xs text-slate-400">
            © 2010–{new Date().getFullYear()} EC Chess Academy HK 卓思國際象棋學院. All rights reserved.
          </div>
        </div>
      </footer>

      {/* 5. MOBILE STICKY CTA BAR */}
      <div
        className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#142B49]"
          >
            <span>💬 WhatsApp 預約試堂</span>
          </a>
          <a
            href={telUrl}
            className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-bold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#142B49]"
          >
            <span>📞 致電查詢</span>
          </a>
        </div>
      </div>
    </div>
  );
}
