import React from "react";
import type { Metadata } from "next";
import BranchLandingPage, { BranchLandingConfig } from "@/components/BranchLandingPage";
import { getPageMetadata } from "@/config/seo";

export const metadata: Metadata = getPageMetadata("yuenLongChessAcademy", "en");

const yuenLongConfig: BranchLandingConfig = {
  id: "yuen-long",
  branchTag: { zh: "【元朗分校】", en: "Yuen Long Branch" },
  branchName: { zh: "元朗分校", en: "Yuen Long Branch" },
  phoneDisplay: "+852 5406 6800",
  phoneRaw: "85254066800",
  whatsappPath: "/ecchessyuenlong",
  whatsappPrefill: {
    zh: "你好！我想查詢【元朗分校】兒童棋藝試堂及時間表（來自Google搜尋）",
    en: "Hi! I would like to enquire about the Yuen Long Branch kids chess, Xiangqi & Go free trial & schedule (from Google Search).",
  },
  addressZh: "新界元朗壽富街 55 號元朗中心 218 室",
  addressEn: "Room 218, Yuen Long Centre, 55 Sau Fu Street, Yuen Long, NT",
  openingHours: {
    zh: "星期一至日 09:00 – 19:00",
    en: "Monday – Sunday 09:00 – 19:00",
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Yuen+Long+Centre+55+Sau+Fu+Street+Yuen+Long+Hong+Kong",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Yuen+Long+Centre,+55+Sau+Fu+Street,+Yuen+Long,+Hong+Kong&t=&z=16&ie=UTF8&iwloc=&output=embed",
  heroHeadline: {
    zh: "戒掉電子屏幕，培養終身專注力！元朗兒童國際象棋專業班",
    en: "Replace Screen Time with Lifelong Focus! Yuen Long Kids Chess Classes",
  },
  heroSubheadline: {
    zh: "國際棋聯（FIDE）認證教練親授｜小班教學（1:4–1:6）｜4–16歲零基礎至進階",
    en: "FIDE-Certified Coaches | Small Classes (1:4–1:6) | Ages 4–16 Beginner to Advanced",
  },
  heroCopy: {
    zh: "透過國際象棋，培養孩子的專注力、邏輯思維、解難能力及耐性。無論零基礎或已有下棋經驗，都可按年齡及程度安排合適的學習方向。元朗分校現正接受免費試堂及程度評估預約。",
    en: "Build your child's concentration, logical thinking, problem-solving, and patience through International Chess. Whether a complete beginner or experienced player, our Yuen Long Branch is now accepting bookings for free trial lessons and level assessments.",
  },
  heroImage: "/yew.jpg",
  heroImageAlt: {
    zh: "EC Chess Academy 元朗分校兒童國際象棋課堂實況",
    en: "Children learning International Chess at EC Chess Academy Yuen Long Branch",
  },
  galleryHeading: {
    zh: "元朗分校環境及上課實況",
    en: "Yuen Long Branch Environment & Classroom Moments",
  },
  galleryCopy: {
    zh: "舒適、安全及專業的學習環境，讓新界區的孩子在輕鬆的氣氛中學習國際象棋。由專業教練指導，讓每位學生都能獲得適切的學習支援。",
    en: "A welcoming, well-equipped learning environment in Yuen Long where New Territories students receive attentive coaching from FIDE-certified trainers.",
  },
  galleryImages: [
    {
      src: "/yew.jpg",
      alt: {
        zh: "EC Chess Academy 元朗分校課室環境",
        en: "EC Chess Academy Yuen Long classroom",
      },
    },
    {
      src: "/11.jpg",
      alt: {
        zh: "元朗分校國際象棋策略及實戰課堂",
        en: "Chess strategy & practice class at Yuen Long Branch",
      },
    },
    {
      src: "/10.jpg",
      alt: {
        zh: "元朗分校兒童棋藝試堂評估",
        en: "Kids chess trial assessment in classroom at Yuen Long Branch",
      },
    },
    {
      src: "/luo1.jpg",
      alt: {
        zh: "元朗分校學員課堂對弈練習",
        en: "Students playing practice games at Yuen Long Branch",
      },
    },
    {
      src: "/luo2.jpg",
      alt: {
        zh: "教練為元朗分校學員講解棋局",
        en: "Coach explaining chess positions at Yuen Long Branch",
      },
    },
    {
      src: "/wong1.jpg",
      alt: {
        zh: "元朗分校小班棋藝互動教學",
        en: "Interactive small-group chess lesson at Yuen Long Branch",
      },
    },
  ],
  ctaBranchLine: {
    zh: "元朗分校免費試堂名額現正接受預約！",
    en: "Yuen Long Branch free trial spots are open for booking!",
  },
  achievementImages: [
    {
      src: "/jim4.jpg",
      alt: {
        zh: "EC Chess Academy 學員參與公開棋賽",
        en: "EC Chess Academy students competing in open chess tournaments",
      },
    },
    {
      src: "/jim5.jpg",
      alt: {
        zh: "學員於地區及全港賽事專注作賽",
        en: "Students focused during regional and Hong Kong competitions",
      },
    },
    {
      src: "/wei1.jpg",
      alt: {
        zh: "棋藝比賽頒獎及學員合照",
        en: "Chess tournament award ceremony and student group photo",
      },
    },
    {
      src: "/wong2.jpg",
      alt: {
        zh: "EC Chess Academy 學員賽事嘉許及獎項",
        en: "EC Chess Academy student tournament recognition and trophies",
      },
    },
  ],
  testimonials: [
    {
      name: { zh: "卓桓", en: "Zhuo Huan" },
      role: { zh: "精英學員", en: "Elite Student" },
      result: { zh: "全港公開賽冠軍", en: "1st Place, HK Open" },
      quote: {
        zh: "透過下棋時時刻留意棋局變化，可以有效訓練小朋友嘅專注力，對建立邏輯思維非常有幫助。",
        en: "Developing a child's focus can be achieved by constantly paying attention to the situation on the board. This also helps in logical thinking.",
      },
      image: "/rev1.webp",
    },
    {
      name: { zh: "卓芊家長", en: "Zhuo Qian's Parent" },
      role: { zh: "中環高級行政人員", en: "Executive @ Central HK" },
      result: { zh: "成功升讀名校", en: "Elite School Admission" },
      quote: {
        zh: "小朋友大腦正處於高速發育期，每盤棋都要深思熟慮，考慮每步棋嘅變數同影響，對鍛煉邏輯思維極之重要。",
        en: "A child's brain is in a phase of rapid growth. Each game requires thinking about the course of each move, developing vital logical skills.",
      },
      image: "/rev2.webp",
    },
    {
      name: { zh: "舜翹", en: "Shun Keng" },
      role: { zh: "棋院學員", en: "Academy Student" },
      result: { zh: "青少年組前十名", en: "Top 10 Junior" },
      quote: {
        zh: "數理能力對成長非常重要。一局棋往往要計算超過一百步，令我嘅計算能力有顯著提升。",
        en: "Developing mathematical skills is important. A game requires calculating many moves ahead, which improved my calculation abilities significantly.",
      },
      image: "/rev3.webp",
    },
  ],
};

export default function YuenLongLandingPage() {
  return <BranchLandingPage config={yuenLongConfig} />;
}
