import { getBlogPosts } from "@/app/actions/adminActions";
import { getFeaturedArticleBySlug, FEATURED_ARTICLES, ArticleSection, ArticleFaq } from "@/lib/featured-articles";
import { SEO_CONFIG } from "@/config/seo";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  ChevronRight, 
  BookOpen,
  User,
  Tag,
  MessageCircle
} from "lucide-react";
import { Metadata } from "next";
import { getLocale } from "next-intl/server";
import ShareButton from "@/components/shareButton";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  let decodedSlug = params.slug;
  try {
    decodedSlug = decodeURIComponent(params.slug);
  } catch (e) {
    // fallback if already decoded
  }

  const featured = getFeaturedArticleBySlug(decodedSlug) || getFeaturedArticleBySlug(params.slug);
  if (featured) {
    let locale = "en";
    try {
      locale = await getLocale();
    } catch {
      locale = "en";
    }
    const loc = locale === "zh" ? featured.zh : featured.en;
    const site = SEO_CONFIG.site;
    const encodedSlug = encodeURIComponent(featured.slug);
    const canonicalPath = `/${locale === "zh" ? "zh" : "en"}/blog/${encodedSlug}`;

    return {
      metadataBase: new URL(site.baseUrl),
      title: { absolute: loc.seoTitle },
      description: loc.excerpt,
      keywords: loc.keywords,
      authors: [{ name: "Herman Wong", url: site.baseUrl }],
      alternates: {
        canonical: canonicalPath,
        languages: {
          [site.hreflang.en]: `/en/blog/${encodedSlug}`,
          [site.hreflang.zh]: `/zh/blog/${encodedSlug}`,
          "x-default": `/en/blog/${encodedSlug}`,
        },
      },
      openGraph: {
        title: loc.title,
        description: loc.excerpt,
        url: `${site.baseUrl}${canonicalPath}`,
        siteName: locale === "zh" ? site.nameZh : site.name,
        locale: site.ogLocale[locale === "zh" ? "zh" : "en"],
        images: [{ url: featured.image, width: 1200, height: 675, alt: loc.title }],
        type: "article",
        publishedTime: featured.date,
      },
      twitter: {
        card: "summary_large_image",
        title: loc.title,
        description: loc.excerpt,
        images: [featured.image],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
    };
  }

  const posts = await getBlogPosts();
  const post = posts.find((p: any) => p.slug === decodedSlug || p.slug === params.slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | EC Chess Academy`,
    description: post.excerpt || `Learn more about ${post.title}.`,
    openGraph: { images: [post.image] },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const locale = await getLocale();
  const isZh = locale === "zh";
  let decodedSlug = params.slug;
  try {
    decodedSlug = decodeURIComponent(params.slug);
  } catch (e) {
    // fallback if already decoded
  }

  const featured = getFeaturedArticleBySlug(decodedSlug) || getFeaturedArticleBySlug(params.slug);
  const posts = await getBlogPosts();

  let post: any = null;
  let sections: ArticleSection[] | null = null;
  let faqs: ArticleFaq[] | null = null;

  if (featured) {
    const loc = isZh ? featured.zh : featured.en;
    post = {
      slug: featured.slug,
      date: featured.date,
      image: featured.image,
      title: loc.title,
      excerpt: loc.excerpt,
      category: loc.category,
      readTime: loc.readTime,
      content: loc.content,
    };
    sections = loc.sections;
    faqs = loc.faqs;
  } else {
    post = posts.find((p: any) => p.slug === decodedSlug || p.slug === params.slug);
  }

  if (!post) notFound();

  const otherBuiltIn = FEATURED_ARTICLES.filter((a) => a.slug !== post.slug).map((a) => {
    const loc = isZh ? a.zh : a.en;
    return { slug: a.slug, image: a.image, title: loc.title, readTime: loc.readTime, category: loc.category };
  });

  const relatedPosts = [
    ...otherBuiltIn,
    ...posts.filter((p: any) => p.slug !== post.slug),
  ].slice(0, 3);

  const encodedSlug = encodeURIComponent(post.slug);
  const articleUrl = `${SEO_CONFIG.site.baseUrl}/${isZh ? "zh" : "en"}/blog/${encodedSlug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.title,
    image: post.image.startsWith("http")
      ? post.image
      : `${SEO_CONFIG.site.baseUrl}${post.image}`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    inLanguage: isZh ? "zh-Hant-HK" : "en-HK",
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Person",
      name: "Herman Wong",
      jobTitle: isZh ? "總教練" : "Head Coach",
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: isZh ? SEO_CONFIG.site.nameZh : SEO_CONFIG.site.name,
      logo: {
        "@type": "ImageObject",
        url: SEO_CONFIG.site.logoUrl,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isZh ? "首頁" : "Home",
        item: `${SEO_CONFIG.site.baseUrl}/${isZh ? "zh" : "en"}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isZh ? "網誌" : "Blog",
        item: `${SEO_CONFIG.site.baseUrl}/${isZh ? "zh" : "en"}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  const faqJsonLd =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <main className="bg-white min-h-screen pb-16 md:pb-20 selection:bg-teal-100 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* --- READING PROGRESS BAR (Optional CSS) --- */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-slate-100">
        <div className="h-full bg-teal-500 w-0 transition-all duration-150" id="progress-bar"></div>
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 bg-[#0f172a] overflow-hidden">
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#2dd4bf 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-10 animate-fade-in">
            <Link href="/blog" className="hover:text-teal-400 transition-colors flex items-center gap-1">
              <ArrowLeft size={14} /> {isZh ? "網誌" : "Blog"}
            </Link>
            <ChevronRight size={14} />
            <span className="text-teal-400 font-medium truncate max-w-[200px] md:max-w-none">{post.title}</span>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6">
               {post.category || (isZh ? "棋藝教育" : "Chess Education")}
            </span>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 sm:mb-8 tracking-tight leading-[1.2] lg:leading-[1.1]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 sm:gap-8 text-slate-300">
               <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-2 border-teal-500/30 p-0.5 overflow-hidden">
                    <img src="/herman.jpg" className="w-full h-full rounded-full object-cover" alt={isZh ? "總教練 Herman Wong" : "Head Coach Herman Wong"} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Herman Wong</p>
                    <p className="text-xs text-slate-400">{isZh ? "總教練" : "Head Coach"}</p>
                  </div>
               </div>
               
               <div className="h-8 w-px bg-slate-700 hidden sm:block"></div>

               <div className="flex flex-col gap-1">
                 <span className="text-xs uppercase text-slate-500 font-bold tracking-wider">{isZh ? "發佈時間" : "Published"}</span>
                 <div className="flex items-center gap-2 text-sm font-medium">
                    <Calendar size={16} className="text-teal-500" />
                    {new Date(post.date).toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}
                 </div>
               </div>

               <div className="flex flex-col gap-1">
                 <span className="text-xs uppercase text-slate-500 font-bold tracking-wider">{isZh ? "閱讀時長" : "Read Time"}</span>
                 <div className="flex items-center gap-2 text-sm font-medium">
                    <Clock size={16} className="text-teal-500" />
                    <span>{post.readTime}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTENT SECTION --- */}
      <div className="container mx-auto px-3 sm:px-6 -mt-8 sm:-mt-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          
          {/* Main Article Column */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-3xl md:rounded-[2.5rem] shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
              <img
                src={post.image}
                alt={post.title}
                className="w-full aspect-video md:aspect-auto md:h-[520px] object-cover"
              />
              
              <div className="px-4 sm:px-8 md:px-14 py-8 sm:py-12 md:py-16">
                <article className="prose prose-lg prose-slate max-w-none 
                  prose-headings:text-slate-900 prose-headings:font-bold
                  prose-p:text-slate-600 prose-p:leading-loose prose-p:mb-6
                  prose-strong:text-slate-900
                  prose-img:rounded-3xl prose-img:shadow-2xl
                  prose-li:text-slate-600
                ">
                  {sections ? (
                    <div className="space-y-8">
                      {/* Table of Contents */}
                      {sections.some((s) => s.heading && s.id) && (
                        <nav
                          aria-label={isZh ? "文章目錄" : "Table of Contents"}
                          className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 mb-8"
                        >
                          <p className="text-xs font-extrabold uppercase tracking-widest text-teal-600 mb-3 m-0">
                            {isZh ? "文章重點導覽" : "In This Guide"}
                          </p>
                          <ul className="space-y-2 list-none p-0 m-0">
                            {sections
                              .filter((s) => s.heading && s.id)
                              .map((s) => (
                                <li key={s.id} className="m-0 p-0">
                                  <a
                                    href={`#${s.id}`}
                                    className="text-sm md:text-base font-semibold text-slate-700 hover:text-teal-600 transition-colors no-underline"
                                  >
                                    {s.heading}
                                  </a>
                                </li>
                              ))}
                          </ul>
                        </nav>
                      )}

                      {sections.map((sec, idx) => (
                        <section key={idx} id={sec.id} className="space-y-4 scroll-mt-28">
                          {sec.heading && (
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
                              {sec.heading}
                            </h2>
                          )}
                          {sec.paragraphs?.map((para, pIdx) => (
                            <p key={pIdx} className="text-slate-600 text-[15px] sm:text-base md:text-lg leading-[1.8]">
                              {para}
                            </p>
                          ))}
                          {sec.table && (
                            <div className="my-6">
                              {/* Desktop Table */}
                              <div className="hidden sm:block overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                                <table className="w-full text-left border-collapse m-0 text-sm md:text-base">
                                  {sec.table.caption && (
                                    <caption className="px-5 py-3 bg-slate-900 text-white font-bold text-xs md:text-sm uppercase tracking-wider text-left">
                                      {sec.table.caption}
                                    </caption>
                                  )}
                                  <thead>
                                    <tr className="bg-slate-100 border-b border-slate-200">
                                      {sec.table.headers.map((header, hIdx) => (
                                        <th
                                          key={hIdx}
                                          className="px-4 md:px-5 py-3.5 font-extrabold text-slate-900 text-xs md:text-sm uppercase tracking-wider"
                                        >
                                          {header}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200 bg-white">
                                    {sec.table.rows.map((row, rIdx) => (
                                      <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                                        {row.map((cell, cIdx) => (
                                          <td
                                            key={cIdx}
                                            className={`px-4 md:px-5 py-3.5 align-top ${
                                              cIdx === 0
                                                ? "font-bold text-slate-900"
                                                : cIdx === row.length - 1
                                                ? "font-semibold text-teal-800 bg-teal-50/30"
                                                : "text-slate-600"
                                            }`}
                                          >
                                            {cell}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>

                              {/* Mobile Stacked Cards */}
                              <div className="sm:hidden space-y-3">
                                {sec.table.caption && (
                                  <div className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-wider">
                                    {sec.table.caption}
                                  </div>
                                )}
                                {sec.table.rows.map((row, rIdx) => (
                                  <div
                                    key={rIdx}
                                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <div key={cIdx}>
                                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                          {sec.table!.headers[cIdx]}
                                        </span>
                                        <span
                                          className={`text-sm leading-snug block ${
                                            cIdx === 0
                                              ? "font-extrabold text-slate-900"
                                              : cIdx === row.length - 1
                                              ? "font-semibold text-teal-800"
                                              : "text-slate-600"
                                          }`}
                                        >
                                          {cell}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {sec.bullets && (
                            <div className="grid gap-4 my-6">
                              {sec.bullets.map((b, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
                                >
                                  <p className="font-extrabold text-slate-900 text-base md:text-lg mb-1.5">
                                    {b.label}
                                  </p>
                                  <p className="text-slate-600 text-sm md:text-base leading-relaxed m-0">
                                    {b.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                          {sec.callout && (
                            <blockquote className="border-l-4 border-teal-500 bg-teal-50/70 p-6 md:p-7 rounded-r-2xl my-6 not-italic">
                              <p className="font-extrabold text-slate-900 text-base md:text-lg mb-1.5">
                                {sec.callout.title}
                              </p>
                              <p className="text-slate-700 text-sm md:text-base leading-relaxed m-0">
                                {sec.callout.body}
                              </p>
                            </blockquote>
                          )}
                          {sec.images && sec.images.length > 0 && (
                            <div
                              className={`grid gap-4 my-6 ${
                                sec.images.length === 1
                                  ? "grid-cols-1"
                                  : "grid-cols-1 sm:grid-cols-2"
                              }`}
                            >
                              {sec.images.map((img, iIdx) => (
                                <figure
                                  key={iIdx}
                                  className="m-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
                                >
                                  <img
                                    src={img.src}
                                    alt={img.caption}
                                    loading="lazy"
                                    className={`w-full object-cover m-0 rounded-none shadow-none ${
                                      sec.images && sec.images.length === 1
                                        ? "h-64 md:h-96"
                                        : "h-48 md:h-56"
                                    }`}
                                  />
                                  <figcaption className="px-4 py-2.5 text-xs md:text-sm font-semibold text-slate-600 text-center bg-white border-t border-slate-100">
                                    {img.caption}
                                  </figcaption>
                                </figure>
                              ))}
                            </div>
                          )}
                        </section>
                      ))}

                      {/* FAQ Section */}
                      {faqs && faqs.length > 0 && (
                        <section className="pt-8 border-t border-slate-200 space-y-5">
                          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight m-0">
                            {isZh ? "常見問題 FAQ" : "Frequently Asked Questions"}
                          </h2>
                          <div className="space-y-4">
                            {faqs.map((f, fIdx) => (
                              <div
                                key={fIdx}
                                className="p-5 md:p-6 rounded-2xl bg-slate-50 border border-slate-200/80"
                              >
                                <h3 className="font-extrabold text-slate-900 text-base md:text-lg mb-2 mt-0">
                                  {f.question}
                                </h3>
                                <p className="text-slate-600 text-sm md:text-base leading-relaxed m-0">
                                  {f.answer}
                                </p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      <div className="mt-10 p-7 md:p-8 rounded-3xl bg-[#1e1b4b] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-widest text-orange-400 mb-1">
                            {isZh ? "免費試堂及棋力評估" : "Free Trial & Level Assessment"}
                          </p>
                          <p className="text-lg md:text-xl font-extrabold text-white m-0">
                            {isZh
                              ? "想親身體驗 EC 卓思棋院的 FIDE 標準教學？"
                              : "Ready to experience FIDE-standard coaching first-hand?"}
                          </p>
                          <div className="flex flex-wrap gap-4 mt-3 text-xs font-bold">
                            <Link href="/achievements" className="text-teal-300 hover:text-white underline">
                              {isZh ? "查看學員賽事成績" : "View Student Achievements"}
                            </Link>
                            <Link href="/international-chess" className="text-teal-300 hover:text-white underline">
                              {isZh ? "查看國際象棋課程詳情" : "Explore International Chess"}
                            </Link>
                            <Link href="/courses" className="text-teal-300 hover:text-white underline">
                              {isZh ? "瀏覽全部棋藝課程" : "View All Courses"}
                            </Link>
                          </div>
                        </div>
                        <Link
                          href="/contact"
                          className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-white hover:text-[#1e1b4b] text-white font-extrabold text-sm transition-colors no-underline"
                        >
                          {isZh ? "預約免費試堂" : "Book Free Trial"} <ChevronRight size={16} />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="whitespace-pre-line">
                      {post.content}
                    </div>
                  )}
                </article>

                <div className="mt-16 pt-10 border-t border-slate-100 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <Tag size={18} className="text-teal-600" />
                    {['Chess', post.category, 'Education'].map(tag => (
                      <span key={tag} className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full hover:bg-teal-500 hover:text-white transition-colors cursor-default">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                   <ShareButton
  title={post.title}
/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-[380px] space-y-10">
            {/* Author Card */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl group-hover:bg-teal-500/30 transition-all duration-700"></div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
                <BookOpen size={20} className="text-teal-400" /> {isZh ? "關於作者" : "About Author"}
              </h4>
              <p className="text-slate-300 leading-relaxed mb-8 relative z-10 text-sm">
                {isZh
                  ? "Herman Wong 為 EC Chess Academy 總教練，專注於差異化教學與多元智能理論實踐。"
                  : "Herman Wong is the head coach at EC Chess Academy, specializing in differentiated learning and Howard Gardner's theory of Multiple Intelligences."}
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-teal-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-white hover:text-teal-600 transition-all relative z-10">
                {isZh ? "預約體驗課" : "Book a Trial Class"} <ChevronRight size={16} />
              </Link>
            </div>

            {/* Related Articles */}
            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
              <h4 className="text-xl font-bold text-slate-900 mb-8">{isZh ? "相關文章" : "Related Reads"}</h4>
              <div className="space-y-8">
                {relatedPosts.map((rp: any) => (
                  <Link key={rp.slug} href={`/blog/${encodeURIComponent(rp.slug)}`} className="group flex gap-4">
                    <div className="relative w-20 h-20 shrink-0 overflow-hidden rounded-2xl">
                      <img src={rp.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h5 className="font-bold text-slate-900 group-hover:text-teal-600 transition-colors line-clamp-2 text-sm leading-snug">
                        {rp.title}
                      </h5>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-1">{rp.readTime}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA Sidebar Card */}
            <div className="bg-teal-50 rounded-[2rem] p-8 border border-teal-100">
               <MessageCircle className="text-teal-600 mb-4" size={32} />
               <h4 className="text-lg font-extrabold text-slate-900 mb-2">{isZh ? "有疑問？" : "Have questions?"}</h4>
               <p className="text-slate-600 text-sm mb-6 leading-relaxed">{isZh ? "我們的導師團隊隨時準備幫助你的孩子精進棋藝。" : "Our experts are ready to help your child master the game of kings."}</p>
               <Link href="/contact" className="block text-center bg-white border-2 border-teal-600 text-teal-600 py-3 rounded-xl font-bold hover:bg-teal-600 hover:text-white transition-all">
                 {isZh ? "聯絡我們" : "Message Us"}
               </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}