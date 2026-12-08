import React from "react";
import type { Metadata } from "next";
import BranchLandingPage, { BranchLandingConfig } from "@/components/BranchLandingPage";
import { getPageMetadata } from "@/config/seo";

export const metadata: Metadata = getPageMetadata("kowloonChessAcademy", "en");

const kowloonConfig: BranchLandingConfig = {
  id: "kowloon-city",
  branchTag: { zh: "【九龍分校】", en: "Kowloon Branch" },
  branchName: { zh: "九龍分校", en: "Kowloon Branch" },
  phoneDisplay: "+852 4614 4561",
  phoneRaw: "85246144561",
  whatsappPath: "/ecchesskowloon",
  whatsappPrefill: {
    zh: "你好！我想查詢【九龍分校】兒童棋藝試堂及時間表（來自Google搜尋）",
    en: "Hi! I would like to enquire about the Kowloon Branch kids chess, Xiangqi & Go free trial & schedule (from Google Search).",
  },
  addressZh: "九龍城太子道西 348-352 號 Smart-A 薈學坊 3 樓 B 室",
  addressEn: "Room B, 3/F, Smart-A, 348-352 Prince Edward Road West, Kowloon City",
  openingHours: {
    zh: "星期一至日 09:00 – 19:00",
    en: "Monday – Sunday 09:00 – 19:00",
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=352+Prince+Edward+Road+West+Kowloon+City+Hong+Kong",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=352+Prince+Edward+Road+West,+Kowloon+City,+Hong+Kong&t=&z=16&ie=UTF8&iwloc=&output=embed",
  heroHeadline: {
    zh: "戒掉電子屏幕，培養終身專注力！九龍兒童國際象棋專業班",
    en: "Replace Screen Time with Lifelong Focus! Kowloon Kids Chess Classes",
  },
  heroSubheadline: {
    zh: "國際棋聯（FIDE）認證教練親授｜小班教學（1:4–1:6）｜4–16歲零基礎至進階",
    en: "FIDE-Certified Coaches | Small Classes (1:4–1:6) | Ages 4–16 Beginner to Advanced",
  },
  heroCopy: {
    zh: "透過國際象棋，培養孩子的專注力、邏輯思維、解難能力及耐性。無論零基礎或已有下棋經驗，都可按年齡及程度安排合適的學習方向。九龍分校現正接受免費試堂及程度評估預約。",
    en: "Build your child's concentration, logical thinking, problem-solving, and patience through International Chess. Whether a complete beginner or experienced player, our Kowloon Branch is now accepting bookings for free trial lessons and level assessments.",
  },
  heroImage: "/kow.jpg",
  heroImageAlt: {
    zh: "EC Chess Academy 九龍分校兒童國際象棋課堂實況",
    en: "Children learning International Chess at EC Chess Academy Kowloon Branch",
  },
  galleryHeading: {
    zh: "九龍分校環境及上課實況",
    en: "Kowloon Branch Environment & Classroom Moments",
  },
  galleryCopy: {
    zh: "舒適、安全及專業的學習環境，讓孩子在輕鬆的氣氛中學習國際象棋。由專業教練指導，讓每位學生都能獲得適切的學習支援。",
    en: "A comfortable, safe, and dedicated learning space in Kowloon City where students learn with attentive guidance from experienced FIDE-certified coaches.",
  },
  galleryImages: [
    {
      src: "/kow.jpg",
      alt: {
        zh: "EC Chess Academy 九龍城分校課室環境",
        en: "EC Chess Academy Kowloon City classroom",
      },
    },
    {
      src: "/1.webp",
      alt: {
        zh: "九龍分校小班國際象棋教學實況",
        en: "Small-group chess coaching at Kowloon Branch",
      },
    },
    {
      src: "/2.webp",
      alt: {
        zh: "FIDE 認證教練指導兒童對弈",
        en: "FIDE-certified coach guiding young students",
      },
    },
    {
      src: "/3.webp",
      alt: {
        zh: "九龍分校學員專注思考棋局",
        en: "Students focusing on chess strategy at Kowloon Branch",
      },
    },
    {
      src: "/12.jpg",
      alt: {
        zh: "兒童國際象棋入門課堂練習",
        en: "Beginner kids International Chess practice in classroom",
      },
    },
    {
      src: "/13.jpg",
      alt: {
        zh: "九龍分校學員專注練習棋藝習題",
        en: "Students solving chess tactic worksheets at Kowloon Branch",
      },
    },
  ],
  ctaBranchLine: {
    zh: "九龍分校免費試堂名額現正接受預約！",
    en: "Kowloon Branch free trial spots are open for booking!",
  },
  achievementImages: [
    {
      src: "/jim1.jpg",
      alt: {
        zh: "EC Chess Academy 學員參與香港國際象棋賽事",
        en: "EC Chess Academy students competing in Hong Kong chess tournaments",
      },
    },
    {
      src: "/jim2.jpg",
      alt: {
        zh: "學員於學界及公開賽奪得獎項",
        en: "Students winning awards at school and open tournaments",
      },
    },
    {
      src: "/jim3.jpg",
      alt: {
        zh: "兒童國際象棋比賽實戰現場",
        en: "Kids International Chess tournament match in action",
      },
    },
    {
      src: "/ng1.jpg",
      alt: {
        zh: "EC Chess Academy 學員領取比賽獎盃",
        en: "EC Chess Academy student receiving tournament trophy",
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

export default function KowloonLandingPage() {
  return <BranchLandingPage config={kowloonConfig} />;
}
