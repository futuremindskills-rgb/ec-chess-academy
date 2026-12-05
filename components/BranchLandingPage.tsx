"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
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
  Globe,
  Crown,
  Send,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { reportWhatsAppConversion } from "@/lib/gtag";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface BranchLandingConfig {
  id: string;
  branchTag: LocalizedText;
  branchName: LocalizedText;
  phoneDisplay: string;
  phoneRaw: string; // e.g. "85246144561"
  whatsappPrefill: LocalizedText;
  addressZh: string;
  addressEn: string;
  openingHours: LocalizedText;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  heroCopy: LocalizedText;
  heroImage: string;
  heroImageAlt: LocalizedText;
  galleryHeading: LocalizedText;
  galleryCopy: LocalizedText;
  galleryImages: { src: string; alt: LocalizedText }[];
  ctaBranchLine: LocalizedText;
  achievementImages: { src: string; alt: LocalizedText }[];
  testimonials: {
    name: LocalizedText;
    role: LocalizedText;
    result: LocalizedText;
    quote: LocalizedText;
    image: string;
  }[];
}

const ScallopedWave = ({
  flip,
  fill = "white",
}: {
  flip?: boolean;
  fill?: string;
}) => (
  <div
    className={`absolute left-0 w-full leading-[0] z-20 pointer-events-none ${
      flip ? "bottom-0" : "top-0 rotate-180"
    }`}
  >
    <svg
      viewBox="0 0 1440 48"
      fill="none"
      preserveAspectRatio="none"
      className="w-full h-[32px] md:h-[52px] lg:h-[68px]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 48H1440V48C1410 48 1395 36 1365 36C1335 36 1320 48 1290 48C1260 48 1245 36 1215 36C1185 36 1170 48 1140 48C1110 48 1095 36 1065 36C1035 36 1020 48 990 48C960 48 945 36 915 36C885 36 870 48 840 48C810 48 795 36 765 36C735 36 720 48 690 48C660 48 645 36 615 36C585 36 570 48 540 48C510 48 495 36 465 36C435 36 420 48 390 48C360 48 345 36 315 36C285 36 270 48 240 48C210 48 195 36 165 36C135 36 120 48 90 48C60 48 45 36 15 36C7.5 36 0 42 0 48Z"
        fill={fill}
      />
    </svg>
  </div>
);

