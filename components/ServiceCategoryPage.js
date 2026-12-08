import Head from 'next/head';
import Link from 'next/link';
import { categories, SITE_URL } from '../data/serviceCategories';

const HOTLINE = '0988257479';
const HOTLINE_TEXT = '0988.257.479';
const FALLBACK_IMG = '/banner-viet-anh.png';

const highlights = [
  { icon: '⚡', title: 'Có mặt sau 30 phút', text: 'Khảo sát tận nơi khắp TP.HCM' },
  { icon: '💰', title: 'Giá cao nhất', text: 'Báo giá minh bạch, không ép giá' },
  { icon: '🚚', title: 'Tháo dỡ miễn phí', text: 'Tự vận chuyển, dọn sạch mặt bằng' },
  { icon: '💵', title: 'Trả tiền mặt ngay', text: 'Thanh toán tại chỗ, nhanh gọn' },
];

export default function ServiceCategoryPage({ slug }) {
  const category = categories[slug];
  const otherSlug = slug === 'thu-mua-cua-cu' ? 'thu-mua-do-cu' : 'thu-mua-cua-cu';
  const other = categories[otherSlug];
  const url = `${SITE_URL}/${category.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: category.name, item: url },
        ],
      },
      {
        '@type': 'ItemList',
        name: category.name,
        itemListElement: category.services.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.title,
          url: `${SITE_URL}${s.href}`,
        })),
      },
    ],
  };

  return (
    <div className="bg-white text-[#333333]">
      <Head>
        <title>{category.seoTitle}</title>
        <meta name="description" content={category.seoDescription} />
        <meta property="og:title" content={category.seoTitle} />
        <meta property="og:description" content={category.seoDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE_URL}${category.heroImage}`} />
        <link rel="canonical" href={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* ================= HERO ================= */}
      <div className="relative overflow-hidden bg-[#111827]">
        <img
          src={category.heroImage}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827] via-[#111827]/85 to-[#111827]/40"></div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-10 py-10 md:py-16">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="text-[14px] md:text-[15px] text-gray-400 font-semibold mb-4">
            <Link href="/" className="hover:text-[#e08a0d] transition-colors">Trang chủ</Link>
            <span className="mx-2">/</span>
            <span className="text-[#e08a0d]">{category.name}</span>
          </nav>

          <h1 className="!text-white !p-0 !m-0 !text-3xl md:!text-5xl !leading-tight font-bold uppercase tracking-tight max-w-3xl">
            {category.mainTitle} <span className="text-[#e08a0d]">{category.highlightTitle}</span> Giá Cao
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-[#bc700a] to-[#e08a0d] mt-3 mb-4 rounded-full"></div>
          <p className="!mb-0 text-gray-200 text-[16px] md:text-xl font-medium max-w-2xl leading-relaxed">
            {category.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6 md:mt-8">
            <a
              href={`tel:${HOTLINE}`}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#bc700a] to-[#e08a0d] text-white px-6 md:px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[14px] md:text-[16px] shadow-[0_0_20px_rgba(224,138,13,0.45)] hover:-translate-y-0.5 transition-all"
            >
              📞 Gọi {HOTLINE_TEXT}
            </a>
            <a
              href={`https://zalo.me/${HOTLINE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-6 md:px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[14px] md:text-[16px] hover:bg-white hover:text-[#111827] transition-all"
            >
              Gửi ảnh qua Zalo
            </a>
          </div>
        </div>
      </div>

      {/* ================= ĐIỂM MẠNH ================= */}
      <div className="bg-[#fdf7ef] border-b border-[#f5d6af]">
        <div className="max-w-[1400px] mx-auto px-4 md:px-10 py-4 md:py-5 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {highlights.map((h) => (
            <div key={h.title} className="flex items-center gap-3">
              <span className="text-2xl md:text-3xl flex-shrink-0">{h.icon}</span>
              <div>
                <div className="font-bold text-[#111827] text-[15px] md:text-[17px] leading-tight">{h.title}</div>
                <div className="text-gray-600 text-[13px] md:text-[15px] leading-snug">{h.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= GRID DỊCH VỤ ================= */}
      <div className="py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto px-4 md:px-10">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="!p-0 !m-0 !text-2xl md:!text-4xl !leading-tight font-bold !text-[#111827] uppercase tracking-tight">
              Dịch Vụ <span className="text-[#bc700a]">{category.name}</span>
            </h2>
            <p className="!mb-0 text-gray-600 text-[15px] md:text-lg font-medium italic mt-1">
              {category.services.length} dịch vụ – chọn loại bạn cần bán để xem chi tiết
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-[#bc700a] to-[#e08a0d] mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {category.services.map((srv) => (
              <Link
                key={srv.href}
                href={srv.href}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#e08a0d]/40 hover:-translate-y-1"
              >
                <div className="relative h-52 md:h-60 overflow-hidden bg-gray-100">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                  />
                  <span className="absolute top-3 left-3 bg-[#e08a0d] text-white text-[12px] md:text-[13px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow">
                    Giá cao
                  </span>
                </div>

                <div className="p-4 md:p-5 flex flex-col flex-grow">
                  <h3 className="!p-0 !m-0 !mb-2 font-bold !text-[#111827] group-hover:!text-[#e08a0d] text-[18px] md:text-[21px] leading-tight transition-colors">
                    {srv.title}
                  </h3>
                  <p className="!mb-4 text-gray-600 text-[15px] md:text-[16px] leading-relaxed flex-grow">
                    {srv.desc}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 text-[#e08a0d] font-bold text-[14px] md:text-[15px] uppercase tracking-widest">
                      Xem chi tiết
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                    <span className="text-[13px] text-gray-500 font-semibold">Báo giá miễn phí</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ================= BÀI VIẾT DỊCH VỤ (chỉ hiện ở trang danh mục) ================= */}
      {category.articles && category.articles.length > 0 && (
        <div className="pb-8 md:pb-12">
          <div className="max-w-[1400px] mx-auto px-4 md:px-10">
            <div className="text-center mb-6 md:mb-8">
              <h2 className="!p-0 !m-0 !text-2xl md:!text-4xl !leading-tight font-bold !text-[#111827] uppercase tracking-tight">
                Bài Viết <span className="text-[#bc700a]">Dịch Vụ</span>
              </h2>
              <p className="!mb-0 text-gray-600 text-[15px] md:text-lg font-medium italic mt-1">
                {category.articlesSubtitle}
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-[#bc700a] to-[#e08a0d] mx-auto mt-3 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {category.articles.map((a) => (
                <Link
                  key={a.slug}
                  href={`/${a.slug}`}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#e08a0d]/40 hover:-translate-y-1"
                >
                  <div className="relative h-52 md:h-60 overflow-hidden bg-gray-100">
                    <img
                      src={a.cover}
                      alt={a.cardTitle}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                    />
                    <span className="absolute top-3 left-3 bg-[#111827] text-white text-[12px] md:text-[13px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow">
                      Bài viết
                    </span>
                  </div>
                  <div className="p-4 md:p-5 flex flex-col flex-grow">
                    <h3 className="!p-0 !m-0 !mb-2 font-bold !text-[#111827] group-hover:!text-[#e08a0d] text-[18px] md:text-[21px] leading-tight transition-colors">
                      {a.cardTitle}
                    </h3>
                    <p className="!mb-4 text-gray-600 text-[15px] md:text-[16px] leading-relaxed flex-grow">{a.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-[#e08a0d] font-bold text-[14px] md:text-[15px] uppercase tracking-widest">
                      Đọc bài viết
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= CTA ================= */}
      <div className="px-4 md:px-10 pb-8 md:pb-12">
        <div className="max-w-[1400px] mx-auto bg-[#111827] rounded-3xl px-6 md:px-12 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-56 h-56 bg-[#e08a0d]/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 text-center md:text-left">
            <h2 className="!p-0 !m-0 !text-white !text-xl md:!text-3xl !leading-tight font-bold uppercase">
              Không thấy món đồ bạn cần bán?
            </h2>
            <p className="!mb-0 text-gray-300 text-[15px] md:text-lg mt-2">
              Gọi ngay hoặc gửi ảnh qua Zalo – Việt Anh báo giá trong 5 phút.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${HOTLINE}`}
              className="bg-[#e08a0d] hover:bg-white hover:text-[#111827] text-white px-7 py-3 rounded-xl font-bold uppercase tracking-widest text-[14px] md:text-[16px] transition-all shadow-lg"
            >
              Gọi {HOTLINE_TEXT}
            </a>
            <Link
              href="/lien-he"
              className="border border-white/30 text-white hover:bg-white hover:text-[#111827] px-7 py-3 rounded-xl font-bold uppercase tracking-widest text-[14px] md:text-[16px] transition-all"
            >
              Liên hệ
            </Link>
          </div>
        </div>
      </div>

      {/* ================= DANH MỤC CÒN LẠI ================= */}
      <div className="bg-gray-50 border-t border-gray-100 py-8 md:py-10">
        <div className="max-w-[1400px] mx-auto px-4 md:px-10">
          <div className="flex items-end justify-between gap-4 mb-4">
            <h2 className="!p-0 !m-0 !text-xl md:!text-2xl !leading-tight font-bold !text-[#111827] uppercase">
              Xem thêm: <span className="text-[#bc700a]">{other.name}</span>
            </h2>
            <Link href={`/${other.slug}`} className="text-[#e08a0d] font-bold text-[14px] md:text-[15px] uppercase tracking-widest whitespace-nowrap hover:underline">
              Xem tất cả →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {other.services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="bg-white border border-gray-200 hover:border-[#e08a0d] hover:text-[#e08a0d] text-gray-700 font-semibold text-[15px] md:text-[16px] px-4 py-2 rounded-full transition-colors"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
