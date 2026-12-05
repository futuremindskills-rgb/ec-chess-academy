import React from "react";
import type { Metadata } from "next";
import BranchLandingPage, { BranchLandingConfig } from "@/components/BranchLandingPage";
import { getPageMetadata } from "@/config/seo";

export const metadata: Metadata = getPageMetadata("yuenLongChessAcademy", "zh");

const yuenLongConfig: BranchLandingConfig = {
  id: "yuen-long",
  branchTag: "【元朗分校】",
  branchNameZh: "元朗分校",
  branchNameEn: "Yuen Long Branch",
  phoneDisplay: "+852 5406 6800",
  phoneRaw: "85254066800",
  whatsappPrefill:
    "你好！我想查詢【元朗分校】兒童國際象棋試堂及時間表（來自Google搜尋）",
  addressZh: "新界元朗壽富街 55 號元朗中心 218 室",
  addressEn: "Room 218, Yuen Long Centre, 55 Sau Fu Street, Yuen Long, NT",
  openingHoursZh: "星期一至日 09:00 – 19:00",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Yuen+Long+Centre+55+Sau+Fu+Street+Yuen+Long+Hong+Kong",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Yuen+Long+Centre,+55+Sau+Fu+Street,+Yuen+Long,+Hong+Kong&t=&z=16&ie=UTF8&iwloc=&output=embed",
  heroHeadline: "戒掉電子屏幕，培養終身專注力！元朗兒童國際象棋專業班",
  heroSubheadline:
    "國際棋聯（FIDE）認證教練親授｜小班教學（1:4–1:6）｜4–16歲零基礎至進階",
  heroCopy:
    "透過國際象棋，培養孩子的專注力、邏輯思維、解難能力及耐性。無論零基礎或已有下棋經驗，都可按年齡及程度安排合適的學習方向。元朗分校現正接受免費試堂及程度評估預約。",
  heroImage: "/yew.jpg",
  heroImageAlt: "EC Chess Academy 元朗分校兒童國際象棋課堂實況",
  galleryHeading: "元朗分校環境及上課實況",
  galleryCopy:
    "舒適、安全及專業的學習環境，讓新界區的孩子在輕鬆的氣氛中學習國際象棋。由專業教練指導，讓每位學生都能獲得適切的學習支援。",
  galleryImages: [
    { src: "/yew.jpg", alt: "EC Chess Academy 元朗分校課室環境" },
    { src: "/adv.jpg", alt: "元朗分校國際象棋策略及實戰課堂" },
    { src: "/demo.webp", alt: "元朗分校兒童國際象棋試堂評估" },
    { src: "/luo1.jpg", alt: "元朗分校學員課堂對弈練習" },
    { src: "/luo2.jpg", alt: "教練為元朗分校學員講解棋局" },
    { src: "/wong1.jpg", alt: "元朗分校小班棋藝互動教學" },
  ],
  ctaBranchLine: "元朗分校免費試堂名額現正接受預約！",
  achievementImages: [
    { src: "/jim4.jpg", alt: "EC Chess Academy 學員參與公開棋賽" },
    { src: "/jim5.jpg", alt: "學員於地區及全港賽事專注作賽" },
    { src: "/wei1.jpg", alt: "棋藝比賽頒獎及學員合照" },
    { src: "/wong2.jpg", alt: "EC Chess Academy 學員賽事嘉許及獎項" },
  ],
  testimonials: [
    {
      name: "卓桓",
      role: "精英學員",
      result: "全港公開賽冠軍",
      quote:
        "透過下棋時時刻留意棋局變化，可以有效訓練小朋友嘅專注力，對建立邏輯思維非常有幫助。",
      image: "/rev1.webp",
    },
    {
      name: "卓芊家長",
      role: "中環高級行政人員",
      result: "成功升讀名校",
      quote:
        "小朋友大腦正處於高速發育期，每盤棋都要深思熟慮，考慮每步棋嘅變數同影響，對鍛煉邏輯思維極之重要。",
      image: "/rev2.webp",
    },
    {
      name: "舜翹",
      role: "棋院學員",
      result: "青少年組前十名",
      quote:
        "數理能力對成長非常重要。一局棋往往要計算超過一百步，令我嘅計算能力有顯著提升。",
      image: "/rev3.webp",
    },
  ],
};

export default function YuenLongLandingPage() {
  return <BranchLandingPage config={yuenLongConfig} />;
}
