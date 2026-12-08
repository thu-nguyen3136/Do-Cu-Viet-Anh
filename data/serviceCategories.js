// Danh mục dịch vụ dùng cho 2 trang tổng hợp: /thu-mua-cua-cu và /thu-mua-do-cu
// Thêm / bớt dịch vụ chỉ cần sửa ở file này.

export const SITE_URL = 'https://thanhlycuacutphcm.com';

export const categories = {
  'thu-mua-cua-cu': {
    slug: 'thu-mua-cua-cu',
    name: 'Thu Mua Cửa Cũ',
    mainTitle: 'Thu Mua',
    highlightTitle: 'Cửa Cũ',
    seoTitle: 'Thu Mua Cửa Cũ Giá Cao Tận Nơi TP.HCM - Đồ Cũ Việt Anh',
    seoDescription:
      'Đồ Cũ Việt Anh thu mua cửa cũ giá cao tận nơi tại TP.HCM: cửa gỗ, cửa sắt, cửa nhôm Xingfa, cửa cuốn, cổng nhôm đúc. Báo giá nhanh, thanh toán tiền mặt ngay.',
    intro:
      'Thu mua tất cả các loại cửa đã qua sử dụng: cửa gỗ, cửa sắt, cửa nhôm kính, cửa cuốn, cổng nhôm đúc… Khảo sát tận nơi, tháo dỡ – vận chuyển miễn phí, trả tiền mặt ngay.',
    heroImage: '/thu-mua-cua-cu-hcm.jpg',
    articlesSubtitle: 'Thu mua theo khu vực và theo từng loại cửa',
    services: [
      {
        title: 'Thu Mua Cửa Cũ Giá Cao',
        href: '/thu-mua-cua-cu-gia-cao',
        image: '/thu-mua-cua-cu-hcm.jpg',
        desc: 'Thu mua trọn gói mọi loại cửa cũ từ nhà ở, công trình cải tạo, nhà xưởng.',
      },
      {
        title: 'Thu Mua Cửa Nhôm Xingfa',
        href: '/thu-mua-cua-nhom',
        image: '/thu-mua-cua-nhom-xingfa.jpg',
        desc: 'Cửa nhôm kính, nhôm Xingfa, cửa nhựa lõi thép – định giá theo hiện trạng.',
      },
      {
        title: 'Thu Mua Cửa Gỗ Cũ',
        href: '/thu-mua-cua-go',
        image: '/thu-mua-cua-go.jpg',
        desc: 'Cửa gỗ căm xe, gõ, lim, cửa thông phòng, cửa chính, cửa sổ giá cao.',
      },
      {
        title: 'Thu Mua Cổng Nhôm Đúc',
        href: '/thu-mua-cong-nhom',
        image: '/thu-mua-cong-nhom-duc.jpg',
        desc: 'Cổng nhôm đúc, hàng rào, lan can nhôm đúc cũ – tháo dỡ tận nơi.',
      },
      {
        title: 'Thu Mua Cửa Cuốn Cũ',
        href: '/thu-mua-cua-cuon',
        image: '/thu-mua-cua-cuon-cu.jpg',
        desc: 'Cửa cuốn tấm liền, khe thoáng, cửa cuốn Đức cùng motor, bộ lưu điện.',
      },
      {
        title: 'Thu Mua Cửa Sắt Cũ',
        href: '/thu-mua-cua-sat',
        image: '/thu-mua-cua-sat-cu.jpg',
        desc: 'Cửa sắt, cổng sắt, cửa xếp, khung sắt cũ – cân ký hoặc định giá theo bộ.',
      },
    ],
    // Bài viết dịch vụ: CHỈ hiển thị trong trang danh mục này (không có trên menu, không có trên trang chủ).
    // Ảnh đại diện (cover) của mỗi bài KHÔNG được trùng nhau – có kiểm tra tự động ở cuối file.
    articles: [
      {
        slug: 'thu-mua-cua-nhom-xingfa-quan-1',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Nhôm Xingfa Quận 1',
        excerpt: 'Thu mua cửa nhôm Xingfa cũ, cửa nhôm kính, vách nhôm tại Quận 1 – khảo sát, tháo dỡ tận nơi.',
        cover: '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-1.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-nhom-xingfa-quan-2',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Nhôm Xingfa Quận 2',
        excerpt: 'Thu mua cửa nhôm Xingfa cũ, cửa nhôm kính, vách nhôm tại Thảo Điền, An Phú, Thủ Thiêm, Cát Lái.',
        cover: '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-2.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-nhom-xingfa-quan-3',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Nhôm Xingfa Quận 3',
        excerpt: 'Thu mua cửa nhôm Xingfa cũ, cửa nhôm kính, vách nhôm tại Bàn Cờ, Xuân Hòa, Nhiêu Lộc.',
        cover: '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-6.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-nhom-xingfa-quan-5',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Nhôm Xingfa Quận 5',
        excerpt: 'Thu mua cửa nhôm Xingfa cũ, cửa kính mặt tiền, vách nhôm tại Chợ Lớn, An Đông, Chợ Quán.',
        cover: '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-8.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-nhom-xingfa-quan-10',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Nhôm Xingfa Quận 10',
        excerpt: 'Thu mua cửa nhôm Xingfa cũ, cửa nhôm kính, vách nhôm tại Vườn Lài, Hòa Hưng, Diên Hồng.',
        cover: '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-19.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-nhom-xingfa-tai-binh-duong',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương',
        excerpt: 'Thu mua cửa nhôm Xingfa, vách kính nhà xưởng, văn phòng tại Thủ Dầu Một, Thuận An, Dĩ An, Bến Cát.',
        cover: '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-4.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-go-cu-tai-tphcm',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Gỗ Cũ Tại TPHCM',
        excerpt: 'Thu mua cửa gỗ tự nhiên, gỗ công nghiệp, cửa phòng, cửa chính và cửa tháo dỡ công trình khắp TP.HCM.',
        cover: '/image/cua-go/thu-mua-cua-go-cu.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-go-cong-trinh-tai-tphcm',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Gỗ Công Trình Tại TPHCM',
        excerpt: 'Thu mua cửa gỗ số lượng lớn từ khách sạn, chung cư, văn phòng, công trình tháo dỡ – báo giá theo lô.',
        cover: '/image/cua-go/thanh-ly-cua-go-cu-3.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
      {
        slug: 'thu-mua-cua-go-cu-gia-cao-tai-tphcm',
        category: 'thu-mua-cua-cu',
        cardTitle: 'Thu Mua Cửa Gỗ Cũ Giá Cao Tại TPHCM',
        excerpt: 'Cửa căm xe, gõ đỏ, lim, hương được định giá đúng chất liệu – kèm 5 cách bán cửa gỗ cũ được giá cao.',
        cover: '/image/cua-go/thu-mua-cua-go-cu-gia-cao.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
    ],
  },

  'thu-mua-do-cu': {
    slug: 'thu-mua-do-cu',
    name: 'Thu Mua Đồ Cũ',
    mainTitle: 'Thu Mua',
    highlightTitle: 'Đồ Cũ',
    seoTitle: 'Thu Mua Đồ Cũ Giá Cao Tận Nơi TP.HCM - Đồ Cũ Việt Anh',
    seoDescription:
      'Đồ Cũ Việt Anh thu mua đồ cũ giá cao tại TP.HCM: thiết bị vệ sinh, tôn cũ, xác nhà kho xưởng, đồ gỗ, ván sàn, tủ bếp, bàn ghế gỗ. Có mặt nhanh, trả tiền mặt.',
    intro:
      'Thu mua đồ cũ gia đình, văn phòng, nhà xưởng với giá cao nhất thị trường. Có mặt sau 30 phút, báo giá minh bạch, tự tháo dỡ và vận chuyển, thanh toán ngay tại chỗ.',
    heroImage: '/thu-mua-do-cu-uy-tin-hcm.jpeg',
    articlesSubtitle: 'Hướng dẫn thanh lý và thu mua từng loại đồ cũ',
    services: [
      {
        title: 'Thu Mua Thiết Bị Vệ Sinh Cũ',
        href: '/thu-mua-thiet-bi-ve-sinh',
        image: '/thu-mua-thiet-bi-ve-sinh-viet-anh.jpg',
        desc: 'Bồn cầu, lavabo, bồn tắm, vòi sen, gương… các hãng TOTO, INAX, American.',
      },
      {
        title: 'Thu Mua Tôn Cũ',
        href: '/thu-mua-ton-cu',
        image: '/thu-mua-ton-cu.jpg',
        desc: 'Tôn lợp, tôn nhà xưởng, tôn lạnh, tôn cách nhiệt – số lượng lớn nhỏ.',
      },
      {
        title: 'Thu Mua Xác Nhà Kho Xưởng',
        href: '/thu-mua-xac-nha-xuong',
        image: '/thu-mua-xac-nha-xuong.jpg',
        desc: 'Mua xác nhà cũ, kho xưởng, khung kèo thép – tháo dỡ, dọn mặt bằng sạch.',
      },
      {
        title: 'Thu Mua Đồ Gỗ Cũ',
        href: '/thu-mua-do-go',
        image: '/thu-mua-do-go-cu.jpg',
        desc: 'Đồ gỗ xưa và nay: tủ, giường, sập, tủ thờ, kệ tivi gỗ tự nhiên.',
      },
      {
        title: 'Thu Mua Ván Sàn Gỗ',
        href: '/thu-mua-van-san-go',
        image: '/thu-mua-van-san-go-cu.png',
        desc: 'Ván sàn gỗ tự nhiên, gỗ công nghiệp đã qua sử dụng – tháo dỡ tận nơi.',
      },
      {
        title: 'Thu Mua Tủ Bếp Cũ',
        href: '/thu-mua-tu-bep',
        image: '/thu-mua-tu-bep-cu.jpg',
        desc: 'Tủ bếp gỗ, tủ bếp acrylic, tủ bếp inox cùng thiết bị bếp đi kèm.',
      },
      {
        title: 'Thu Mua Bàn Ghế Gỗ Cũ',
        href: '/thu-mua-ban-ghe-go',
        image: '/thu-mua-ban-ghe-go-cu.jpg',
        desc: 'Salon gỗ, bàn ăn, bàn ghế gỗ hương, gõ đỏ, căm xe giá cao.',
      },
    ],
    articles: [
      {
        slug: 'thu-mua-tu-bep-go-cu-tai-tphcm',
        category: 'thu-mua-do-cu',
        cardTitle: 'Thu Mua Tủ Bếp Gỗ Cũ Tại TPHCM',
        excerpt: 'Tủ bếp gỗ tự nhiên, MDF, Acrylic – tủ trên, tủ dưới, nguyên bộ chữ L, chữ U. Tháo dỡ tận nơi.',
        cover: '/image/tu-bep/thanh-ly-tu-bep-gia-cao-tphcm.jpg',
        datePublished: '2026-12-08',
        dateModified: '2026-12-08',
      },
    ],
  },
};

// ===== Hàm tiện ích cho bài viết =====
export function getArticle(slug) {
  for (const c of Object.values(categories)) {
    const a = (c.articles || []).find((x) => x.slug === slug);
    if (a) return a;
  }
  throw new Error(`Không tìm thấy bài viết: ${slug}`);
}

// Chặn trùng ảnh đại diện giữa các bài viết và với ảnh thẻ dịch vụ (build sẽ báo lỗi nếu trùng)
(() => {
  const seen = new Map();
  for (const c of Object.values(categories)) {
    for (const s of c.services) seen.set(s.image, `dịch vụ "${s.title}"`);
  }
  for (const c of Object.values(categories)) {
    for (const a of c.articles || []) {
      if (seen.has(a.cover)) {
        throw new Error(`Ảnh đại diện ${a.cover} của bài "${a.slug}" bị trùng với ${seen.get(a.cover)}`);
      }
      seen.set(a.cover, `bài "${a.slug}"`);
    }
  }
})();
