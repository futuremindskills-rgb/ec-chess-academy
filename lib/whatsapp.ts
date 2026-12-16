export const WHATSAPP_PHONES = {
  kowloon: "85246144561",
  yuenLong: "85254066800",
} as const;

export function getWebsiteWhatsAppUrl(
  branch: "kowloon" | "yuenLong",
  locale: string = "en"
): string {
  const isZh = locale === "zh";
  const phone = WHATSAPP_PHONES[branch];
  const message =
    branch === "kowloon"
      ? isZh
        ? "你好！我從 EC 卓思棋院網站查詢【九龍城分校】棋藝課程及免費試堂安排。"
        : "Hi! I'm enquiring from the EC Chess Academy website about Kowloon City Branch courses & a free trial class."
      : isZh
        ? "你好！我從 EC 卓思棋院網站查詢【元朗分校】棋藝課程及免費試堂安排。"
        : "Hi! I'm enquiring from the EC Chess Academy website about Yuen Long Branch courses & a free trial class.";

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
