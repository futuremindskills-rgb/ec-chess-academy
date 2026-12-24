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
        "Why Choose EC Chess Academy? 6 Things Hong Kong Parents Look For in Chess Classes",
      seoTitle:
        "Why Choose EC Chess Academy HK | Kids Chess Classes (Ages 4–16)",
      excerpt:
        "Choosing a chess academy in Hong Kong? See how EC Chess Academy teaches ages 4–16 with named FIDE-certified instructors, a 3-tier curriculum, 1:4–1:6 small groups, and verified Hong Kong tournament results.",
      keywords: [
        "why choose ec chess academy",
        "kids chess classes hong kong",
        "chess hong kong",
        "fide national instructor hong kong",
        "chess lessons kowloon city",
        "chess classes yuen long",
        "chess classes shek mun",
      ],
      category: "Chess & Logic",
      readTime: "7 min read",
      sections: [
        {
          paragraphs: [
            "Parents in Hong Kong often hear the same promise about chess: it improves focus, patience, and logical thinking. The idea is sound, yet sitting a child in a large room to play unguided games rarely builds real calculation. Children only develop strategic confidence when an instructor teaches them how to scan the board, weigh candidate moves, and learn from mistakes.",
            "Since 2010, EC Chess Academy HK has taught students aged 4–16 across Kowloon City, Yuen Long, and Shek Mun (Sha Tin) with a clear focus on structured thinking rather than guesswork.",
          ],
        },
        {
          id: "coaches",
          heading: "1. Named Coaches With Verified Credentials",
          paragraphs: [
            "Playing strong chess and teaching young learners require different strengths. Our coaching team combines certified instruction with active competitive experience:",
          ],
          bullets: [
            {
              label: "Herman Wong (黃寶權) — Course Director & Head Coach",
              detail:
                "Holds the FIDE National Instructor (NI) coaching title and National Arbiter (NA) qualification (awarded by the national federation), with 10+ years of teaching experience and a former Hong Kong Division A Chinese Chess rating of 2280.",
            },
            {
              label: "Gary Yuen (袁維堯) — Curriculum Consultant",
              detail:
                "Active Hong Kong Division A (top-tier local league) Chinese Chess player (rating 2102) with over 15 years of competitive experience.",
            },
            {
              label: "Alexis Villanueva — Full-English International Chess Coach",
              detail:
                "Leads 100% English-medium chess classes and has previously coached school teams at Diocesan Girls' School (DGS), PLK Choi Kai Yau School (Primary), and Australian International School Hong Kong (AISHK).",
            },
          ],
          callout: {
            title: "Small-Group Ratio (1:4 to 1:6)",
            body: "Keeping classes to 4–6 students per coach allows instructors to spot individual blind spots—such as rushing moves or missing opponent threats—and adjust exercises in real time.",
          },
        },
        {
          id: "checklist",
          heading: "2. Six Questions to Ask Any Chess Academy in Hong Kong",
          paragraphs: [
            "Rather than relying on marketing slogans, here are six practical questions parents can ask when comparing chess classes in Hong Kong, alongside how EC Chess Academy handles each one:",
          ],
          table: {
            caption: "Parent Checklist: What to Ask Before Enrolling",
            headers: ["Question to Ask", "How EC Chess Academy Approaches It"],
            rows: [
              [
                "Who is actually teaching my child?",
                "Led by FIDE National Instructor Herman Wong alongside school-team and Division A coaches.",
              ],
              [
                "How many students share one coach?",
                "1:4 to 1:6 small-group classes so every student receives direct feedback.",
              ],
              [
                "How are beginners grouped?",
                "Placed by age (4–16) and current familiarity after a trial assessment.",
              ],
              [
                "What language is used in class?",
                "Bilingual Cantonese / Mandarin classes and full-English sessions are both available.",
              ],
              [
                "Is there a clear path beyond casual play?",
                "Our 3-tier curriculum moves from piece rules to tactics, game review, and competitions.",
              ],
              [
                "Can we try a class before committing?",
                "Yes—new students can book a free trial class and level assessment.",
              ],
            ],
          },
        },
        {
          id: "curriculum",
          heading: "3. Our 3-Tier Curriculum for Ages 4–16",
          paragraphs: [
            "Our International Chess syllabus is organised into three progressive stages so parents can see what their child is working on at each step:",
          ],
          bullets: [
            {
              label: "Beginner (Ages 4–6) — Rules, Movement & Board Habits",
              detail:
                "Young beginners start with board recognition, how each piece moves and captures, basic rules, king safety, and simple checkmates—building patience before touching a piece. Algebraic notation is introduced gradually once movement is secure.",
            },
            {
              label: "Intermediate (Ages 7–11) — Tactics & Guided Play",
              detail:
                "Covers opening principles, core tactical motifs (forks, pins, skewers), pawn structures, algebraic notation, and tournament clock management during guided practice games.",
            },
            {
              label: "Advanced (Ages 12–16) — Strategy, Endgames & Competition Prep",
              detail:
                "Focuses on prophylactic thinking ('what is my opponent planning?'), post-game review, complex endgames, and preparation for Hong Kong inter-school and rated tournaments.",
            },
          ],
          table: {
            caption: "EC Chess Academy Curriculum & Campuses (Ages 4–16)",
            headers: ["Level", "Age Group", "Core Focus", "Locations"],
            rows: [
              [
                "Beginner",
                "4–6",
                "Board recognition, piece movement, rules, king safety & basic checkmates",
                "Kowloon City, Yuen Long, Shek Mun & Online",
              ],
              [
                "Intermediate",
                "7–11",
                "Tactical motifs, notation, opening principles & clock management",
                "Kowloon City, Yuen Long, Shek Mun & Online",
              ],
              [
                "Advanced",
                "12–16",
                "Prophylaxis, game review, endgames & competition preparation",
                "Kowloon City, Yuen Long & Online",
              ],
            ],
          },
        },
        {
          id: "habits",
          heading: "4. Thinking Habits Beyond the Chessboard",
          paragraphs: [
            "We do not make exaggerated claims about school exam scores. What we observe week after week is practical self-regulation: students learn to pause before moving, check opponent threats, compare two or three candidate moves, and accept losses calmly during post-game review.",
          ],
        },
        {
          id: "results",
          heading: "5. Verified Hong Kong Student Results",
          paragraphs: [
            "Students who wish to test their skills in competitions have gone on to earn podium finishes across local Hong Kong events, including:",
          ],
          bullets: [
            {
              label: "DCD Charity Chess Tournament — U14 1st Place",
              detail:
                "Ng Kwun Wang won 1st Place overall in the U14 division at the DCD Charity Tournament (a local Hong Kong open youth competition).",
            },
            {
              label: "Hong Kong Inter-School Chess — Silver Medal (2nd Place)",
              detail:
                "Luo Xu Nan placed 2nd overall in his division at the Hong Kong Inter-School Championship.",
            },
            {
              label: "TCA Novice U7 Individual — Bronze Medal (3rd Place)",
              detail:
                "Wong Ping Hei earned a 3rd-place podium finish in the U7 novice division of the TCA youth tournament series.",
            },
            {
              label: "9th Yang's Cup HK Inter-School Go (Dec 2026) — Group B Champion",
              detail:
                "An EC Chess Academy Go student coached by Coach Yiu won 1st Place Champion in Youth Seedling Group B (20 December 2026).",
            },
          ],
        },
        {
          id: "campuses",
          heading: "6. Three Hong Kong Locations & Online Classes",
          paragraphs: [
            "Families can attend in person at Kowloon City (Room B, 3/F, Smart-A, 348–352 Prince Edward Road West), Yuen Long (Room 218, Yuen Long Centre, 55 Sau Fu Street), or Shek Mun, Sha Tin (Phonics Lab Education, Flat B, 7/F, Kings Wing Plaza 2), or join interactive online sessions.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the best age to start chess at EC Chess Academy?",
          answer:
            "Our programs are designed for students aged 4–16. Young beginners aged 4–6 start with piece movement, board recognition, and simple rules before moving on to notation and tactics.",
        },
        {
          question: "Do you offer a free trial class?",
          answer:
            "Yes. New students can book a free trial class and level assessment so our coaches can place them in the right group.",
        },
        {
          question: "Are classes taught in English or Cantonese?",
          answer:
            "Both are available. Families can choose Cantonese/bilingual classes or full-English sessions.",
        },
        {
          question: "Do beginners need to bring their own chess set?",
          answer:
            "No. All chess boards, pieces, and learning materials are provided in class.",
        },
      ],
      content:
        "Since 2010, EC Chess Academy HK has taught students aged 4–16 across Kowloon City, Yuen Long, and Shek Mun with named FIDE-certified instructors, 1:4–1:6 small groups, and a 3-tier curriculum.",
    },
    zh: {
      title:
        "為什麼選擇 EC 卓思棋院？香港家長挑選兒童國際象棋班的 6 個關鍵",
      seoTitle:
        "為什麼選擇 EC 卓思棋院 | 香港兒童國際象棋班（4–16歲）",
      excerpt:
        "為 4–16 歲孩子挑選香港國際象棋班？了解 EC 卓思棋院具名認證教練團隊、1:4–1:6 小班教學、三級進階課程及香港本地賽事成績。",
      keywords: [
        "為什麼選擇卓思棋院",
        "香港國際象棋班",
        "兒童國際象棋課程",
        "FIDE 國家級訓練員",
        "九龍城棋院",
        "元朗棋院",
        "沙田石門棋藝班",
        "免費試堂",
      ],
      category: "棋藝與邏輯",
      readTime: "7 分鐘閱讀",
      sections: [
        {
          paragraphs: [
            "在香港，不少課外活動中心都以「學棋提升專注力」作招徠。下棋確實能鍛煉耐性與思考，但若把十多名孩子放進大班自由對弈，往往只會重複倉卒犯錯。真正有效的訓練，在於教練是否懂得引導孩子觀察全局、比較可行着法，並在對局後一起檢討原因。",
            "自 2010 年起，EC 卓思棋院（香港）於九龍城、元朗及沙田石門為 4–16 歲兒童及青少年提供有系統的棋藝教學，重點培養思考習慣而非死背棋譜。",
          ],
        },
        {
          id: "coaches",
          heading: "一、具名師資團隊與實戰資歷",
          paragraphs: [
            "自己棋力高與懂得教導小童是兩回事，好的棋院需要兩者兼備。本院核心教練資歷如下：",
          ],
          bullets: [
            {
              label: "黃寶權（Herman Wong）— 課程總監／主教練",
              detail:
                "持有國際棋聯國家級訓練員（FIDE National Instructor, NI）頭銜及國家級裁判（NA，由所屬棋會／總會頒授）資格，具逾十年教學經驗，曾為香港中國象棋甲組（香港本地最高組別聯賽）棋手（等級分 2280）。",
            },
            {
              label: "袁維堯（Gary Yuen）— 課程顧問",
              detail:
                "現役香港中國象棋甲組棋手（等級分 2102），擁有逾十五年比賽經驗。",
            },
            {
              label: "Alexis Villanueva — 全英語外籍教練",
              detail:
                "主理全英語國際象棋課堂，曾任拔萃女書院（DGS）、保良局蔡繼有學校（小學部）及澳洲國際學校（AISHK）棋隊教練。",
            },
          ],
          callout: {
            title: "1:4 – 1:6 小班師生比例",
            body: "每班控制於 4 至 6 名學生，讓教練能即時留意每位孩子的思考盲點（例如未看對手威脅便急於落子），並按進度調整練習。",
          },
        },
        {
          id: "checklist",
          heading: "二、挑選香港國際象棋班前必問的 6 個問題",
          paragraphs: [
            "與其單憑宣傳語句作決定，家長不妨用以下六個實際問題檢視任何一間棋藝班，並參考 EC 卓思棋院的具體做法：",
          ],
          table: {
            caption: "家長選班清單：報讀前必問問題",
            headers: ["家長應詢問的問題", "EC 卓思棋院的做法"],
            rows: [
              [
                "實際授課導師具備什麼資歷？",
                "由 FIDE 國家級訓練員黃寶權領軍，配以校隊教練及甲組棋手。",
              ],
              [
                "每班師生比例是多少？",
                "維持 1:4 至 1:6 小班教學，確保每位學生獲得個別指導。",
              ],
              [
                "初學者如何按程度分班？",
                "按 4–16 歲年齡組別及試堂評估結果編排合適班別。",
              ],
              [
                "課堂採用什麼語言授課？",
                "設廣東話／雙語課堂及外籍導師全英語班別。",
              ],
              [
                "除了自由對弈外，有系統課程嗎？",
                "設本院三級進階課程，由走法規則銜接至戰術、覆盤及比賽訓練。",
              ],
              [
                "報讀前可以先試堂嗎？",
                "可以，新生可預約免費試堂及棋力評估。",
              ],
            ],
          },
        },
        {
          id: "curriculum",
          heading: "三、本院三級進階課程（適合 4–16 歲）",
          paragraphs: [
            "我們將國際象棋課程分為三個清晰階段，讓家長清楚看到孩子每個時期的學習重點：",
          ],
          bullets: [
            {
              label: "入門班（4–6 歲）— 認識棋盤、棋子走法與基本規則",
              detail:
                "專為零基礎幼兒而設，先學習棋子名稱與走法、吃子規則、王的安全及基本將殺，培養「想清楚再落子」的耐性；棋譜記譜會在孩子熟習走法後再逐步引入。",
            },
            {
              label: "中級戰術班（7–11 歲）— 戰術組合與指導實戰",
              detail:
                "學習開局原則、核心戰術（雙重攻擊、牽制、串打）、兵形概念、棋譜記譜及比賽計時鐘運用。",
            },
            {
              label: "高級精英班（12–16 歲）— 局面策略、殘局與賽事備戰",
              detail:
                "深化預防性思維（預判對手計劃）、賽後覆盤、複雜殘局技巧及全港學界與等級分賽事備戰。",
            },
          ],
          table: {
            caption: "各級課程重點與上課地點一覽",
            headers: ["課程級別", "年齡組別", "核心學習內容", "上課地點及模式"],
            rows: [
              [
                "入門班",
                "4–6 歲",
                "認識棋盤、棋子走法與規則、王的安全及基本將殺",
                "九龍城、元朗、沙田石門及線上課堂",
              ],
              [
                "中級戰術班",
                "7–11 歲",
                "戰術主題、棋譜記譜、開局原則及時間管理",
                "九龍城、元朗、沙田石門及線上課堂",
              ],
              [
                "高級精英班",
                "12–16 歲",
                "預防性思維、對局覆盤、殘局技巧及比賽備戰",
                "九龍城、元朗及線上課堂",
              ],
            ],
          },
        },
        {
          id: "habits",
          heading: "四、從棋盤延伸至日常的思考習慣",
          paragraphs: [
            "我們不作誇張的學業分數保證；在課堂上最明顯的轉變，是孩子學會先停一停、看清對手威脅、比較兩三個可行選擇，並在覆盤時把失誤視為改進的線索，從容面對輸贏。",
          ],
        },
        {
          id: "results",
          heading: "五、香港本地賽事實績舉隅",
          paragraphs: [
            "有志參加比賽的學員，在系統訓練後於多項香港本地賽事取得實質成績：",
          ],
          bullets: [
            {
              label: "DCD 慈善國際象棋公開賽 — U14 組全場冠軍",
              detail:
                "本院學員吳冠宏於香港 DCD 慈善公開賽（本地青少年公開賽事）奪得 U14 組冠軍。",
            },
            {
              label: "全港校際國際象棋錦標賽 — 亞軍（銀牌）",
              detail:
                "本院學員駱栩南於全港校際賽歷經多輪對局奪得亞軍。",
            },
            {
              label: "TCA 新手組個人賽 — U7 組季軍（銅牌）",
              detail:
                "本院學員黃秉禧於本地青少年新手賽事系列 TCA U7 組別奪得季軍。",
            },
            {
              label: "第九屆楊士海盃全港學界圍棋大賽（2026年12月）— 青苗B組冠軍",
              detail:
                "由本院姚 Sir 指導的圍棋學員於 2026 年 12 月 20 日舉行的全港學界圍棋大賽勇奪青苗B組冠軍。",
            },
          ],
        },
        {
          id: "campuses",
          heading: "六、三個香港實體上課點及線上課堂",
          paragraphs: [
            "家長可按居住地區選擇九龍城分校（太子道西 348–352 號薈學坊 Smart-A 3 樓 B 室）、元朗分校（壽富街 55 號元朗中心 218 室）、沙田石門教學點（京瑞廣場 2 期 7 樓 B 室英研教育 Phonics Lab），或安排線上課堂。",
          ],
        },
      ],
      faqs: [
        {
          question: "小朋友幾歲適合開始在 EC 卓思棋院學習國際象棋？",
          answer:
            "本院課程適合 4–16 歲兒童及青少年。4–6 歲幼兒初學者會先從棋盤認知、棋子走法及基本規則起步，熟習後才逐步學習記譜與戰術。",
        },
        {
          question: "報讀前可以預約免費試堂嗎？",
          answer:
            "可以。新生可預約免費試堂及程度評估，由教練安排最適合的班別。",
        },
        {
          question: "課堂以廣東話還是英語授課？",
          answer:
            "兩者均有提供，家長可選擇廣東話／雙語課堂或全英語班別。",
        },
        {
          question: "零基礎學員需要自備棋盤或棋具嗎？",
          answer:
            "不需要，課堂及試堂所需的棋盤、棋子與教材均由本院提供。",
        },
      ],
      content:
        "自 2010 年起，EC 卓思棋院（香港）為 4–16 歲學員提供具名認證師資、1:4–1:6 小班教學及三級進階課程，設九龍城、元朗及沙田石門上課點。",
    },
  },
];

export function getFeaturedArticleBySlug(
  slug: string
): FeaturedArticle | undefined {
  return FEATURED_ARTICLES.find((a) => a.slug === slug || a.legacySlug === slug);
}
