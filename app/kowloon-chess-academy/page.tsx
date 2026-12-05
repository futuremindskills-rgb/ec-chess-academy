import React from "react";
import type { Metadata } from "next";
import BranchLandingPage, { BranchLandingConfig } from "@/components/BranchLandingPage";
import { getPageMetadata } from "@/config/seo";

export const metadata: Metadata = getPageMetadata("kowloonChessAcademy", "zh");

const kowloonConfig: BranchLandingConfig = {
  id: "kowloon-city",
  branchTag: "【九龍分校】",
  branchNameZh: "九龍分校",
  branchNameEn: "Kowloon City Branch",
  phoneDisplay: "+852 4614 4561",
  phoneRaw: "85246144561",
  whatsappPrefill:
    "你好！我想查詢【九龍分校】兒童國際象棋試堂及時間表（來自Google搜尋）",
  addressZh: "九龍城太子道西 348-352 號 Smart-A 薈學坊 3 樓 B 室",
  addressEn: "Room B, 3/F, Smart-A, 348-352 Prince Edward Road West, Kowloon City",
  openingHoursZh: "星期一至日 09:00 – 19:00",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=352+Prince+Edward+Road+West+Kowloon+City+Hong+Kong",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=352+Prince+Edward+Road+West,+Kowloon+City,+Hong+Kong&t=&z=16&ie=UTF8&iwloc=&output=embed",
  heroHeadline: "戒掉電子屏幕，培養終身專注力！九龍兒童國際象棋專業班",
  heroSubheadline:
    "國際棋聯（FIDE）認證教練親授｜小班教學（1:4–1:6）｜4–16歲零基礎至進階",
  heroCopy:
    "透過國際象棋，培養孩子的專注力、邏輯思維、解難能力及耐性。無論零基礎或已有下棋經驗，都可按年齡及程度安排合適的學習方向。九龍分校現正接受免費試堂及程度評估預約。",
  heroImage: "/kow.jpg",
  heroImageAlt: "EC Chess Academy 九龍分校兒童國際象棋課堂實況",
  galleryHeading: "九龍分校環境及上課實況",
  galleryCopy:
    "舒適、安全及專業的學習環境，讓孩子在輕鬆的氣氛中學習國際象棋。由專業教練指導，讓每位學生都能獲得適切的學習支援。",
  galleryImages: [
    { src: "/kow.jpg", alt: "EC Chess Academy 九龍城分校課室環境" },
    { src: "/1.webp", alt: "九龍分校小班國際象棋教學實況" },
    { src: "/2.webp", alt: "FIDE 認證教練指導兒童對弈" },
    { src: "/3.webp", alt: "九龍分校學員專注思考棋局" },
    { src: "/beginner.jpg", alt: "兒童國際象棋入門課堂練習" },
    { src: "/inter.jpg", alt: "九龍分校進階棋藝班及實戰訓練" },
  ],
  ctaBranchLine: "九龍分校免費試堂名額現正接受預約！",
  achievementImages: [
    { src: "/jim1.jpg", alt: "EC Chess Academy 學員參與香港國際象棋賽事" },
    { src: "/jim2.jpg", alt: "學員於學界及公開賽奪得獎項" },
    { src: "/jim3.jpg", alt: "兒童國際象棋比賽實戰現場" },
    { src: "/ng1.jpg", alt: "EC Chess Academy 學員領取比賽獎盃" },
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

export default function KowloonLandingPage() {
  return <BranchLandingPage config={kowloonConfig} />;
}
