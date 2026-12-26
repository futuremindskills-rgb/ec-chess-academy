export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleImage {
  src: string;
  caption: string;
}

export interface ArticleSection {
  id?: string;
  heading?: string;
  paragraphs?: string[];
  bullets?: { label: string; detail: string }[];
  images?: ArticleImage[];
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
        "Why Choose EC Chess Academy? Combining Education with Chess in Hong Kong",
      seoTitle:
        "Why Choose EC Chess Academy HK | Kids Chess Classes (Ages 4–16)",
      excerpt:
        "Discover how EC Chess Academy combines education with chess across 4 structured levels (Starter, Mover, Flyer, Achiever), interactive small-group lessons, our own EC Cup tournaments, and school collaborations.",
      keywords: [
        "why choose ec chess academy",
        "kids chess classes hong kong",
        "chess hong kong",
        "fide national instructor hong kong",
        "ec cup chess tournament hong kong",
        "chess lessons kowloon city",
        "chess classes yuen long",
        "chess classes shek mun",
      ],
      category: "Chess & Logic",
      readTime: "8 min read",
      sections: [
        {
          paragraphs: [
            "Parents in Hong Kong often hear the same promise about chess: it improves focus and logical thinking. Yet sitting a child in a large room to play unguided games rarely builds real calculation. Children only develop strategic confidence when an instructor teaches them how to scan the board, weigh candidate moves, and learn from mistakes.",
            "Since 2010, EC Chess Academy HK has taught students aged 4–16 across Kowloon City, Yuen Long, and Shek Mun (Sha Tin) with one clear mission: combining education with chess (棋藝結合教育).",
          ],
        },
        {
          id: "mission",
          heading: "1. Our Mission: Combining Education with Chess for the AI Era",
          paragraphs: [
            "At EC Chess, we believe in combining education with chess (棋藝結合教育) so children explore and grow in an encouraging environment. Through play and structured guidance, students build the four core skills needed in the AI era: critical thinking, creative thinking, communication skills, and problem-solving & collaboration—while developing three foundational habits:",
          ],
          bullets: [
            {
              label: "Strengthen Concentration (耐性專注)",
              detail:
                "Training children to pause, observe the full board, and check opponent threats before touching a piece.",
            },
            {
              label: "Empower Resilience (抗逆能力)",
              detail:
                "Teaching students to handle setbacks calmly, treat mistakes during post-game review as learning clues, and bounce back in the next round.",
            },
            {
              label: "Enable Diverse Thinking Models (鍛鍊思維)",
              detail:
                "Developing multi-angle reasoning—comparing candidate moves, anticipating responses, and balancing attack with defence.",
            },
          ],
        },
        {
          id: "coaches",
          heading: "2. EC Chess 8 Teaching Advantages & Full-Time Coaching Team",
          paragraphs: [
            "Playing strong chess and guiding young learners require different strengths. EC Chess Academy brings together a full-time, internationally certified team with years of early childhood and youth teaching experience—including FIDE National Instructors (NI), National Arbiters (NA, awarded by the national federation), active Hong Kong Division A Chinese Chess players, Dan-ranked Go instructors, experienced Hong Kong school-team coaches, and full-English international coaches. Our academy holds weekly internal training and teaching seminars to maintain consistent quality and continuous follow-up.",
          ],
          bullets: [
            {
              label: "1. Gamified Philosophy — Play into Future Competitiveness",
              detail:
                "Uses gamified instruction to guide active thinking and turn board strategies into everyday problem-solving.",
            },
            {
              label: "2. Focused Small Classes — Capped at 4–8 Students",
              detail:
                "Grouped by skill level with a strict 4–8 student cap per class so coaches can follow each child's pace closely.",
            },
            {
              label: "3. Structured 4-Level Grading",
              detail:
                "Grouped by age and strength into Starter (啟蒙新秀), Mover (入門初班), Flyer (進階中班), and Achiever (競賽高班).",
            },
            {
              label: "4. Clear Milestones & Tailored Plans",
              detail:
                "Every stage has clear learning goals, regular coach follow-up, and tailored study and tournament recommendations.",
            },
            {
              label: "5. Full-Time Certified Coaches",
              detail:
                "Internationally certified full-time educators supported by weekly academy training and pedagogy seminars.",
            },
            {
              label: "6. Dialogic Teaching, Exclusive Mini-Games & Review",
              detail:
                "Encourages students to voice their ideas, uses proprietary chess mini-games, and ends every lesson with practical game review.",
            },
            {
              label: "7. Seamless Online Practice Platform",
              detail:
                "Dedicated online platform for post-class drills and practice games, with real-time coach tracking to adjust pacing.",
            },
            {
              label: "8. Tournaments & Regular Parent Progress Reports",
              detail:
                "Regular in-house and open tournament opportunities paired with detailed parent feedback reports tracking every step of growth.",
            },
          ],
          callout: {
            title: "4–8 Students Small-Group Cap & Online Follow-Up",
            body: "With a maximum of 4–8 students per class and real-time tracking on our online practice platform, coaches spot individual blind spots early and keep parents updated through regular progress reports.",
          },
        },
        {
          id: "lesson-flow",
          heading: "3. Inside One Lesson: Is It Just Playing Chess?",
          paragraphs: [
            "A common question from parents is whether a chess class simply means children playing games for an hour. At EC Chess Academy, every lesson follows a structured, interactive four-part flow:",
          ],
          bullets: [
            {
              label: "Part 1 — Interactive Concept & Exclusive Mini-Games",
              detail:
                "Dialogic Q&A and proprietary chess mini-games encourage students to express their ideas and think actively rather than listening passively.",
            },
            {
              label: "Part 2 — Guided Tactical Worksheets & Calculation Drills",
              detail:
                "Students solve curated board puzzles and worksheets at their own pace to practise spotting threats and calculating 2–3 moves ahead.",
            },
            {
              label: "Part 3 — Coached Practical Gameplay with Clocks",
              detail:
                "Students apply the day's concept in real games using tournament clocks, while coaches circulate to prompt better decision-making.",
            },
            {
              label: "Part 4 — Post-Game Review (覆盤) & Takeaway",
              detail:
                "Coaches highlight key turning points from students' games so every mistake becomes a concrete lesson.",
            },
          ],
          images: [
            {
              src: "/12.jpg",
              caption: "Small-group interactive classroom & demo board instruction",
            },
            {
              src: "/13.jpg",
              caption: "Guided tactical worksheets & calculation practice",
            },
            {
              src: "/11.jpg",
              caption: "Coached practical games with tournament clocks",
            },
            {
              src: "/10.jpg",
              caption: "Hands-on board lessons in our Hong Kong classroom",
            },
          ],
        },
        {
          id: "curriculum",
          heading: "4. Our 4-Level Curriculum (Ages 4–16)",
          paragraphs: [
            "To place every student at the right pace, our academy organises classes into four clear levels:",
          ],
          bullets: [
            {
              label: "Starter (啟蒙新秀) — Ages 4–6",
              detail:
                "Designed for young beginners. Students learn board recognition, how each piece moves and captures, basic rules, king safety, and simple checkmates while building classroom focus.",
            },
            {
              label: "Mover (入門初班) — Ages 6–8",
              detail:
                "Builds on core rules with opening principles, piece development, basic tactical patterns, and gradual introduction to algebraic notation.",
            },
            {
              label: "Flyer (進階中班) — Ages 8–12",
              detail:
                "Deepens tactical calculation (forks, pins, skewers, discovered attacks), pawn structures, practical endgames, and tournament clock management.",
            },
            {
              label: "Achiever (競賽高班) — Ages 11–16",
              detail:
                "Focused on competitive strategy, prophylactic thinking ('what is my opponent planning?'), post-game review, and preparation for Hong Kong inter-school and rated tournaments.",
            },
          ],
          table: {
            caption: "EC Chess Academy 4-Level Curriculum Overview",
            headers: ["Level", "Chinese Name", "Age Group", "Core Focus"],
            rows: [
              [
                "Starter",
                "啟蒙新秀",
                "4–6",
                "Board recognition, piece movement, basic rules & checkmates",
              ],
              [
                "Mover",
                "入門初班",
                "6–8",
                "Opening principles, basic tactics & introductory notation",
              ],
              [
                "Flyer",
                "進階中班",
                "8–12",
                "Tactical combinations, pawn structures & clock management",
              ],
              [
                "Achiever",
                "競賽高班",
                "11–16",
                "Prophylaxis, game review, endgames & competition prep",
              ],
            ],
          },
        },
        {
          id: "checklist",
          heading: "5. Six Questions to Ask Any Chess Class",
          table: {
            caption: "Parent Checklist Before Enrolling",
            headers: ["Question to Ask", "How EC Chess Academy Approaches It"],
            rows: [
              [
                "What is the teaching mission?",
                "Combining education with chess: concentration, resilience & diverse thinking.",
              ],
              [
                "How many students share one coach?",
                "Focused small classes capped at 4–8 students for direct individual feedback.",
              ],
              [
                "What happens inside a lesson?",
                "Structured 4-part flow: concept demo, worksheets, clocked games & review.",
              ],
              [
                "What language is used?",
                "Bilingual Cantonese / Mandarin and full-English classes available.",
              ],
              [
                "Are there real tournament opportunities?",
                "In-house academy tournaments plus our annual EC Cup & external events.",
              ],
              [
                "Can we try before enrolling?",
                "Yes—new students can book a free trial class and level assessment.",
              ],
            ],
          },
        },
        {
          id: "awards",
          heading: "6. Student Tournament Achievements",
          paragraphs: [
            "Through consistent training and post-game review, our students regularly earn top podium finishes across Hong Kong inter-school championships, local youth open divisions, novice series, and Go competitions—from U7 novice trophies to U14 championship titles.",
          ],
          images: [
            {
              src: "/ng1.jpg",
              caption: "Youth open tournament champion award",
            },
            {
              src: "/luo1.jpg",
              caption: "Hong Kong inter-school championship podium",
            },
            {
              src: "/wong1.jpg",
              caption: "Junior novice division trophy winner",
            },
            {
              src: "/yang-cup-go-champion.jpg",
              caption: "9th Yang's Cup HK Inter-School Go Group B Champion",
            },
          ],
        },
        {
          id: "tournaments-collab",
          heading: "7. Tournaments We Run & Educational Collaborations",
          paragraphs: [
            "Real tournament experience is built step by step. In addition to preparing students for external championships, EC Chess Academy organises our own in-house academy tournaments and the annual EC Cup Hong Kong Inter-School Chess Championship (卓思盃全港學界棋藝錦標賽), giving students a supportive, professionally run arena to practise clock management and sportsmanship.",
            "We also partner closely with Hong Kong schools and education centres—including school-team coaching collaborations across leading local and international primary and secondary schools, as well as our Sha Tin (Shek Mun) teaching point collaboration with Phonics Lab Education (英研教育).",
          ],
          images: [
            {
              src: "/14.jpg",
              caption: "2nd EC Cup Hong Kong Inter-School Chess Championship",
            },
          ],
        },
        {
          id: "campuses",
          heading: "8. Three Hong Kong Locations & Online Classes",
          paragraphs: [
            "Families can attend in person at Kowloon City (Room B, 3/F, Smart-A, 348–352 Prince Edward Road West), Yuen Long (Room 218, Yuen Long Centre, 55 Sau Fu Street), or Shek Mun, Sha Tin (Phonics Lab Education, Flat B, 7/F, Kings Wing Plaza 2), or join interactive online sessions.",
          ],
        },
      ],
      faqs: [
        {
          question: "What is the best age to start chess at EC Chess Academy?",
          answer:
            "Our programs are designed for students aged 4–16. Beginners aged 4–6 start in our Starter (啟蒙新秀) level with piece movement, board recognition, and simple rules.",
        },
        {
          question: "Do you offer a free trial class?",
          answer:
            "Yes. New students can book a free trial class and level assessment so our coaches can place them in the right level (Starter, Mover, Flyer, or Achiever).",
        },
        {
          question: "Are classes taught in English or Cantonese?",
          answer:
            "Both are available. Families can choose Cantonese/bilingual classes or full-English sessions.",
        },
        {
          question: "Do beginners need to bring their own chess set?",
          answer:
            "No. All chess boards, pieces, clocks, and worksheets are provided in class.",
        },
      ],
      content:
        "Since 2010, EC Chess Academy HK has combined education with chess for ages 4–16 across 4 levels (Starter, Mover, Flyer, Achiever) in Kowloon City, Yuen Long, and Shek Mun.",
    },
    zh: {
      title:
        "為什麼選擇 EC 卓思棋院？「棋藝結合教育」的香港兒童棋藝培訓之道",
      seoTitle:
        "為什麼選擇 EC 卓思棋院 | 棋藝結合教育・四級課程（4–16歲）",
      excerpt:
        "EC 卓思棋院以「棋藝結合教育」為宗旨，透過耐性專注、抗逆能力及多元思維訓練，配合四級課程（Starter 啟蒙新秀、Mover 入門初班、Flyer 進階中班、Achiever 競賽高班）、小班互動課堂及卓思盃賽事，助孩子全面成長。",
      keywords: [
        "為什麼選擇卓思棋院",
        "棋藝結合教育",
        "香港國際象棋班",
        "卓思盃全港學界棋藝錦標賽",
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
            "在香港，不少課外活動中心都以「學棋提升專注力」作招徠。下棋確實能鍛煉思考，但如果只是讓孩子在大班自由對弈，往往只會重複倉卒犯錯。真正有效的培訓，在於教練是否懂得引導孩子觀察全局、比較可行着法，並在對局後一起檢討原因。",
            "自 2010 年起，EC 卓思棋院（香港）於九龍城、元朗及沙田石門為 4–16 歲兒童及青少年提供專業棋藝培訓，貫徹一個核心理念——「棋藝結合教育」。",
          ],
        },
        {
          id: "mission",
          heading: "一、教育理念：棋藝結合教育，培養 AI 時代的未來領袖",
          paragraphs: [
            "唔止係學捉棋，更係培養 AI 時代嘅未來領袖！喺 EC Chess，我哋深信「棋藝結合教育」，讓小朋友喺愉快嘅環境中探索與成長，從遊戲中掌握 AI 時代必備嘅 4 大核心技能：批判性思考、創意思維、溝通技巧、解難與協作能力，並圍繞三大核心培養目標設計每堂課：",
          ],
          bullets: [
            {
              label: "耐性專注（Strengthen Concentration）",
              detail:
                "以遊戲化教學引導小朋友主動思考，訓練落子前先觀察全局與對手威脅，養成沉着專注的習慣。",
            },
            {
              label: "抗逆能力（Empower Resilience）",
              detail:
                "面對落後或失誤時不輕言放棄，透過每堂對局覆盤把錯誤轉化為下次進步的線索，從容面對輸贏。",
            },
            {
              label: "鍛鍊思維（Enable Diverse Thinking）",
              detail:
                "培養多角度思考與批判性判斷，將棋盤上的策略思維轉化為日常生活中的解難能力。",
            },
          ],
        },
        {
          id: "coaches",
          heading: "二、EC Chess 8 大教學優勢與全職專業團隊",
          paragraphs: [
            "我們的全職導師團隊均具備國際機構認證及多年幼兒教育經驗，包括國際棋聯國家級訓練員（FIDE National Instructor, NI）、國家級裁判（NA，由所屬棋會／總會頒授）、現役及前香港中國象棋甲組（香港本地最高組別聯賽）棋手、圍棋高段導師、多間香港中小學校隊教練，以及全英語外籍教練。學院每週舉行內部培訓及教學研討，確保教學質素與持續跟進。",
          ],
          bullets: [
            {
              label: "⚓️ 教育理念｜玩出未來競爭力",
              detail:
                "以遊戲化教學引導小朋友主動思考，將棋盤上的策略轉化為日常生活的解難能力。",
            },
            {
              label: "🏆 專注小班｜每班上限 4–8 人",
              detail:
                "按程度分班，確保導師能夠照顧每位小朋友的學習節奏，課堂互動更緊密。",
            },
            {
              label: "🏅 嚴謹分級｜因材施教",
              detail:
                "按棋力水平及年齡細分為「幼兒啟蒙班（Starter 啟蒙新秀）、入門初班（Mover）、進階中班（Flyer）、競賽高班（Achiever）」，學習效益最大化。",
            },
            {
              label: "🎯 明確目標｜系統性進階",
              detail:
                "每個階段均設有清晰學習目標，導師定期跟進進度，度身訂造學習及比賽建議。",
            },
            {
              label: "👨‍🏫 專業團隊｜國際認證全職導師",
              detail:
                "導師具國際認證及多年幼兒教育經驗，學院每週舉行培訓及研討；全職團隊確保教學質素與持續跟進。",
            },
            {
              label: "💡 教學標準｜對話式互動與實戰覆盤",
              detail:
                "透過對話式教學鼓勵表達想法、獨家研發棋藝小遊戲刺激思考，並於每堂課安排清晰重點與實戰覆盤。",
            },
            {
              label: "❇️ 線上配套｜課後無縫練習",
              detail:
                "設有專屬線上學習平台提供課後訓練及實戰機會，導師可實時追蹤練習情況，適時調整教學進度。",
            },
            {
              label: "🏆 比賽與回饋｜實戰驗證，家長放心",
              detail:
                "定期舉辦院內及公開賽並推薦合適賽事累積實戰經驗，同時向家長提供定期學習報告與進步建議。",
            },
          ],
          callout: {
            title: "每班上限 4–8 人｜線上無縫跟進與定期學習報告",
            body: "小班上限 4–8 人配合專屬線上學習平台及定期家長學習報告，讓家長清晰掌握孩子的每一步成長。",
          },
        },
        {
          id: "lesson-flow",
          heading: "三、一堂課怎樣上？不只是「坐著下棋」",
          paragraphs: [
            "許多家長會問：「上棋藝班是不是只是讓小朋友自由下棋一小時？」在 EC 卓思棋院，每堂課均有清晰的四個互動環節：",
          ],
          bullets: [
            {
              label: "環節 1 — 對話式互動與獨家研發小遊戲",
              detail:
                "透過對話式教學鼓勵小朋友表達想法、激發思維碰撞，並配合學院獨家研發的棋藝小遊戲刺激思考，愉快學習。",
            },
            {
              label: "環節 2 — 戰術習題與計算練習",
              detail:
                "學員透過精選習題紙與棋局練習，訓練「先計算兩三步、再落子」的思考紀律。",
            },
            {
              label: "環節 3 — 指導實戰與計時訓練",
              detail:
                "學員配合比賽計時鐘進行實戰對弈，將剛學到的策略應用於棋盤，教練從旁觀察並給予提示。",
            },
            {
              label: "環節 4 — 對局覆盤與個別回饋",
              detail:
                "透過重點覆盤指出關鍵轉折點，讓孩子明白為何這一步有效或失誤，真正吸收每盤棋的經驗。",
            },
          ],
          images: [
            {
              src: "/12.jpg",
              caption: "小班互動課堂與大棋盤示範教學",
            },
            {
              src: "/13.jpg",
              caption: "學員專注完成棋藝習題與計算練習",
            },
            {
              src: "/11.jpg",
              caption: "配合計時鐘進行指導實戰對弈",
            },
            {
              src: "/10.jpg",
              caption: "香港校區課室互動對弈實況",
            },
          ],
        },
        {
          id: "curriculum",
          heading: "四、四級進階課程體系（適合 4–16 歲）",
          paragraphs: [
            "為了讓每位孩子都在最合適的節奏下成長，本院課程分為四個清晰級別：",
          ],
          bullets: [
            {
              label: "Starter 啟蒙新秀（4–6 歲）",
              detail:
                "專為零基礎幼兒而設，學習認識棋盤、棋子走法與吃子規則、王的安全及基本將殺，培養課堂耐性與專注力。",
            },
            {
              label: "Mover 入門初班（6–8 歲）",
              detail:
                "鞏固規則並學習開局原則、棋子出動及基礎戰術，並在孩子熟習走法後逐步引入棋譜記譜。",
            },
            {
              label: "Flyer 進階中班（8–12 歲）",
              detail:
                "深入訓練核心戰術組合（雙重攻擊、牽制、串打等）、兵形概念、基礎殘局及比賽時間管理。",
            },
            {
              label: "Achiever 競賽高班（11–16 歲）",
              detail:
                "針對比賽級學員，強化預防性思維（預判對手計劃）、對局覆盤、複雜殘局及全港學界與等級分賽事備戰。",
            },
          ],
          table: {
            caption: "EC 卓思棋院四級課程一覽",
            headers: ["級別", "中文名稱", "建議年齡", "核心學習重點"],
            rows: [
              [
                "Starter",
                "啟蒙新秀",
                "4–6 歲",
                "認識棋盤、棋子走法與基本規則、王的安全及簡單將殺",
              ],
              [
                "Mover",
                "入門初班",
                "6–8 歲",
                "開局原則、基礎戰術及循序引入棋譜記譜",
              ],
              [
                "Flyer",
                "進階中班",
                "8–12 歲",
                "戰術組合、兵形結構、實用殘局及計時鐘運用",
              ],
              [
                "Achiever",
                "競賽高班",
                "11–16 歲",
                "預防性思維、對局覆盤、複雜殘局及賽事備戰",
              ],
            ],
          },
        },
        {
          id: "checklist",
          heading: "五、挑選香港棋藝班前必問的 6 個問題",
          table: {
            caption: "家長選班清單：報讀前必問問題",
            headers: ["家長應詢問的問題", "EC 卓思棋院的做法"],
            rows: [
              [
                "棋院的核心教學理念是什麼？",
                "棋藝結合教育：培養耐性專注、抗逆能力及多元思維。",
              ],
              [
                "每班人數上限是多少？",
                "專注小班，每班上限 4–8 人，確保導師照顧每位學生的學習節奏。",
              ],
              [
                "課堂包含哪些活動？",
                "四步教學法：互動講解、習題訓練、計時實戰及覆盤檢討。",
              ],
              [
                "課後練習與家長回饋如何安排？",
                "設專屬線上學習平台實時追蹤練習，並定期向家長提供學習報告與進步建議。",
              ],
              [
                "學員有哪些實戰比賽機會？",
                "設院內積分賽、年度「卓思盃」全港學界賽及本地公開賽備戰。",
              ],
              [
                "報讀前可以先試堂嗎？",
                "可以，新生可預約免費試堂及程度評估。",
              ],
            ],
          },
        },
        {
          id: "awards",
          heading: "六、學員賽事實績與獲獎風采",
          paragraphs: [
            "透過穩紮穩打的訓練與覆盤檢討，本院學員經常於全港校際錦標賽、青少年公開賽、新手組賽事及全港學界圍棋大賽中取得優異成績，從 U7 新手組獎項到公開組及學界組別冠軍均屢獲殊榮。",
          ],
          images: [
            {
              src: "/ng1.jpg",
              caption: "本地青少年公開賽冠軍學員",
            },
            {
              src: "/luo1.jpg",
              caption: "全港校際棋藝賽事獲獎時刻",
            },
            {
              src: "/wong1.jpg",
              caption: "青少年新手組頒獎台佳績",
            },
            {
              src: "/yang-cup-go-champion.jpg",
              caption: "全港學界圍棋大賽青苗B組冠軍",
            },
          ],
        },
        {
          id: "tournaments-collab",
          heading: "七、自辦賽事與學校及機構合作",
          paragraphs: [
            "實戰經驗需要由淺入深累積。除指導學員參與本地公開賽外，EC 卓思棋院亦定期舉辦院內交流賽及年度「卓思盃全港學界棋藝錦標賽」（EC Cup），讓學生在熟悉而專業的賽場環境中練習計時規則與體育精神。",
            "同時，我們亦積極與香港各教育機構及學校合作，包括為多間本地及國際中小學提供校隊培訓，並與沙田石門英研教育（Phonics Lab Education）合作設立教學點，將棋藝教育帶入更多社區。",
          ],
          images: [
            {
              src: "/14.jpg",
              caption: "第二屆卓思盃全港學界棋藝錦標賽現場",
            },
          ],
        },
        {
          id: "campuses",
          heading: "八、三個香港實體上課點及線上課堂",
          paragraphs: [
            "家長可按居住地區選擇九龍城分校（太子道西 348–352 號薈學坊 Smart-A 3 樓 B 室）、元朗分校（壽富街 55 號元朗中心 218 室）、沙田石門教學點（京瑞廣場 2 期 7 樓 B 室英研教育 Phonics Lab），或安排線上課堂。",
          ],
        },
      ],
      faqs: [
        {
          question: "小朋友幾歲適合開始在 EC 卓思棋院學習國際象棋？",
          answer:
            "本院課程適合 4–16 歲兒童及青少年。4–6 歲初學者會由 Starter（啟蒙新秀）起步，先認識棋盤、棋子走法及基本規則。",
        },
        {
          question: "報讀前可以預約免費試堂嗎？",
          answer:
            "可以。新生可預約免費試堂及程度評估，由教練安排入讀 Starter、Mover、Flyer 或 Achiever 其中一個最合適的級別。",
        },
        {
          question: "課堂以廣東話還是英語授課？",
          answer:
            "兩者均有提供，家長可選擇廣東話／雙語課堂或全英語班別。",
        },
        {
          question: "零基礎學員需要自備棋盤或棋具嗎？",
          answer:
            "不需要，課堂及試堂所需的棋盤、棋子、計時鐘與教材均由本院提供。",
        },
      ],
      content:
        "自 2010 年起，EC 卓思棋院（香港）秉持「棋藝結合教育」使命，透過 Starter、Mover、Flyer、Achiever 四級課程、小班互動教學及卓思盃賽事培育 4–16 歲學員。",
    },
  },
];

export function getFeaturedArticleBySlug(
  slug: string
): FeaturedArticle | undefined {
  return FEATURED_ARTICLES.find((a) => a.slug === slug || a.legacySlug === slug);
}
