import { NextRequest, NextResponse } from "next/server";

const YUEN_LONG_PHONE = "85254066800";

const MESSAGES = {
  zh: "你好！我想查詢【元朗分校】兒童棋藝試堂及時間表（來自Google搜尋）",
  en: "Hi! I would like to enquire about the Yuen Long Branch kids chess, Xiangqi & Go free trial & schedule (from Google Search).",
};

export function GET(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang") === "en" ? "en" : "zh";
  const text = encodeURIComponent(MESSAGES[lang]);
  return NextResponse.redirect(`https://wa.me/${YUEN_LONG_PHONE}?text=${text}`, 302);
}
