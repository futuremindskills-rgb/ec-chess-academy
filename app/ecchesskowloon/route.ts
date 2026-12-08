import { NextRequest, NextResponse } from "next/server";

const KOWLOON_PHONE = "85246144561";

const MESSAGES = {
  zh: "你好！我想查詢【九龍分校】兒童棋藝試堂及時間表（來自Google搜尋）",
  en: "Hi! I would like to enquire about the Kowloon Branch kids chess, Xiangqi & Go free trial & schedule (from Google Search).",
};

export function GET(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang") === "en" ? "en" : "zh";
  const text = encodeURIComponent(MESSAGES[lang]);
  return NextResponse.redirect(`https://wa.me/${KOWLOON_PHONE}?text=${text}`, 302);
}
