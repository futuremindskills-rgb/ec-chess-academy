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

export default function BranchLandingPage({ config }: { config: BranchLandingConfig }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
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

  const pillars = [
    {
      num: "01",
      icon: <Award className="w-6 h-6 text-[#D6AD55]" />,
      title: isZh ? "權威專業教練團隊" : "FIDE-Certified Coaching Team",
      desc: isZh
        ? "國際棋聯（FIDE）認證教練指導，因材施教，按照學生的年齡、程度及學習進度制定合適的教學方向。"
        : "Taught by FIDE-certified instructors who tailor lessons to each student's age, current level, and learning pace.",
    },
    {
      num: "02",
      icon: <BookOpen className="w-6 h-6 text-[#D6AD55]" />,
      title: isZh ? "系統化國際象棋課程" : "Structured Chess Curriculum",
      desc: isZh
        ? "由啟蒙入門、基礎戰術至進階實戰及比賽訓練，循序漸進建立孩子的棋藝基礎。"
        : "A progressive pathway from beginner foundations and core tactics to practical gameplay and tournament preparation.",
    },
    {
      num: "03",
      icon: <Brain className="w-6 h-6 text-[#D6AD55]" />,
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
      q: isZh
        ? "如何預約免費試堂？"
        : "How do I book a free trial class?",
      a: isZh
        ? "直接點擊 WhatsApp 預約按鈕，提供孩子年齡及學習經驗，即可查詢合適時段。"
        : "Simply tap the WhatsApp booking button and share your child's age and chess experience so we can arrange a suitable slot.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#142B49] font-sans pb-24 md:pb-0">
      {/* 3.1 COMPACT HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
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
              <span className="font-extrabold text-xs sm:text-base text-[#142B49] tracking-tight truncate">
                EC Chess Academy
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#142B49] text-[#D6AD55] text-[10px] sm:text-[11px] font-bold w-fit">
                {t(config.branchTag)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#142B49] font-bold text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
              aria-label={isZh ? "Switch to English" : "切換至繁體中文"}
            >
              <Globe className="w-3.5 h-3.5 text-[#142B49]" />
              <span>{isZh ? "EN" : "繁"}</span>
            </button>

            <a
              href={telUrl}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg bg-[#F5F7FA] hover:bg-slate-200 border border-slate-200 text-[#142B49] font-bold text-xs sm:text-sm shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2878D0]"
              aria-label={
                isZh
                  ? `致電${t(config.branchName)} ${config.phoneDisplay}`
                  : `Call ${t(config.branchName)} ${config.phoneDisplay}`
              }
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2878D0]" />
              <span>{config.phoneDisplay}</span>
            </a>
          </div>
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
                  <span>
                    {isZh
                      ? `${t(config.branchTag)} 兒童國際象棋課程｜免費試堂預約`
                      : `${t(config.branchTag)} Kids Chess Classes | Free Trial`}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.2] tracking-tight text-white">
                  {t(config.heroHeadline)}
                </h1>

                <p className="text-sm sm:text-base font-bold text-[#D6AD55] leading-relaxed">
                  {t(config.heroSubheadline)}
                </p>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {t(config.heroCopy)}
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
                    <span>
                      {isZh
                        ? "WhatsApp 立即預約免費試堂（1對1程度測試）"
                        : "WhatsApp Book Free Trial (1-on-1 Assessment)"}
                    </span>
                  </a>

                  <a
                    href={telUrl}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-bold text-sm sm:text-base shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-white"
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

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white/15 shadow-2xl">
                  <Image
                    src={config.heroImage}
                    alt={t(config.heroImageAlt)}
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
                {t(config.galleryHeading)}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t(config.galleryCopy)}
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
                    alt={t(img.alt)}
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
                  {isZh
                    ? `${t(config.branchTag)} 分校資訊`
                    : `${t(config.branchTag)} Branch Details`}
                </div>

                <div className="space-y-3 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#142B49]">
                        {isZh ? "分校地址" : "Branch Address"}
                      </p>
                      <p className="text-slate-700">
                        {isZh ? config.addressZh : config.addressEn}
                      </p>
                      <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        {isZh ? config.addressEn : config.addressZh}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#142B49]">
                        {isZh ? "開放時間" : "Opening Hours"}
                      </p>
                      <p className="text-slate-700">{t(config.openingHours)}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#2878D0] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#142B49]">
                        {isZh ? "查詢電話 / WhatsApp" : "Telephone / WhatsApp"}
                      </p>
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
                    <span>
                      {isZh ? "打開 Google 地圖導航" : "Get Directions on Google Maps"}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden border border-slate-200 bg-white">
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
        <section className="py-12 sm:py-16 bg-[#F5F7FA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] mb-2">
                {isZh
                  ? "為什麼家長選擇 EC Chess Academy？"
                  : "Why Parents Choose EC Chess Academy"}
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
                {isZh
                  ? "適合4–16歲不同年齡及程度的兒童"
                  : "Structured Courses for Ages 4–16"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {isZh
                  ? "小班教學（1:4–1:6），按學員年齡及棋力安排最合適的進度"
                  : "Small-group classes (1:4–1:6 ratio) tailored to each student's age and skill level"}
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
        <section className="py-12 sm:py-16 bg-[#F5F7FA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] mb-2">
                {isZh ? "家長好評及學員成就" : "Parent Reviews & Student Achievements"}
              </h2>
            </div>

            {/* 3 Parent Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10">
              {config.testimonials.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-7 h-7 text-[#D6AD55] mb-3" />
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
                      <p className="font-bold text-sm text-[#142B49]">
                        {t(item.name)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {t(item.role)} · {t(item.result)}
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

        {/* 3.7 FREE TRIAL BOOKING CTA SECTION */}
        <section className="py-12 sm:py-16 bg-[#142B49] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {isZh
                ? "讓孩子踏出學習國際象棋的第一步！"
                : "Give Your Child a Strong Start in Chess!"}
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {isZh
                ? "無論孩子是第一次接觸國際象棋，還是希望提升現有棋藝，我們都歡迎預約免費試堂及程度評估。由專業教練了解孩子的程度，推薦合適的課程及學習方向。"
                : "Whether your child is a complete beginner or looking to sharpen competitive skills, book a free trial class and 1-on-1 level assessment with our coaches."}
            </p>
            <p className="text-[#D6AD55] font-bold text-base sm:text-lg">
              {t(config.ctaBranchLine)}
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
                <span>
                  {isZh
                    ? "WhatsApp 立即預約免費試堂（1對1程度測試）"
                    : "WhatsApp Book Free Trial (1-on-1 Assessment)"}
                </span>
              </a>

              <a
                href={telUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-bold text-sm sm:text-base shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>
                  {isZh
                    ? `立即致電${t(config.branchName)}查詢`
                    : `Call ${t(config.branchName)} Now`}
                </span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 pt-2">
              {isZh
                ? "4–16歲適用｜零基礎歡迎｜無需自備棋具"
                : "Ages 4–16 | Beginners Welcome | Chess Sets Provided"}
            </p>
          </div>
        </section>

        {/* 3.8 FAQ ACCORDION */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142B49] text-center mb-8">
              {isZh ? "常見問題 FAQ" : "Frequently Asked Questions"}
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
                  alt={
                    isZh
                      ? "EC Chess Academy 卓思國際象棋學院"
                      : "EC Chess Academy HK"
                  }
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
                <span className="font-extrabold text-white text-base">
                  {isZh
                    ? "EC Chess Academy 卓思國際象棋學院"
                    : "EC Chess Academy HK"}
                </span>
              </div>
              <p className="text-xs text-[#D6AD55] font-bold">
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
      <div className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#142B49]"
          >
            <span>{isZh ? "💬 WhatsApp 預約試堂" : "💬 WhatsApp Trial"}</span>
          </a>
          <a
            href={telUrl}
            className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-xl bg-[#2878D0] hover:bg-[#1f67b8] text-white font-bold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#142B49]"
          >
            <span>{isZh ? "📞 致電查詢" : "📞 Call Now"}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
