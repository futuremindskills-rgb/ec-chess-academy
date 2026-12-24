export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSection {
  id?: string;
  heading?: string;
  paragraphs?: string[];
  bullets?: { label: string; detail: string }[];
  table?: ArticleTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface FeaturedArticle {
  id: string;
  slug: string;
  legacySlug?: string;
  featured: boolean;
  date: string;
  image: string;
  en: {
    title: string;
    seoTitle: string;
    excerpt: string;
    keywords: string[];
    category: string;
    readTime: string;
    sections: ArticleSection[];
    faqs: ArticleFaq[];
    content: string;
  };
  zh: {
    title: string;
    seoTitle: string;
    excerpt: string;
    keywords: string[];
    category: string;
    readTime: string;
    sections: ArticleSection[];
    faqs: ArticleFaq[];
    content: string;
  };
}

export const FEATURED_ARTICLES: FeaturedArticle[] = [
  {
    id: "featured-why-choose-ec-chess",
    slug: "為什麼選擇卓思棋院-香港兒童國際象棋培訓",
    legacySlug: "why-choose-ec-chess-academy",
    featured: true,
    date: "2026-12-24T09:00:00.000Z",
    image: "/why-choose-ec-chess.jpg",
    en: {
      title:
        "Why Choose EC Chess Academy? Inside Hong Kong's FIDE-Standard Approach to Raising Thinkers",
      seoTitle:
        "Why Choose EC Chess Academy HK | Kids Chess Classes & FIDE Coaches",
      excerpt:
        "Most chess classes teach kids how the pieces move and leave the rest to guesswork. Compare EC Chess Academy's FIDE-certified coaches, 1:4–1:6 small groups, and 3-tier curriculum across Kowloon City, Yuen Long & Shek Mun.",
      keywords: [
        "why choose ec chess academy",
        "kids chess classes hong kong",
        "chess hong kong",
        "fide chess coach hong kong",
        "chess lessons kowloon city",
        "chess classes yuen long",
        "chess classes shek mun",
      ],
      category: "Chess & Logic",
      readTime: "8 min read",
      sections: [
        {
          paragraphs: [
            "Walk into almost any after-school activity centre in Hong Kong and you will hear the same pitch: chess makes children smarter, sharper, and more focused. The claim is popular because the underlying idea is sound—chess genuinely rewards patience, pattern recognition, and forward planning. Yet any parent who has watched a child sit through a generic hobby club knows the gap between promise and reality. When twenty students share a room with one instructor and play unguided games for an hour, they do not learn calculation; they simply repeat the same rushed mistakes faster.",
            "Since 2010, EC Chess Academy HK has built its reputation on closing that gap. Across our campuses in Kowloon City, Yuen Long, and our Shek Mun teaching point in Sha Tin, our classes are designed around a single principle: children develop real strategic confidence when they are taught how to think, not just what move to play.",
          ],
        },
        {
          id: "fide-coaching",
          heading:
            "1. Learn From Active Masters & FIDE-Certified Educators—Not Hobbyists",
          paragraphs: [
            "Teaching a seven-year-old and playing strong chess yourself are two very different skills. A great academy needs both. Led by Head Coach Herman Wong, EC Chess Academy brings together active Division A players, FIDE National Instructors (NI), FIDE National Arbiters (NA), and full-English international coaches such as Alexis Villanueva and Alikhan Nurgazy.",
            "Why does FIDE certification matter to a parent whose child is just starting out? Because FIDE-trained instructors follow an internationally vetted pedagogical sequence. Instead of overwhelming a beginner with memorised grandmaster traps, they diagnose how a child currently scans the board, spot blind spots early, and build habits that hold up under real tournament pressure.",
          ],
          callout: {
            title: "Differentiated Learning in Every Classroom",
            body: "No two students absorb patterns at the same speed. Our small-group format (1:4 to 1:6 teacher-to-student ratio) allows coaches to adjust puzzles, tempo, and feedback to each child in real time.",
          },
        },
        {
          id: "comparison",
          heading: "2. How EC Chess Academy Compares to Typical Hobby Clubs",
          paragraphs: [
            "When evaluating kids chess classes in Hong Kong, the difference comes down to coaching accountability, class ratio, and whether every lesson builds toward a measurable skill. Here is how our structured model compares:",
          ],
          table: {
            caption: "EC Chess Academy HK vs. Typical Chess Hobby Clubs",
            headers: [
              "Feature",
              "Typical Hobby Club",
              "EC Chess Academy HK",
            ],
            rows: [
              [
                "Instructor Credentials",
                "General tutors or uncertified casual players",
                "FIDE National Instructors (NI), Arbiters (NA) & Division A Masters",
              ],
              [
                "Class Ratio",
                "Large groups (1:12 to 1:20+)",
                "Small groups (1:4 to 1:6) for individual attention",
              ],
              [
                "Curriculum",
                "Ad-hoc puzzles + unguided free play",
                "3-tier FIDE-standard progression (Beginner → Tactical → Elite)",
              ],
              [
                "Teaching Language",
                "Usually single language only",
                "Bilingual Cantonese / Mandarin & full-English coaching options",
              ],
              [
                "Tournament Pathway",
                "Rarely guided or structured",
                "Full prep for HK Inter-School, Open & FIDE-rated events",
              ],
              [
                "Entry Assessment",
                "Immediate placement by age only",
                "Complimentary Free Trial & level assessment before placement",
              ],
            ],
          },
        },
        {
          id: "curriculum",
          heading: "3. A Three-Tier Curriculum With Clear Milestones",
          paragraphs: [
            "Parents often ask how they will know whether their child is actually progressing. Rather than treating chess as an endless loop of casual games, EC Chess Academy organises International Chess into three structured stages:",
          ],
          bullets: [
            {
              label: "Level 01 — Beginner (The Pawn's Journey)",
              detail:
                "Built for absolute beginners aged 3.5 and up. Students learn piece values, algebraic board notation, king safety, and foundational checkmates while building the patience to sit and check for threats before moving.",
            },
            {
              label: "Level 02 — Intermediate (Tactical Combat)",
              detail:
                "Bridges casual play and competitive readiness. Children master core tactical motifs—forks, pins, skewers, and discovered attacks—alongside practical opening principles, pawn structures, and tournament clock management.",
            },
            {
              label: "Level 03 — Advanced (Elite Mastery)",
              detail:
                "Grounded in FIDE tournament standards. Students study grandmaster game analysis, prophylactic thinking ('what is my opponent planning?'), complex endgames, and preparation for Hong Kong inter-school and FIDE-rated events.",
            },
          ],
          table: {
            caption: "Program Overview by Stage & Hong Kong Campus",
            headers: [
              "Level",
              "Recommended Age",
              "Core Focus",
              "Format & Locations",
            ],
            rows: [
              [
                "Beginner",
                "Ages 3.5 – 7+",
                "Piece values, king safety, basic checkmates & notation",
                "Kowloon City, Yuen Long, Shek Mun & Online",
              ],
              [
                "Intermediate",
                "Ages 7 – 12+",
                "Tactical motifs, opening repertoire & clock management",
                "Kowloon City, Yuen Long, Shek Mun & Online",
              ],
              [
                "Advanced",
                "Ages 9 – 16+",
                "Prophylaxis, endgame mastery & FIDE Elo tournament prep",
                "Kowloon City, Yuen Long & Online",
              ],
            ],
          },
        },
        {
          id: "habits",
          heading: "4. Habits That Carry Beyond the 64 Squares",
          paragraphs: [
            "We never make exaggerated promises about exam grades. What we see every week in the classroom is something more grounded and lasting: children learning how to pause before reacting. In chess, touching a piece hastily costs a game. Over time, students internalise a three-step mental checklist—check opponent threats, compare candidate moves, and verify the consequence—before their hand ever leaves their lap.",
            "Just as important is emotional resilience. Every young player blunders a queen sooner or later. With a calm coach guiding post-game review, students learn to treat mistakes as information rather than failure, shake hands respectfully after a tough round, and focus on the next position.",
          ],
        },
        {
          id: "tournaments",
          heading: "5. A Proven Pathway to Hong Kong & FIDE Tournaments",
          paragraphs: [
            "For students who catch the competitive spark, structured practice quickly turns into measurable milestones. EC Chess Academy students regularly compete—and medal—across Hong Kong inter-school championships, DCD open events, TCA novice divisions, and FIDE-rated tournaments, with dedicated guidance from our arbiters and coaches on tournament etiquette, time control, and round-by-round preparation.",
          ],
        },
        {
          id: "campuses",
          heading: "6. Accessible Across Hong Kong—Plus Free Trial Assessments",
          paragraphs: [
            "Whether your family is based in Kowloon City (Smart-A, 348–352 Prince Edward Road West), Yuen Long (Room 218, Yuen Long Centre), or Sha Tin / Shek Mun (Phonics Lab Education, Kings Wing Plaza 2), or prefers interactive online lessons from home, every student starts the same way: with a complimentary free trial class and level assessment. Our coaches meet your child, gauge their current focus and board familiarity, and recommend the exact class level where they will feel both challenged and encouraged.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the best age for my child to start chess at EC Chess Academy?",
          answer:
            "We welcome students from age 3.5 up to teenagers (16+). Young beginners start with playful, structured board familiarity and focus-building, while older beginners move quickly into rules, tactics, and guided games.",
        },
        {
          question: "Do you offer a free trial class before enrolling?",
          answer:
            "Yes. New students can book a complimentary free trial class and level assessment at our Kowloon City, Yuen Long, or Shek Mun locations (or online), so our coaches can recommend the most suitable group.",
        },
        {
          question: "Are classes taught in English or Cantonese?",
          answer:
            "We offer both! Parents can choose Cantonese/bilingual classes or full-English sessions led by our international FIDE-certified coaches.",
        },
        {
          question: "Do students need any prior experience or their own chess set?",
          answer:
            "No prior experience is needed for our Beginner track, and all chess boards, pieces, and teaching materials are provided in the classroom.",
        },
      ],
      content:
        "Since 2010, EC Chess Academy HK has helped Hong Kong students build genuine focus, tactical calculation, and tournament composure through FIDE-certified coaching, a clear three-tier curriculum, and small-group classes across Kowloon City, Yuen Long, and Shek Mun.",
    },
    zh: {
      title:
        "為什麼選擇 EC 卓思棋院？從 FIDE 國際標準看香港兒童棋藝培訓的真正關鍵",
      seoTitle:
        "為什麼選擇 EC 卓思棋院 | 香港兒童國際象棋班及 FIDE 認證教練",
      excerpt:
        "市面上不少棋藝班只教棋子走法便讓學生自由對弈。本文以表格對比一般興趣班與 EC 卓思棋院在 FIDE 認證師資、1:4–1:6 小班教學及三級課程上的分別，助家長為孩子揀選真正合適的香港棋院。",
      keywords: [
        "為什麼選擇卓思棋院",
        "香港國際象棋班",
        "兒童國際象棋課程",
        "FIDE 認證教練",
        "九龍城棋院",
        "元朗棋院",
        "沙田石門棋藝班",
        "免費試堂",
      ],
      category: "棋藝與邏輯",
      readTime: "8 分鐘閱讀",
      sections: [
        {
          paragraphs: [
            "在香港，幾乎每間課外活動中心都會告訴家長：學國際象棋可以提升專注力與邏輯思維。這句話本身沒有錯，但許多家長陪孩子上過一般興趣班後都會發現一個落差——如果一間課室有二十名學生、只有一位導師，每堂課只是隨意對弈一小時，孩子學到的往往不是深度思考，而是重複犯下同樣的倉卒錯誤。",
            "自 2010 年起，EC 卓思棋院（香港）一直致力縮窄這個落差。無論是在九龍城、元朗分校，還是沙田石門教學點，我們的核心理念始終如一：真正的棋藝教育，不是叫孩子背誦幾步開局，而是系統化地訓練他們「如何思考」。",
          ],
        },
        {
          id: "fide-coaching",
          heading:
            "一、現役甲組棋手與 FIDE 認證導師團隊，懂下棋更懂教小朋友",
          paragraphs: [
            "自己棋力高強，與懂得引導 4 至 16 歲孩子思考，是兩項截然不同的專業。由總教練黃寶權（Herman Wong）帶領，EC 卓思棋院匯聚了現役香港甲組棋手、國際棋聯（FIDE）國家級訓練員（NI）、國家級裁判（NA），以及全英語外籍導師團隊（包括 Alexis Villanueva、Alikhan Nurgazy 等）。",
            "為什麼 FIDE 認證對初學兒童同樣重要？因為受過國際標準教學培訓的教練，不會用艱深的大師定式去嚇怕初學者，而是懂得觀察孩子掃描棋盤的習慣，及早糾正「只顧自己進攻、忽略對手威脅」的盲點。",
          ],
          callout: {
            title: "小班差異化教學（1:4 – 1:6）",
            body: "每位孩子的思考節奏都不同。我們堅持 1:4 至 1:6 小班比例，讓教練能根據學員的即時反應調整題目難度與講解節奏，確保每位學生都跟得上、有進步。",
          },
        },
        {
          id: "comparison",
          heading: "二、EC 卓思棋院 vs. 一般棋藝興趣班：家長必看對比表",
          paragraphs: [
            "為孩子選擇香港國際象棋班時，關鍵往往在於師資認證、師生比例以及課程是否具備清晰的晉升階梯。以下是本院教學模式與一般興趣班的實際分別：",
          ],
          table: {
            caption: "EC 卓思棋院與一般興趣班教學對比",
            headers: ["比較項目", "一般棋藝興趣班", "EC 卓思棋院（香港）"],
            rows: [
              [
                "導師資歷",
                "普通興趣導師或業餘棋手",
                "FIDE 國家級訓練員 (NI)、國家級裁判 (NA) 及甲組大師",
              ],
              [
                "師生比例",
                "大班教學（1:12 至 1:20 以上）",
                "小班教學（1:4 至 1:6），個別跟進每位學員",
              ],
              [
                "課程架構",
                "零散棋題加上自由對弈",
                "FIDE 標準三級進階體系（入門 → 戰術 → 精英）",
              ],
              [
                "授課語言",
                "通常僅設單一語言",
                "提供廣東話／雙語及全英語外籍教練班別",
              ],
              [
                "賽事支援",
                "較少系統化比賽指導",
                "涵蓋全港校際賽、公開賽及 FIDE 等級分賽事備戰",
              ],
              [
                "入學安排",
                "只按年齡直接編班",
                "提供免費試堂及棋力評估，按實際程度分班",
              ],
            ],
          },
        },
        {
          id: "curriculum",
          heading: "三、清晰的三級進階體系，看得見每一步成長",
          paragraphs: [
            "家長最常問的問題之一是：「我怎樣知道孩子真的有進步？」EC 卓思棋院將國際象棋課程劃分為三個清晰的階段，確保學員每一步都有明確目標：",
          ],
          bullets: [
            {
              label: "級別 01 — 入門階段（兵卒起步）",
              detail:
                "適合 3.5 歲或以上零基礎學員。重點掌握棋子價值、棋譜記譜、王的安全及基本將殺技巧，同時建立「落子前先觀察」的耐性。",
            },
            {
              label: "級別 02 — 中級階段（戰術對弈）",
              detail:
                "從興趣銜接至實戰競技。學員將系統學習雙重攻擊（Fork）、牽制（Pin）、串打（Skewer）及閃擊等核心戰術，並掌握開局原則、兵形結構與比賽計時鐘運用。",
            },
            {
              label: "級別 03 — 高級階段（精英精進）",
              detail:
                "全面接軌 FIDE 國際標準。深入研習大師對局複盤、預防性思維（Prophylaxis，即預判對手意圖）、複雜殘局技巧，並針對全港學界賽及 FIDE 等級分賽事進行備戰。",
            },
          ],
          table: {
            caption: "各級課程內容與香港上課地點一覽",
            headers: ["課程級別", "建議年齡", "核心訓練重點", "上課地點及模式"],
            rows: [
              [
                "入門班",
                "3.5 – 7 歲以上",
                "棋子價值、王的安全、基本將殺及記譜",
                "九龍城、元朗、沙田石門及線上課堂",
              ],
              [
                "中級戰術班",
                "7 – 12 歲以上",
                "戰術組合、開局體系及計時鐘時間管理",
                "九龍城、元朗、沙田石門及線上課堂",
              ],
              [
                "高級精英班",
                "9 – 16 歲以上",
                "預防性思維、複雜殘局及 FIDE 等級分備戰",
                "九龍城、元朗及線上課堂",
              ],
            ],
          },
        },
        {
          id: "habits",
          heading: "四、從 64 格棋盤帶到日常生活的好習慣",
          paragraphs: [
            "我們從不作誇張的學業成績保證，但每週在課室裡最真實的改變，是孩子學會了「三思而後行」。在棋盤上，衝動摸子往往意味著失子或輸棋；經過訓練，學員會逐漸養成一套內在檢查程序——先看對手威脅、比較兩三個候選着法、再確認後續變化，最後才落子。",
            "同樣寶貴的是面對失誤的抗逆力。沒有棋手不曾走錯棋，在教練冷靜的覆盤引導下，孩子學會把失誤當成修正策略的線索，輸棋後仍能有禮貌地與對手握手，專注準備下一盤。",
          ],
        },
        {
          id: "tournaments",
          heading: "五、清晰的香港及國際賽事晉升路徑",
          paragraphs: [
            "當孩子對對弈產生濃厚興趣，系統化的訓練很快會轉化為賽場上的自信。EC 卓思棋院的學員經常在全港校際賽、DCD 公開賽、TCA 新手組及各類公開錦標賽中奪得佳績；同時由具備 FIDE 裁判資格的導師親自教授賽場禮儀、時間分配與臨場心態調整，讓孩子首次參賽也能從容應對。",
          ],
        },
        {
          id: "campuses",
          heading: "六、港九新界便利校區，歡迎預約免費試堂及評估",
          paragraphs: [
            "無論您居住在九龍城（太子道西 348–352 號 Smart-A 3/B 室）、元朗（元朗中心 218 室）、沙田石門（京瑞廣場 2 期 Phonics Lab 教學點），或是希望安排互動線上課程，每位新生都可以先預約「免費試堂及棋力評估」。教練會先了解孩子的年齡、專注習慣及現有程度，再為您推薦最合適的班別，讓孩子在充滿鼓勵與挑戰的環境中踏出第一步。",
          ],
        },
      ],
      faqs: [
        {
          question: "小朋友幾多歲適合開始在 EC 卓思棋院學習國際象棋？",
          answer:
            "我們歡迎 3.5 歲至 16 歲以上的兒童及青少年報讀。幼兒初學者會從趣味棋盤認知及專注力訓練起步，年紀較大的初學者則會按節奏循序學習規則、戰術與對弈。",
        },
        {
          question: "報讀前可以預約免費試堂嗎？",
          answer:
            "可以。新生可預約九龍城、元朗或沙田石門（或線上）的免費試堂及棋力評估，讓教練根據孩子的程度推薦最合適的班別。",
        },
        {
          question: "課堂以廣東話還是英語授課？",
          answer:
            "兩者均有提供。家長可按需要選擇廣東話／雙語課堂，或由外籍 FIDE 認證導師執教的全英語班別。",
        },
        {
          question: "零基礎學員需要自備棋盤或棋具嗎？",
          answer:
            "不需要。入門班歡迎完全零基礎的孩子報讀，課堂及試堂所需的所有棋盤、棋子及教材均由本院提供。",
        },
      ],
      content:
        "自 2010 年起，EC 卓思棋院（香港）致力透過 FIDE 認證師資、三級進階課程及小班教學，於九龍城、元朗及沙田石門為香港兒童提供專業國際象棋培訓，歡迎預約免費試堂。",
    },
  },
];

export function getFeaturedArticleBySlug(
  slug: string
): FeaturedArticle | undefined {
  return FEATURED_ARTICLES.find((a) => a.slug === slug || a.legacySlug === slug);
}
