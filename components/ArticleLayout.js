import Head from 'next/head';
import Link from 'next/link';
import styles from './ArticleLayout.module.css';
import { SITE_URL, categories } from '../data/serviceCategories';

const HOTLINE = '0988257479';
const HOTLINE_TEXT = '0988.257.479';

export { styles as articleStyles };

// Ảnh đại diện của bài – đặt ở vị trí tùy ý trong nội dung (không đặt ngay sau H1)
export function ArticleCover({ meta }) {
  return (
    <figure>
      <img src={meta.cover} alt={meta.coverAlt} width={meta.coverWidth} height={meta.coverHeight} />
      <figcaption>{meta.coverAlt}</figcaption>
    </figure>
  );
}

/**
 * Khung chung cho bài viết dịch vụ (chỉ hiển thị trong trang danh mục, không nằm trên menu/trang chủ).
 * props: meta { slug, category, title, h1, description, cover, coverAlt, datePublished, dateModified, keywords }
 *        toc [{ id, label }], faq [{ q, a }], related [{ href, title }]
 */
export default function ArticleLayout({ meta, toc = [], faq = [], related = [], children }) {
  const category = categories[meta.category];
  const url = `${SITE_URL}/${meta.slug}`;
  const coverUrl = `${SITE_URL}${meta.cover}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: meta.title,
        description: meta.description,
        image: [coverUrl],
        datePublished: meta.datePublished,
        dateModified: meta.dateModified || meta.datePublished,
        author: { '@type': 'Organization', name: 'Đồ Cũ Việt Anh', url: `${SITE_URL}/` },
        publisher: {
          '@type': 'Organization',
          name: 'Đồ Cũ Việt Anh',
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-viet-anh.png` },
        },
        mainEntityOfPage: url,
        keywords: meta.keywords,
      },
      {
        '@type': 'Service',
        name: meta.h1,
        serviceType: meta.serviceType || meta.h1,
        areaServed: meta.areaServed || 'TP. Hồ Chí Minh',
        provider: {
          '@type': 'LocalBusiness',
          name: 'Thu Mua Đồ Cũ Việt Anh',
          telephone: '+84988257479',
          image: `${SITE_URL}/logo-viet-anh.png`,
          url: `${SITE_URL}/`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '14 Lê Văn Khương, Xã Đông Thạnh',
            addressLocality: 'Hóc Môn',
            addressRegion: 'TP. Hồ Chí Minh',
            addressCountry: 'VN',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: category.name, item: `${SITE_URL}/${category.slug}` },
          { '@type': 'ListItem', position: 3, name: meta.h1, item: url },
        ],
      },
      ...(faq.length
        ? [{
            '@type': 'FAQPage',
            mainEntity: faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }]
        : []),
    ],
  };

  const fmt = (d) => d.split('-').reverse().join('/');

  return (
    <div className="bg-white">
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.keywords && <meta name="keywords" content={meta.keywords} />}
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={coverUrl} />
        <meta property="og:locale" content="vi_VN" />
        <meta property="article:published_time" content={meta.datePublished} />
        <meta property="article:modified_time" content={meta.dateModified || meta.datePublished} />
        <link rel="canonical" href={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* ===== ĐẦU BÀI ===== */}
      <div className="bg-[#111827] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#bc700a]/15 to-transparent"></div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-12">
          <nav aria-label="breadcrumb" className="text-[14px] md:text-[15px] text-gray-400 font-semibold mb-3 flex flex-wrap gap-x-2">
            <Link href="/" className="hover:text-[#e08a0d]">Trang chủ</Link>
            <span>/</span>
            <Link href={`/${category.slug}`} className="hover:text-[#e08a0d]">{category.name}</Link>
            <span>/</span>
            <span className="text-[#e08a0d]">{meta.h1}</span>
          </nav>
          <h1 className="!text-white !p-0 !m-0 !text-[28px] md:!text-[42px] !leading-tight font-bold max-w-4xl">
            {meta.h1}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-4 text-[14px] md:text-[15px] text-gray-300">
            <span>✍️ Đồ Cũ Việt Anh</span>
            <span>📅 Cập nhật: {fmt(meta.dateModified || meta.datePublished)}</span>
            <span>📍 {meta.areaServed || 'TP.HCM'}</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 lg:gap-10">
        {/* ===== NỘI DUNG ===== */}
        <article className={styles.article}>
          {toc.length > 0 && (
            <nav aria-label="Mục lục" className="bg-gray-50 border border-gray-200 rounded-2xl p-5 md:p-6 my-6 not-prose">
              <div className="font-bold text-[#111827] text-[18px] mb-3 uppercase tracking-wide">📑 Mục lục bài viết</div>
              <ol className="list-decimal pl-6 space-y-1.5 text-[16px]">
                {toc.map((t) => (
                  <li key={t.id} style={{ margin: 0 }}>
                    <a href={`#${t.id}`} className="!font-semibold !no-underline !text-[#374151] hover:!text-[#e08a0d]">{t.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {children}

          {faq.length > 0 && (
            <div className={styles.faq}>
              <h2 id="cau-hoi-thuong-gap">Câu hỏi thường gặp</h2>
              {faq.map((f, i) => (
                <details key={i} open={i === 0}>
                  <summary>{f.q}</summary>
                  <div className="answer"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          )}
        </article>

        {/* ===== CỘT PHẢI ===== */}
        <aside className="space-y-6 lg:sticky lg:top-[150px] self-start">
          <div className="bg-[#111827] rounded-2xl p-6 text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#e08a0d]/25 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="text-white font-bold text-[20px] leading-tight mb-2">{category.slug === 'thu-mua-do-cu' ? 'Cần bán đồ cũ?' : 'Cần bán cửa cũ?'}</div>
              <div className="text-gray-300 text-[15px] mb-4">Gửi ảnh qua Zalo – báo giá nhanh, khảo sát tận nơi.</div>
              <a href={`tel:${HOTLINE}`} className="block bg-gradient-to-r from-[#bc700a] to-[#e08a0d] text-white font-bold py-3 rounded-xl text-[17px] tracking-wide shadow-lg mb-3">
                📞 {HOTLINE_TEXT}
              </a>
              <a href={`https://zalo.me/${HOTLINE}`} target="_blank" rel="noopener noreferrer" className="block border border-white/30 text-white font-bold py-3 rounded-xl text-[15px] uppercase tracking-widest hover:bg-white hover:text-[#111827] transition-all">
                Chat Zalo
              </a>
            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl overflow-hidden">
            <div className="bg-[#e08a0d] text-white font-bold px-5 py-3 text-[16px] uppercase tracking-wide">{category.name}</div>
            <ul className="divide-y divide-gray-100">
              {category.services.map((s) => (
                <li key={s.href} style={{ margin: 0 }}>
                  <Link href={s.href} className="flex items-center gap-3 px-4 py-3 hover:bg-[#fdf7ef] transition-colors">
                    <img src={s.image} alt={s.title} className="w-16 h-12 object-cover rounded-md flex-shrink-0" loading="lazy" />
                    <span className="text-[15px] font-semibold text-gray-800">{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ===== LIÊN QUAN ===== */}
      {related.length > 0 && (
        <div className="bg-gray-50 border-t border-gray-100">
          <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-10">
            <div className="font-bold text-[#111827] text-[22px] md:text-[26px] uppercase mb-4">
              Dịch vụ <span className="text-[#bc700a]">liên quan</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {related.map((r) => (
                <Link key={r.href} href={r.href} className="bg-white border border-gray-200 hover:border-[#e08a0d] hover:text-[#e08a0d] text-gray-700 font-semibold text-[15px] md:text-[16px] px-4 py-2 rounded-full transition-colors">
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