const SectionHeading = ({
  badge,
  title,
  subtitle,
  align = "center",
}: {
  badge: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) => (
  <div
    className={`mb-10 sm:mb-12 ${
      align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
    }`}
  >
    <div
      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e1b4b] text-white text-[11px] font-extrabold uppercase tracking-widest mb-4 shadow-md ${
        align === "center" ? "mx-auto" : ""
      }`}
    >
      <Sparkles className="w-3.5 h-3.5 text-orange-400" />
      <span>{badge}</span>
    </div>
    <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-[1000] text-[#1e1b4b] tracking-tight leading-[1.15] mb-3">
      {title}
    </h2>
    <div
      className={`w-20 h-1.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-indigo-600 mb-4 ${
        align === "center" ? "mx-auto" : ""
      }`}
    />
    {subtitle && (
      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export default function BranchLandingPage({
  config,
}: {
  config: BranchLandingConfig;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const locale = useLocale();
  const isZh = locale === "zh";
  const router = useRouter();
  const pathname = usePathname();

  const t = (text: LocalizedText) => (isZh ? text.zh : text.en);

  const toggleLanguage = () => {
    const nextLocale = isZh ? "en" : "zh";
    router.replace(pathname, { locale: nextLocale });
  };

  const whatsappUrl = `https://wa.me/${config.phoneRaw}?text=${encodeURIComponent(
    t(config.whatsappPrefill)
  )}`;
  const telUrl = `tel:+${config.phoneRaw}`;

  const handleWhatsAppClick = () => {
    reportWhatsAppConversion();
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      parentName: formData.get("parentName"),
      studentName: formData.get("studentName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      location: config.branchName.en,
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        router.push("/thank-you");
      } else {
        throw new Error("Failed to send");
      }
    } catch {
      setFormError(
        isZh
          ? "提交失敗，請重試或直接透過 WhatsApp 聯絡我們。"
          : "Something went wrong. Please try again or reach out via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const pillars = [
    {
      num: "01",
      icon: <Award className="w-6 h-6 text-orange-400" />,
      title: isZh ? "權威專業教練團隊" : "FIDE-Certified Coaching Team",
      desc: isZh
        ? "國際棋聯（FIDE）認證教練指導，因材施教，按照學生的年齡、程度及學習進度制定合適的教學方向。"
        : "Taught by FIDE-certified instructors who tailor lessons to each student's age, current level, and learning pace.",
    },
    {
      num: "02",
      icon: <BookOpen className="w-6 h-6 text-orange-400" />,
      title: isZh ? "系統化國際象棋課程" : "Structured Chess Curriculum",
      desc: isZh
        ? "由啟蒙入門、基礎戰術至進階實戰及比賽訓練，循序漸進建立孩子的棋藝基礎。"
        : "A progressive pathway from beginner foundations and core tactics to practical gameplay and tournament preparation.",
    },
    {
      num: "03",
      icon: <Brain className="w-6 h-6 text-orange-400" />,
      title: isZh ? "培養專注力及解難能力" : "Focus & Problem-Solving Skills",
      desc: isZh
        ? "透過每一步棋的思考與分析，訓練孩子的耐性、邏輯思維、獨立判斷及面對挑戰的能力。"
        : "Every move trains patience, logical reasoning, independent decision-making, and composure under pressure.",
    },
  ];

  const courses = [
    {
      age: isZh ? "4–6歲" : "Ages 4–6",
      title: isZh ? "幼兒啟蒙班" : "Early Beginner Class",
      accent: "from-orange-500 to-amber-500",
      desc: isZh
        ? "以生動有趣及適合幼兒節奏的教學方式，認識棋盤及棋子走法、基本規則與棋局禮儀，培養初期專注力與思考習慣。"
        : "Engaging, age-appropriate lessons introducing the chessboard, piece movements, basic rules, and early concentration habits.",
      outcomes: isZh
        ? [
            "認識棋盤座標與棋子走法",
            "掌握基本將殺與吃子規則",
            "建立課堂專注力與耐性",
          ]
        : [
            "Board coordinates & piece movements",
            "Basic captures & checkmate rules",
            "Classroom focus & patience",
          ],
    },
    {
      age: isZh ? "7–12歲" : "Ages 7–12",
      title: isZh ? "基礎及戰術班" : "Foundation & Tactics Class",
      accent: "from-indigo-600 to-purple-600",
      desc: isZh
        ? "系統學習開局原則、常見戰術組合、步法計算及教練指導實戰對弈，逐步提升觀察力、邏輯分析與判斷力。"
        : "Systematic training in opening principles, tactical combinations, calculation, and coach-guided practice games.",
      outcomes: isZh
        ? [
            "掌握開局三大原則與戰術",
            "學習多步計算與局勢評估",
            "累積實戰經驗及比賽準備",
          ]
        : [
            "Opening principles & core tactics",
            "Multi-move calculation & evaluation",
            "Guided gameplay & tournament readiness",
          ],
    },
    {
      age: isZh ? "13–16歲" : "Ages 13–16",
      title: isZh ? "進階及實戰班" : "Advanced & Competitive Class",
      accent: "from-[#1e1b4b] to-indigo-700",
      desc: isZh
        ? "深入探討局面理解、中殘局策略、經典對局覆盤分析及高階競技訓練，助學員迎戰公開賽及等級分賽事。"
        : "Deep positional understanding, middlegame and endgame strategy, game analysis, and competitive tournament preparation.",
      outcomes: isZh
        ? [
            "深度局面策略與殘局技巧",
            "實戰覆盤及時間管理訓練",
            "備戰學界及國際等級分賽事",
          ]
        : [
            "Positional strategy & endgame mastery",
            "Game review & clock management",
            "School & FIDE-rated event prep",
          ],
    },
  ];

  const faqs = [
    {
      q: isZh
        ? "小朋友從未接觸過國際象棋，可以報名嗎？"
        : "Can my child join with zero chess experience?",
      a: isZh
        ? "可以。我們提供適合零基礎學生的入門課程，家長可先預約免費試堂及程度評估。"
        : "Yes! We offer beginner-friendly classes for students with no prior experience. Parents can start by booking a free trial and level assessment.",
    },
    {
      q: isZh
        ? `${t(config.branchName)}的上課時段如何安排？`
        : `What are the class schedules at ${t(config.branchName)}?`,
      a: isZh
        ? "設有平日放學後及週末不同時段，實際班次及名額請透過 WhatsApp 查詢。"
        : "We offer after-school weekday and weekend sessions. Please message us on WhatsApp for current class times and seat availability.",
    },
    {
      q: isZh
        ? "試堂需要自備棋盤或教材嗎？"
        : "Do we need to bring our own chess board or materials for the trial?",
      a: isZh
        ? "不需要。試堂期間所需的棋盤及教學器材均由學院提供。"
        : "No. All chess boards, sets, and learning materials needed for the trial class are provided by the academy.",
    },
    {
      q: isZh
        ? "小朋友適合幾歲開始學習？"
        : "What age groups are suitable for your classes?",
      a: isZh
        ? "課程適合4–16歲兒童及青少年，會根據年齡和程度安排學習內容。"
        : "Our programs are designed for children and teenagers aged 4–16, grouped appropriately by age and current skill level.",
    },
    {
      q: isZh ? "如何預約免費試堂？" : "How do I book a free trial class?",
      a: isZh
        ? "直接點擊 WhatsApp 預約按鈕，提供孩子年齡及學習經驗，即可查詢合適時段。"
        : "Simply tap the WhatsApp booking button and share your child's age and chess experience so we can arrange a suitable slot.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1e1b4b] font-sans pb-24 md:pb-0 overflow-x-hidden">
      {/* 3.1 COMPACT HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Image
              src="/icon.png"
              alt={
                isZh
                  ? "EC Chess Academy 卓思國際象棋學院標誌"
                  : "EC Chess Academy HK Logo"
              }
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0"
              priority
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0">
              <span className="font-[1000] text-xs sm:text-base text-[#1e1b4b] tracking-tight truncate uppercase">
                EC <span className="text-orange-500">CHESS</span>
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#1e1b4b] text-[#D6AD55] text-[10px] sm:text-[11px] font-bold w-fit">
                {t(config.branchTag)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1e1b4b] font-bold text-[11px] sm:text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
              aria-label={isZh ? "Switch to English" : "切換至繁體中文"}
            >
              <Globe className="w-3.5 h-3.5 text-[#1e1b4b]" />
              <span>{isZh ? "EN" : "繁"}</span>
            </button>

            <a
              href={telUrl}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#1e1b4b] hover:bg-indigo-900 text-white font-bold text-[11px] sm:text-sm shrink-0 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
              aria-label={
                isZh
                  ? `致電${t(config.branchName)} ${config.phoneDisplay}`
                  : `Call ${t(config.branchName)} ${config.phoneDisplay}`
              }
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400" />
              <span>{config.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 3.2 HERO SECTION – MATCHING MAIN HERO BG (#1e1b4b) & SCALLOPED WAVES */}
        <section className="relative w-full bg-[#1e1b4b] text-white overflow-hidden pt-6 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
          {/* Scalloped Wave Divider at Bottom */}
          <ScallopedWave flip fill="#ffffff" />

          {/* Background Ambience (Matching main hero-section.tsx) */}
          <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
            <div className="absolute top-1/4 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-orange-500/20 rounded-full blur-[80px] md:blur-[120px]" />
            <div className="absolute bottom-1/4 left-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-purple-500/15 rounded-full blur-[60px] md:blur-[100px]" />
          </div>

          <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 order-2 lg:order-1 space-y-4 sm:space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold tracking-wider uppercase text-white">
                  <Crown className="w-3.5 h-3.5 text-orange-400" />
                  <span>
                    {isZh
                      ? `${t(config.branchTag)} 兒童國際象棋課程｜免費試堂預約`
                      : `${t(config.branchTag)} Kids Chess Classes | Free Trial`}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-[1000] leading-[1.15] tracking-tight text-white">
                  {t(config.heroHeadline)}
                </h1>

                <p className="text-sm sm:text-base font-bold text-orange-400 leading-relaxed">
                  {t(config.heroSubheadline)}
                </p>

                <p className="text-sm sm:text-base text-indigo-100/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {t(config.heroCopy)}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-950/30 transition-all hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>
                      {isZh
                        ? "WhatsApp 立即預約免費試堂（1對1程度測試）"
                        : "WhatsApp Book Free Trial (1-on-1 Assessment)"}
                    </span>
                  </a>

                  <a
                    href={telUrl}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-extrabold text-sm sm:text-base shadow-xl transition-all hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <Phone className="w-5 h-5 shrink-0" />
                    <span>
                      {isZh
                        ? `立即致電${t(config.branchName)}查詢`
                        : `Call ${t(config.branchName)} Now`}
                    </span>
                  </a>
                </div>
              </div>

              {/* Hero Right Column (Above on Mobile): Contact / Free Trial Form (via Resend) */}
              <div className="lg:col-span-5 order-1 lg:order-2 relative w-full max-w-[520px] mx-auto">
                <div className="relative z-10 bg-white text-[#1e1b4b] rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 border-4 sm:border-[6px] border-white/15 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)]">
                  <div className="mb-5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[11px] font-extrabold uppercase tracking-wider mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{t(config.branchTag)}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-[1000] tracking-tight text-[#1e1b4b]">
                      {isZh
                        ? "預約免費試堂及程度評估"
                        : "Book a Free Trial & Assessment"}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      {isZh
                        ? "填寫以下資料，教練團隊將於 24 小時內聯絡確認試堂時間。"
                        : "Fill in your details and our coaching team will contact you within 24 hours."}
                    </p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                          {isZh ? "家長姓名 *" : "Parent Name *"}
                        </label>
                        <input
                          name="parentName"
                          type="text"
                          required
                          placeholder={isZh ? "請輸入家長姓名" : "Enter parent name"}
                          className="w-full px-4 py-3 bg-[#F5F7FA] border border-slate-200 rounded-xl text-sm font-semibold text-[#1e1b4b] placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                          {isZh ? "學生姓名" : "Student Name"}
                        </label>
                        <input
                          name="studentName"
                          type="text"
                          placeholder={isZh ? "請輸入學生姓名" : "Enter student name"}
                          className="w-full px-4 py-3 bg-[#F5F7FA] border border-slate-200 rounded-xl text-sm font-semibold text-[#1e1b4b] placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                          {isZh ? "聯絡電話 / WhatsApp *" : "Phone / WhatsApp *"}
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          required
                          placeholder="+852"
                          className="w-full px-4 py-3 bg-[#F5F7FA] border border-slate-200 rounded-xl text-sm font-semibold text-[#1e1b4b] placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                          {isZh ? "電郵地址 *" : "Email Address *"}
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="example@email.com"
                          className="w-full px-4 py-3 bg-[#F5F7FA] border border-slate-200 rounded-xl text-sm font-semibold text-[#1e1b4b] placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                        {isZh
                          ? "孩子年齡及學棋經驗 / 查詢內容 *"
                          : "Child's Age & Chess Experience *"}
                      </label>
                      <textarea
                        name="message"
                        rows={2}
                        required
                        placeholder={
                          isZh
                            ? "例如：7歲、零基礎，想預約週末試堂..."
                            : "e.g., 7 years old, beginner, looking for weekend trial..."
                        }
                        className="w-full px-4 py-3 bg-[#F5F7FA] border border-slate-200 rounded-xl text-sm font-semibold text-[#1e1b4b] placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white outline-none transition-all resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-bold text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-orange-500 hover:bg-[#1e1b4b] text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <span>
                            {isZh ? "立即提交預約查詢" : "Submit Free Trial Enquiry"}
                          </span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3.3 BRANCH LOCATION & CLASSROOM GALLERY */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeading
              align="left"
              badge={isZh ? `${t(config.branchTag)} 實景環境` : `${t(config.branchTag)} Campus`}
              title={t(config.galleryHeading)}
              subtitle={t(config.galleryCopy)}
            />

            {/* Classroom & Activity Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 mb-12">
              {config.galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-md group"
                >
                  <Image
                    src={img.src}
                    alt={t(img.alt)}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Verified Branch Details + Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#F5F7FA] rounded-3xl p-5 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1b4b] text-[#D6AD55] text-xs font-bold">
                  {isZh
                    ? `${t(config.branchTag)} 分校資訊`
                    : `${t(config.branchTag)} Branch Details`}
                </div>

                <div className="space-y-4 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#2878D0]" />
                    </div>
                    <div>
                      <p className="font-extrabold text-[#1e1b4b]">
                        {isZh ? "分校地址" : "Branch Address"}
                      </p>
                      <p className="text-slate-700 font-medium">
                        {isZh ? config.addressZh : config.addressEn}
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        {isZh ? config.addressEn : config.addressZh}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#2878D0]" />
                    </div>
                    <div>
                      <p className="font-extrabold text-[#1e1b4b]">
                        {isZh ? "開放時間" : "Opening Hours"}
                      </p>
                      <p className="text-slate-700 font-medium">
                        {t(config.openingHours)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#2878D0]" />
                    </div>
                    <div>
                      <p className="font-extrabold text-[#1e1b4b]">
                        {isZh ? "查詢電話 / WhatsApp" : "Telephone / WhatsApp"}
                      </p>
                      <a
                        href={telUrl}
                        className="text-[#2878D0] font-extrabold hover:underline"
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
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#1e1b4b] border-2 border-[#1e1b4b] font-extrabold text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
                  >
                    <MapPin className="w-4 h-4 text-[#2878D0]" />
                    <span>
                      {isZh
                        ? "打開 Google 地圖導航"
                        : "Get Directions on Google Maps"}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <iframe
                    title={
                      isZh
                        ? `${t(config.branchName)} Google 地圖位置`
                        : `${t(config.branchName)} Google Maps Location`
                    }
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
        <section className="py-14 sm:py-20 bg-[#F5F7FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeading
              badge={isZh ? "學院核心優勢" : "Why Choose Us"}
              title={
                isZh
                  ? "為什麼家長選擇 EC Chess Academy？"
                  : "Why Parents Choose EC Chess Academy"
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#1e1b4b] flex items-center justify-center shadow-md">
                      {pillar.icon}
                    </div>
                    <span className="text-3xl font-[1000] text-[#D6AD55]">
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#1e1b4b] mb-2">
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
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeading
              badge={isZh ? "分齡分級課程" : "Curriculum"}
              title={
                isZh
                  ? "適合4–16歲不同年齡及程度的兒童"
                  : "Structured Courses for Ages 4–16"
              }
              subtitle={
                isZh
                  ? "小班教學（1:4–1:6），按學員年齡及棋力安排最合適的進度"
                  : "Small-group classes (1:4–1:6 ratio) tailored to each student's age and skill level"
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10">
              {courses.map((course, idx) => (
                <div
                  key={idx}
                  className="bg-[#F5F7FA] rounded-3xl p-7 border border-slate-200/80 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all"
                >
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r ${course.accent} text-white text-xs font-bold mb-4 shadow-sm`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {course.age}
                    </span>
                    <h3 className="text-xl font-[1000] text-[#1e1b4b] mb-3">
                      {course.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {course.desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 border-t border-slate-200 pt-4">
                    {course.outcomes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#1e1b4b]"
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
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm sm:text-base shadow-lg transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#1e1b4b]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>
                  {isZh
                    ? "不知道孩子適合哪個程度？立即預約免費程度評估。"
                    : "Not sure which level fits your child? Book a free level assessment now."}
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 3.6 PARENT TESTIMONIALS AND STUDENT ACHIEVEMENTS */}
        <section className="py-14 sm:py-20 bg-[#F5F7FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <SectionHeading
              badge={isZh ? "口碑與成果" : "Reviews & Results"}
              title={
                isZh
                  ? "家長好評及學員成就"
                  : "Parent Reviews & Student Achievements"
              }
            />

            {/* 3 Parent Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10">
              {config.testimonials.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-7 h-7 text-orange-400 mb-3" />
                    <p className="text-slate-700 text-sm leading-relaxed mb-5">
                      {isZh ? `「${item.quote.zh}」` : `"${item.quote.en}"`}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden bg-slate-200 shrink-0">
                      <Image
                        src={item.image}
                        alt={
                          isZh
                            ? `${item.name.zh} 相片`
                            : `${item.name.en} photo`
                        }
                        fill
                        loading="lazy"
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-[#1e1b4b]">
                        {t(item.name)}
                      </p>
                      <p className="text-xs text-slate-500 font-medium">
                        {t(item.role)} · {t(item.result)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Authentic Tournament & Student Achievement Photos */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
              {config.achievementImages.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm"
                >
                  <Image
                    src={img.src}
                    alt={t(img.alt)}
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

        {/* 3.7 FREE TRIAL BOOKING CTA SECTION – MATCHING MAIN HERO BG & SCALLOPED WAVES */}
        <section className="relative py-20 sm:py-24 bg-[#1e1b4b] text-white overflow-hidden">
          <ScallopedWave fill="#F5F7FA" />
          <ScallopedWave flip fill="#ffffff" />

          {/* Background Ambience */}
          <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
            <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-orange-500/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-purple-500/15 rounded-full blur-[90px]" />
          </div>

          <div className="relative z-30 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-2xl sm:text-4xl font-[1000] leading-tight">
              {isZh
                ? "讓孩子踏出學習國際象棋的第一步！"
                : "Give Your Child a Strong Start in Chess!"}
            </h2>
            <p className="text-indigo-100/85 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {isZh
                ? "無論孩子是第一次接觸國際象棋，還是希望提升現有棋藝，我們都歡迎預約免費試堂及程度評估。由專業教練了解孩子的程度，推薦合適的課程及學習方向。"
                : "Whether your child is a complete beginner or looking to sharpen competitive skills, book a free trial class and 1-on-1 level assessment with our coaches."}
            </p>
            <p className="text-orange-400 font-extrabold text-base sm:text-lg">
              {t(config.ctaBranchLine)}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm sm:text-base shadow-xl transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>
                  {isZh
                    ? "WhatsApp 立即預約免費試堂（1對1程度測試）"
                    : "WhatsApp Book Free Trial (1-on-1 Assessment)"}
                </span>
              </a>

              <a
                href={telUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-extrabold text-sm sm:text-base shadow-xl transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>
                  {isZh
                    ? `立即致電${t(config.branchName)}查詢`
                    : `Call ${t(config.branchName)} Now`}
                </span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-indigo-200/80 pt-2 font-medium">
              {isZh
                ? "4–16歲適用｜零基礎歡迎｜無需自備棋具"
                : "Ages 4–16 | Beginners Welcome | Chess Sets Provided"}
            </p>
          </div>
        </section>

        {/* 3.8 FAQ ACCORDION */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <SectionHeading
              badge={isZh ? "常見疑問" : "FAQ"}
              title={isZh ? "常見問題 FAQ" : "Frequently Asked Questions"}
            />

            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-2xl overflow-hidden bg-[#F5F7FA]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-[#1e1b4b] hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2878D0]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#1e1b4b] transition-transform duration-200 ${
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

      {/* 3.9 FOOTER – MATCHING MAIN HERO BG & WAVE */}
      <footer className="relative bg-[#1e1b4b] text-slate-200 pt-20 pb-10 overflow-hidden">
        <ScallopedWave fill="#ffffff" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-8 border-b border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icon.png"
                  alt={
                    isZh
                      ? "EC Chess Academy 卓思國際象棋學院"
                      : "EC Chess Academy HK"
                  }
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
                <span className="font-[1000] text-white text-base">
                  {isZh
                    ? "EC Chess Academy 卓思國際象棋學院"
                    : "EC Chess Academy HK"}
                </span>
              </div>
              <p className="text-xs text-orange-400 font-bold">
                {t(config.branchTag)}
              </p>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <p className="font-bold text-white">
                {isZh ? "分校地址及開放時間" : "Branch Address & Hours"}
              </p>
              <p>{isZh ? config.addressZh : config.addressEn}</p>
              <p>
                {isZh ? "開放時間：" : "Opening Hours: "}
                {t(config.openingHours)}
              </p>
              <p>
                {isZh ? "電話：" : "Phone: "}
                <a href={telUrl} className="text-orange-400 hover:underline font-bold">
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
                <span>
                  {isZh
                    ? "WhatsApp 查詢及預約試堂"
                    : "WhatsApp Enquiry & Free Trial"}
                </span>
              </a>
              <a
                href={config.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white hover:underline"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {isZh ? "Google 地圖路線" : "Google Maps Directions"}
                </span>
              </a>
              <Link
                href={`/${locale}/policies`}
                className="text-slate-300 hover:text-white hover:underline"
              >
                {isZh ? "私隱政策及學院守則" : "Privacy Policy & Terms"}
              </Link>
            </div>
          </div>

          <div className="pt-6 text-center text-xs text-slate-400">
            © 2010–{new Date().getFullYear()} EC Chess Academy HK 卓思國際象棋學院. All rights reserved.
          </div>
        </div>
      </footer>

      {/* 5. MOBILE STICKY CTA BAR */}
      <div className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1e1b4b]"
          >
            <span>{isZh ? "💬 WhatsApp 預約試堂" : "💬 WhatsApp Trial"}</span>
          </a>
          <a
            href={telUrl}
            className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-extrabold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1e1b4b]"
          >
            <span>{isZh ? "📞 致電查詢" : "📞 Call Now"}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
