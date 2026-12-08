import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-nhom-xingfa-tai-binh-duong'),
  title: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương Giá Cao, Tận Nơi',
  h1: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương Giá Cao – Nhận Cả Nhà Xưởng, Công Trình',
  description:
    'Thu mua cửa nhôm Xingfa tại Bình Dương: cửa nhà ở, vách kính nhà xưởng, văn phòng KCN ở Thuận An, Dĩ An, Thủ Dầu Một, Bến Cát. Tháo dỡ tận nơi.',
  keywords:
    'thu mua cửa nhôm Xingfa tại Bình Dương, thu mua cửa nhôm Xingfa Bình Dương, thu mua cửa nhôm xingfa cũ tại Bình Dương, thanh lý cửa nhôm xingfa Bình Dương, thu mua cửa nhôm kính tại Bình Dương, thu mua vách nhôm kính nhà xưởng, thu mua cửa nhôm Thủ Dầu Một, thu mua cửa nhôm Thuận An, thu mua cửa nhôm Dĩ An',
  coverAlt: 'Thu mua cửa nhôm Xingfa tại Bình Dương – cửa đi 4 cánh nhôm Xingfa tại công trình',
  coverWidth: 960,
  coverHeight: 960,
  serviceType: 'Thu mua cửa nhôm Xingfa cũ',
  areaServed: 'Bình Dương cũ (nay thuộc TP.HCM)',
};

