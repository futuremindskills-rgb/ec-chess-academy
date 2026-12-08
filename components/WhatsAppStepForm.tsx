"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { reportWhatsAppConversion } from "@/lib/gtag";

export interface WhatsAppStepFormProps {
  branchTitle: string;
  phoneRaw: string; // e.g. "85246144561"
  defaultMode: string;
  sourceLabel: string;
}

const COURSE_OPTIONS = [
  "圍棋 Go Chess",
  "國際象棋 Chess",
  "中國象棋 Xiangqi",
  "為我推薦 Kindly advise",
];

const LEVEL_OPTIONS = [
  "初學者 Beginners",
  "已懂規則 Know the basics",
  "曾有系統化地學習棋藝 Learnt systematically before",
  "學習過一段長時間/ 有比賽經驗 Advanced",
  "為我評測 Kindly assess",
];

const MODE_OPTIONS = [
  "實體課 (九龍城)",
  "實體課 (元朗)",
  "網課",
];

const DAYS_OPTIONS = [
  "星期一 Monday",
  "星期二 Tuesday",
  "星期三 Wednesday",
  "星期四 Thursday",
  "星期五 Friday",
  "星期六 Saturday",
  "星期日 Sunday",
];

export default function WhatsAppStepForm({
  branchTitle,
  phoneRaw,
  defaultMode,
  sourceLabel,
}: WhatsAppStepFormProps) {
  const [unlockedStep, setUnlockedStep] = useState(1);
  const [studentName, setStudentName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [level, setLevel] = useState("");
  const [mode, setMode] = useState(defaultMode);
  const [days, setDays] = useState<string[]>([]);
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);

  const toggleDay = (day: string) => {
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleNext = (currentStep: number) => {
    if (currentStep === 1 && !studentName.trim()) return;
    if (currentStep === 2 && !age.trim()) return;
    if (currentStep === 3 && !course) return;
    if (currentStep === 4 && !level) return;
    if (currentStep === 5 && !mode) return;
    setUnlockedStep((prev) => Math.max(prev, currentStep + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedPolicy) return;

    reportWhatsAppConversion();

    const lines = [
      `你好！我想查詢【${branchTitle}】棋藝課程試堂（${sourceLabel}）`,
      `小朋友姓名 Student Name: ${studentName.trim() || "—"}`,
      `年齡 Age: ${age.trim() || "—"}`,
      `有興趣課程 Course: ${course || "—"}`,
      `棋藝水平 Chess Level: ${level || "—"}`,
      `上課形式 Mode: ${mode || "—"}`,
      `可上課日子 Availability: ${days.length > 0 ? days.join(", ") : "未指定"}`,
    ];

    const url = `https://wa.me/${phoneRaw}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#f5f6f8] py-10 px-4 font-sans text-slate-900">
      <div className="max-w-lg mx-auto flex flex-col items-center">
        {/* Top Logo & Intro */}
        <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center p-2.5 mb-5">
          <Image
            src="/icon.png"
            alt={branchTitle}
            width={64}
            height={64}
            className="w-full h-full object-contain"
            priority
          />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-3">
          {branchTitle}
        </h1>

        <p className="text-sm sm:text-base text-slate-700 text-center leading-relaxed max-w-md mb-8">
          🎯 歡迎了解我們的棋藝課程！♟️ 👋 無論您是初學者或進階玩家，請填寫以下資料，讓我們為您提供最適合的棋藝課程建議。✨ ✅ 同事會盡快為您安排棋藝體驗試學及提供更多課程詳情。
        </p>

        {/* Progressive Step Cards */}
        <form onSubmit={handleSubmit} className="w-full space-y-5">
          {/* Step 1: Student Name */}
          <div className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100 text-center">
            <p className="text-xs font-semibold text-slate-500 mb-1">1/6</p>
            <label className="block text-base sm:text-lg font-extrabold text-slate-900 mb-4">
              小朋友姓名 Student Name
            </label>
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="請輸入小朋友姓名"
              className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-300 focus:border-slate-900 focus:bg-white outline-none text-sm sm:text-base font-medium text-slate-900 transition-all"
            />
            {unlockedStep === 1 && (
              <button
                type="button"
                onClick={() => handleNext(1)}
                disabled={!studentName.trim()}
                className="mt-5 px-10 py-2.5 rounded-full bg-[#4caf50] hover:bg-[#43a047] disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                Next
              </button>
            )}
          </div>

          {/* Step 2: Age */}
          {unlockedStep >= 2 && (
            <div className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100 text-center">
              <p className="text-xs font-semibold text-slate-500 mb-1">2/6</p>
              <label className="block text-base sm:text-lg font-extrabold text-slate-900 mb-4">
                年齡 Age
              </label>
              <input
                type="number"
                min={2}
                max={99}
                required
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="例如：6"
                className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-300 focus:border-slate-900 focus:bg-white outline-none text-sm sm:text-base font-medium text-slate-900 transition-all"
              />
              <p className="text-xs text-slate-500 mt-2.5">
                棋藝課程按學生年齡及棋藝水平分班
              </p>
              {unlockedStep === 2 && (
                <button
                  type="button"
                  onClick={() => handleNext(2)}
                  disabled={!age.trim()}
                  className="mt-5 px-10 py-2.5 rounded-full bg-[#4caf50] hover:bg-[#43a047] disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>
          )}

          {/* Step 3: Course */}
          {unlockedStep >= 3 && (
            <div className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100 text-center">
              <p className="text-xs font-semibold text-slate-500 mb-1">3/6</p>
              <label className="block text-base sm:text-lg font-extrabold text-slate-900 mb-4">
                選擇有興趣的棋藝課程 Course
              </label>
              <select
                required
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-300 focus:border-slate-900 focus:bg-white outline-none text-sm sm:text-base font-medium text-slate-900 transition-all cursor-pointer"
              >
                <option value="" disabled>
                  請選擇課程 / Select course
                </option>
                {COURSE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {unlockedStep === 3 && (
                <button
                  type="button"
                  onClick={() => handleNext(3)}
                  disabled={!course}
                  className="mt-5 px-10 py-2.5 rounded-full bg-[#4caf50] hover:bg-[#43a047] disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>
          )}

          {/* Step 4: Chess Level */}
          {unlockedStep >= 4 && (
            <div className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100 text-center">
              <p className="text-xs font-semibold text-slate-500 mb-1">4/6</p>
              <label className="block text-base sm:text-lg font-extrabold text-slate-900 mb-4">
                棋藝水平 Chess Level
              </label>
              <select
                required
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-300 focus:border-slate-900 focus:bg-white outline-none text-sm sm:text-base font-medium text-slate-900 transition-all cursor-pointer"
              >
                <option value="" disabled>
                  請選擇水平 / Select level
                </option>
                {LEVEL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 mt-2.5">
                棋藝課程按學生年齡及棋齡分班
              </p>
              {unlockedStep === 4 && (
                <button
                  type="button"
                  onClick={() => handleNext(4)}
                  disabled={!level}
                  className="mt-5 px-10 py-2.5 rounded-full bg-[#4caf50] hover:bg-[#43a047] disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>
          )}

          {/* Step 5: Mode */}
          {unlockedStep >= 5 && (
            <div className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100 text-center">
              <p className="text-xs font-semibold text-slate-500 mb-1">5/6</p>
              <label className="block text-base sm:text-lg font-extrabold text-slate-900 mb-4">
                上課形式 Mode
              </label>
              <select
                required
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-100 border border-slate-300 focus:border-slate-900 focus:bg-white outline-none text-sm sm:text-base font-medium text-slate-900 transition-all cursor-pointer"
              >
                {MODE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 mt-2.5">
                我們提供實體課程及網上棋藝課程。
              </p>
              {unlockedStep === 5 && (
                <button
                  type="button"
                  onClick={() => handleNext(5)}
                  disabled={!mode}
                  className="mt-5 px-10 py-2.5 rounded-full bg-[#4caf50] hover:bg-[#43a047] disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>
          )}

          {/* Step 6: Availability + Privacy + Submit on WhatsApp */}
          {unlockedStep >= 6 && (
            <>
              <div className="bg-white rounded-2xl p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100">
                <p className="text-xs font-semibold text-slate-500 text-center mb-1">
                  6/6
                </p>
                <p className="text-base sm:text-lg font-extrabold text-slate-900 text-center mb-4">
                  可上課日子 Availability
                </p>
                <div className="max-w-xs mx-auto space-y-2.5">
                  {DAYS_OPTIONS.map((day) => (
                    <label
                      key={day}
                      className="flex items-center gap-3 text-sm sm:text-base text-slate-800 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={days.includes(day)}
                        onChange={() => toggleDay(day)}
                        className="w-4 h-4 rounded border-slate-300 text-[#25D366] focus:ring-[#25D366]"
                      />
                      <span>{day}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-slate-100">
                <label className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={acceptedPolicy}
                    onChange={(e) => setAcceptedPolicy(e.target.checked)}
                    className="mt-0.5 w-5 h-5 rounded border-slate-300 text-[#25D366] focus:ring-[#25D366]"
                  />
                  <span>
                    I accept{" "}
                    <Link
                      href="/zh/policies"
                      target="_blank"
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      {branchTitle}
                    </Link>{" "}
                    privacy policy. Information might be used to arrange your trial class.
                  </span>
                </label>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={!acceptedPolicy}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1db954] hover:bg-[#1aa34a] disabled:opacity-50 text-white font-extrabold text-base shadow-lg transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Submit on WhatsApp</span>
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