const toc = [
  { id: 'vi-sao-nhu-cau-lon', label: 'Vì sao nhu cầu thanh lý cửa nhôm Xingfa ở Bình Dương lớn?' },
  { id: 'cac-loai-cua', label: 'Các loại cửa nhôm Xingfa Việt Anh thu mua' },
  { id: 'nha-xuong-cong-trinh', label: 'Thu mua cửa nhôm nhà xưởng, kho bãi, văn phòng khu công nghiệp' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa nhôm Xingfa tại Bình Dương tính thế nào?' },
  { id: 'meo-ban-duoc-gia', label: 'Mẹo bán cửa nhôm cũ được giá' },
  { id: 'khu-vuc', label: 'Khu vực thu mua tại Bình Dương' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'vi-sao-chon-viet-anh', label: 'Vì sao chọn Đồ Cũ Việt Anh?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Việt Anh có thu mua cửa nhôm Xingfa tại Bình Dương không?',
    a: 'Có. Việt Anh nhận thu mua cửa nhôm Xingfa cũ tại Thủ Dầu Một, Thuận An, Dĩ An, Bến Cát, Tân Uyên, Bàu Bàng và các khu vực khác thuộc Bình Dương cũ. Xưởng của chúng tôi ở Hóc Môn nên di chuyển lên Bình Dương rất thuận tiện.',
  },
  {
    q: 'Có thu mua cửa nhôm, vách kính trong nhà xưởng, khu công nghiệp không?',
    a: 'Có. Việt Anh nhận thu mua cửa nhôm kính, vách ngăn văn phòng xưởng, phòng sạch, cửa kho và nhôm kính công trình số lượng lớn; có thể làm theo giờ giấc và quy định ra vào của nhà máy.',
  },
  {
    q: 'Thanh lý số lượng lớn có được giá tốt hơn không?',
    a: 'Thông thường có. Khi số lượng lớn, chi phí khảo sát, nhân công và vận chuyển trên mỗi bộ cửa giảm, nên giá thu mua có thể tốt hơn so với thanh lý lẻ.',
  },
  {
    q: 'Cửa nhôm Xingfa bị vỡ kính, cong vênh có bán được không?',
    a: 'Được. Nếu khung còn dùng được, Việt Anh định giá theo phần khung và phụ kiện; cửa hư hỏng nặng sẽ được tính theo giá trị nhôm và vật liệu thu hồi.',
  },
  {
    q: 'Có hỗ trợ tháo dỡ cửa nhôm tận nơi tại Bình Dương không?',
    a: 'Có. Việt Anh bố trí thợ, dụng cụ và xe tải tháo dỡ, vận chuyển tận nơi; phương án và chi phí (nếu có) được thống nhất trước khi làm.',
  },
  {
    q: 'Thu mua cửa nhôm nhà trọ, nhà phố số lượng ít có nhận không?',
    a: 'Có. Dù chỉ vài bộ cửa, bạn vẫn có thể gửi ảnh qua Zalo để được báo giá; Việt Anh có thể gom lịch theo tuyến để phục vụ nhanh.',
  },
  {
    q: 'Tôi có thể gửi ảnh qua Zalo để báo giá trước không?',
    a: 'Được. Gửi ảnh tổng thể, số lượng, kích thước ước tính và địa chỉ qua Zalo 0988.257.479, Việt Anh báo giá sơ bộ trước khi khảo sát.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-xac-nha-xuong', title: 'Thu Mua Xác Nhà Kho Xưởng' },
  { href: '/thu-mua-ton-cu', title: 'Thu Mua Tôn Cũ' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-1', title: 'Thu Mua Cửa Nhôm Xingfa Quận 1' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-2', title: 'Thu Mua Cửa Nhôm Xingfa Quận 2' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-3', title: 'Thu Mua Cửa Nhôm Xingfa Quận 3' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-5', title: 'Thu Mua Cửa Nhôm Xingfa Quận 5' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-10', title: 'Thu Mua Cửa Nhôm Xingfa Quận 10' },
];

function Fig({ n, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${n}.jpg`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaNhomXingfaTaiBinhDuong() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Bạn đang tìm đơn vị <strong>thu mua cửa nhôm Xingfa tại Bình Dương</strong> để thanh lý cửa cũ khi sửa nhà, cải tạo văn
        phòng, chuyển nhà xưởng hay hoàn thiện lại công trình? Cửa nhôm Xingfa là vật liệu có giá trị thu hồi cao: khung còn
        tốt có thể tái sử dụng, khung hư hỏng vẫn bán được theo giá nhôm. Bán đúng chỗ, bạn vừa dọn gọn mặt bằng vừa thu
        lại một khoản tiền đáng kể.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> có xưởng tại Hóc Môn – chỉ cách Thuận An, Dĩ An, Thủ Dầu Một một quãng
        ngắn – nên lên Bình Dương khảo sát rất nhanh. Chúng tôi thu mua cửa nhôm Xingfa, cửa nhôm kính, vách ngăn nhôm kính
        và nhôm kính công trình với mọi số lượng, từ vài bộ cửa nhà trọ đến cả dãy văn phòng trong khu công nghiệp. Đây là
        một phần trong dịch vụ <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> hơn 15 năm của Việt Anh.
      </p>

      <div className={s.note}>
        <p>
          📞 <strong>Báo giá nhanh:</strong> chụp ảnh cửa gửi Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh báo giá sơ bộ trong vài phút, khảo sát tận nơi trong ngày.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="vi-sao-nhu-cau-lon">1. Vì sao nhu cầu thanh lý cửa nhôm Xingfa ở Bình Dương lớn?</h2>
      <p>
        Bình Dương (từ 01/07/2025 đã sáp nhập vào TP.HCM) là một trong những vùng công nghiệp sôi động nhất cả nước, với
        hàng loạt khu công nghiệp như VSIP, Sóng Thần, Mỹ Phước, Đồng An. Đi cùng là rất nhiều nhà xưởng, văn phòng, khu
        nhà trọ công nhân, nhà phố và khu dân cư mới – nơi cửa nhôm Xingfa được dùng rộng rãi. Vì vậy, nhu cầu thanh lý cửa
        nhôm cũ ở đây đến từ nhiều nguồn:
      </p>
      <ul>
        <li>Nhà xưởng chuyển địa điểm, thu hẹp hoặc nâng cấp dây chuyền, cải tạo văn phòng xưởng.</li>
        <li>Doanh nghiệp trả mặt bằng thuê, cần tháo dỡ vách ngăn và cửa nhôm kính đã lắp.</li>
        <li>Chủ nhà trọ, nhà phố sửa chữa, đổi sang mẫu cửa mới.</li>
        <li>Nhà thầu dư vật tư sau thi công: thanh nhôm Xingfa, cửa đặt sai kích thước, cửa mẫu.</li>
        <li>Công trình bị giải tỏa, phá dỡ nhưng cửa nhôm vẫn còn dùng được.</li>
      </ul>

      {/* ============ 2 ============ */}
      <h2 id="cac-loai-cua">2. Các loại cửa nhôm Xingfa Việt Anh thu mua</h2>
      <p>Chúng tôi nhận thu mua hầu hết các loại cửa và vật tư nhôm Xingfa đã qua sử dụng:</p>
      <ul>
        <li>Cửa đi nhôm Xingfa 1 cánh, 2 cánh, 4 cánh mở quay.</li>
        <li>Cửa lùa, cửa trượt, cửa xếp trượt nhôm Xingfa.</li>
        <li>Cửa sổ mở hất, mở quay, cửa sổ lùa.</li>
        <li>Vách ngăn nhôm kính văn phòng, vách kính mặt dựng, vách phòng sạch.</li>
        <li>Cửa nhôm kính cường lực mặt tiền nhà phố, showroom.</li>
        <li>Khung nhôm đã tháo rời, thanh nhôm Xingfa hệ 55, hệ 93 còn dư.</li>
        <li>Phụ kiện: khóa, bản lề 3D, tay nắm, ray trượt, bánh xe.</li>
      </ul>
      <p>
        Ngoài Xingfa, Việt Anh còn thu mua cửa nhôm Việt Pháp, PMA, PMI, nhôm hệ 700 – 1000 và cửa nhôm kính thông thường.
        Xem chi tiết dịch vụ <Link href="/thu-mua-cua-nhom">thu mua cửa nhôm Xingfa</Link>.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="nha-xuong-cong-trinh">3. Thu mua cửa nhôm nhà xưởng, kho bãi, văn phòng khu công nghiệp</h2>
      <p>
        Đây là thế mạnh của Việt Anh tại Bình Dương. Với các nhà máy, xưởng sản xuất và văn phòng trong khu công nghiệp,
        chúng tôi:
      </p>
      <ul>
        <li>Khảo sát toàn bộ hạng mục nhôm kính, báo giá trọn gói một lần.</li>
        <li>Làm việc theo quy định ra vào, giờ giấc và an toàn lao động của nhà máy.</li>
        <li>Bố trí đủ thợ, giàn giáo, xe tải để tháo dỡ nhanh, không ảnh hưởng sản xuất.</li>
        <li>Thu mua kèm các hạng mục khác như <Link href="/thu-mua-ton-cu">tôn cũ</Link>,{' '}
          <Link href="/thu-mua-cua-sat">cửa sắt</Link>, <Link href="/thu-mua-cua-cuon">cửa cuốn</Link> hay{' '}
          <Link href="/thu-mua-xac-nha-xuong">xác nhà xưởng</Link>.</li>
        <li>Dọn sạch và bàn giao mặt bằng đúng hẹn, phù hợp tiến độ trả xưởng.</li>
      </ul>
      <Fig n={17} w={1200} h={900} alt="Thu mua cửa lùa, vách kính nhôm Xingfa số lượng lớn từ nhà xưởng Bình Dương" />

      {/* ============ 4 ============ */}
      <h2 id="gia-thu-mua">4. Giá thu mua cửa nhôm Xingfa tại Bình Dương tính thế nào?</h2>
      <p>
        <strong>Giá thu mua cửa nhôm Xingfa cũ</strong> không cố định mà phụ thuộc vào từng lô hàng. Việt Anh định giá theo
        hai cách:
      </p>
      <h3>Định giá theo bộ (cửa còn tái sử dụng được)</h3>
      <ul>
        <li>Kích thước, số cánh, hệ nhôm (hệ 55, hệ 93…).</li>
        <li>Độ thẳng của khung, lớp sơn, độ kín khít khi đóng mở.</li>
        <li>Loại kính (kính thường, kính cường lực, kính hộp) và tình trạng kính.</li>
        <li>Phụ kiện còn đủ và hoạt động tốt hay không.</li>
      </ul>
      <h3>Định giá theo ký (cửa hư hỏng, nhôm rời)</h3>
      <ul>
        <li>Khối lượng nhôm sau khi phân loại.</li>
        <li>Nhôm sạch hay lẫn ron, kính, sắt.</li>
        <li>Giá nhôm trên thị trường tại thời điểm thu mua.</li>
      </ul>
      <p>
        Ngoài ra, số lượng và điều kiện tháo dỡ (tầng cao, trong khu công nghiệp, đường xe tải vào được hay không) cũng
        ảnh hưởng đến giá cuối cùng. Lô hàng càng lớn, chi phí trên mỗi bộ cửa càng thấp nên giá thường càng tốt.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="meo-ban-duoc-gia">5. Mẹo bán cửa nhôm cũ được giá</h2>
      <ul>
        <li><strong>Đừng cắt hoặc tháo vội:</strong> cửa còn nguyên bộ luôn được giá hơn nhôm vụn.</li>
        <li><strong>Giữ lại phụ kiện:</strong> khóa, bản lề, tay nắm đi kèm làm tăng giá trị bộ cửa.</li>
        <li><strong>Chụp ảnh tem nhôm:</strong> giúp xác định đúng hệ Xingfa và độ dày thanh nhôm.</li>
        <li><strong>Gom thanh lý một lần:</strong> bán cùng lúc nhiều hạng mục giúp tối ưu chi phí vận chuyển.</li>
        <li><strong>Báo trước điều kiện tháo dỡ:</strong> tầng, lối đi, giờ được thi công để báo giá sát thực tế.</li>
      </ul>
      <div className={s.note}>
        <p>
          Bạn ở TP.HCM? Việt Anh cũng nhận thu mua cửa nhôm Xingfa tại{' '}
          <Link href="/thu-mua-cua-nhom-xingfa-quan-1">Quận 1</Link>,{' '}
          <Link href="/thu-mua-cua-nhom-xingfa-quan-2">Quận 2</Link>,{' '}
          <Link href="/thu-mua-cua-nhom-xingfa-quan-3">Quận 3</Link>,{' '}
          <Link href="/thu-mua-cua-nhom-xingfa-quan-5">Quận 5</Link> và{' '}
          <Link href="/thu-mua-cua-nhom-xingfa-quan-10">Quận 10</Link>.
        </p>
      </div>

      {/* ============ 6 ============ */}
      <h2 id="khu-vuc">6. Khu vực thu mua cửa nhôm Xingfa tại Bình Dương</h2>
      <p>
        Việt Anh phục vụ toàn bộ địa bàn Bình Dương cũ, nay thuộc TP.HCM. Các khu vực thường xuyên có xe của chúng tôi:
      </p>
      <h3>Thuận An, Dĩ An</h3>
      <p>
        Giáp ranh TP.HCM, gần xưởng Hóc Môn nhất – có thể khảo sát trong vài giờ. Nhiều nhà phố, nhà trọ, văn phòng và nhà
        xưởng quanh KCN Sóng Thần, VSIP 1, Lái Thiêu, Đông Hòa.
      </p>
      <h3>Thủ Dầu Một</h3>
      <p>
        Khu trung tâm với nhà phố, cửa hàng, showroom và văn phòng – nhu cầu thanh lý cửa nhôm kính mặt tiền, vách kính văn
        phòng rất thường xuyên.
      </p>
      <Fig n={13} w={900} h={1200} maxW={480} alt="Cửa nhôm Xingfa cũ đã tháo dỡ được thu gom từ công trình tại Bình Dương" />
      <h3>Bến Cát, Bàu Bàng</h3>
      <p>
        Tập trung khu công nghiệp Mỹ Phước, Bàu Bàng với nhiều nhà xưởng lớn – phù hợp các lô thanh lý cửa nhôm, vách kính
        số lượng nhiều.
      </p>
      <h3>Tân Uyên, Bắc Tân Uyên</h3>
      <p>
        Nhiều nhà xưởng, kho bãi và khu dân cư mới; Việt Anh nhận thu mua cả cửa nhôm nhà ở lẫn nhôm kính công trình.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="quy-trinh">7. Quy trình thu mua cửa nhôm Xingfa tại Bình Dương</h2>
      {[
        ['Gửi thông tin', 'Gọi hoặc nhắn Zalo 0988.257.479 kèm ảnh cửa, số lượng, kích thước ước tính và địa chỉ.'],
        ['Báo giá sơ bộ', 'Việt Anh báo giá qua ảnh trong vài phút; lô lớn hoặc nhà xưởng sẽ hẹn khảo sát trực tiếp.'],
        ['Chốt giá và lịch tháo dỡ', 'Thống nhất giá, phạm vi tháo dỡ, thời gian thi công và phương án vận chuyển.'],
        ['Tháo dỡ, vận chuyển', 'Thợ Việt Anh tháo dỡ cẩn thận, che chắn khu vực xung quanh, chở hàng bằng xe tải.'],
        ['Thanh toán, bàn giao', 'Trả tiền mặt hoặc chuyển khoản ngay tại chỗ; dọn sạch và bàn giao mặt bằng.'],
      ].map(([t, d], i) => (
        <div className={s.step} key={t}>
          <div className={s.stepNum}>{i + 1}</div>
          <div>
            <h3>Bước {i + 1}: {t}</h3>
            <p>{d}</p>
          </div>
        </div>
      ))}

      {/* ============ 8 ============ */}
      <h2 id="vi-sao-chon-viet-anh">8. Vì sao chọn Đồ Cũ Việt Anh?</h2>
      <ul>
        <li><strong>Gần Bình Dương:</strong> xưởng ở Hóc Môn, có mặt nhanh tại Thuận An, Dĩ An, Thủ Dầu Một.</li>
        <li><strong>Hơn 15 năm kinh nghiệm:</strong> định giá đúng từng hệ nhôm, từng loại kính.</li>
        <li><strong>Nhận lô lớn:</strong> đủ nhân lực, xe tải cho nhà xưởng, văn phòng khu công nghiệp.</li>
        <li><strong>Thu mua trọn gói:</strong> cửa nhôm, cửa sắt, tôn, xác nhà xưởng trong một lần.</li>
        <li><strong>Minh bạch:</strong> chốt giá trước, cân ký công khai, thanh toán ngay.</li>
      </ul>
      <Fig n={5} w={900} h={1200} maxW={480} alt="Việt Anh thu mua cửa nhôm Xingfa cũ nhiều kích thước tại Bình Dương" />

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa nhôm Xingfa tại Bình Dương</h2>
      <p>Để được báo giá nhanh, bạn chuẩn bị giúp Việt Anh:</p>
      <ul>
        <li>Ảnh tổng thể cửa, vách nhôm kính cần thanh lý.</li>
        <li>Số lượng bộ cửa / số cánh, kích thước ước tính.</li>
        <li>Tình trạng: còn lắp trên công trình hay đã tháo rời.</li>
        <li>Địa chỉ, thời gian mong muốn tháo dỡ và quy định ra vào (nếu là nhà xưởng).</li>
      </ul>
      <div className={s.note}>
        <p><strong>THU MUA ĐỒ CŨ VIỆT ANH</strong></p>
        <p>📞 Hotline / Zalo: <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh</p>
        <p>📍 14 Lê Văn Khương, Xã Đông Thạnh, Huyện Hóc Môn, TP.HCM</p>
        <p>✉️ trinhvanviet1812@gmail.com</p>
        <p>🌐 <Link href="/">thanhlycuacutphcm.com</Link> – <Link href="/lien-he">Trang liên hệ</Link></p>
      </div>
    </ArticleLayout>
  );
}
