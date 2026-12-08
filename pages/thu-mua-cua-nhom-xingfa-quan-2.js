import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-nhom-xingfa-quan-2'),
  title: 'Thu Mua Cửa Nhôm Xingfa Quận 2 Giá Cao, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Cửa Nhôm Xingfa Quận 2 Giá Cao – Biệt Thự, Căn Hộ, Văn Phòng',
  description:
    'Thu mua cửa nhôm Xingfa Quận 2: cửa biệt thự, căn hộ, vách kính văn phòng tại Thảo Điền, An Phú, Thủ Thiêm. Tháo dỡ tận nơi, trả tiền ngay.',
  keywords:
    'thu mua cửa nhôm Xingfa quận 2, thu mua cửa nhôm xingfa cũ quận 2, thanh lý cửa nhôm xingfa quận 2, thu mua cửa nhôm kính quận 2, thu mua vách nhôm kính quận 2, thu mua cửa nhôm Xingfa Thảo Điền, thu mua cửa nhôm kính TP Thủ Đức',
  coverAlt: 'Thu mua cửa nhôm Xingfa Quận 2 – cửa xếp trượt 4 cánh nhôm Xingfa tại biệt thự',
  coverWidth: 768,
  coverHeight: 812,
  serviceType: 'Thu mua cửa nhôm Xingfa cũ',
  areaServed: 'Quận 2 cũ (TP. Thủ Đức), TP.HCM',
};

const toc = [
  { id: 'dich-vu-gom-nhung-loai-nao', label: 'Dịch vụ thu mua cửa nhôm Xingfa Quận 2 gồm những loại nào?' },
  { id: 'nhieu-tinh-trang', label: 'Thu mua cửa nhôm Xingfa cũ với nhiều tình trạng' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa nhôm Xingfa Quận 2 được tính như thế nào?' },
  { id: 'yeu-to-anh-huong-gia', label: 'Yếu tố ảnh hưởng đến giá cửa nhôm Xingfa cũ' },
  { id: 'cua-nhom-kinh-vach-kinh', label: 'Thu mua cửa nhôm kính, vách nhôm kính và cửa cũ khác' },
  { id: 'tan-noi-quan-2', label: 'Thu mua tận nơi tại khu vực Quận 2 cũ' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'vi-sao-chon-viet-anh', label: 'Vì sao chủ nhà Quận 2 chọn Việt Anh?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Việt Anh có thu mua cửa nhôm Xingfa ở Thảo Điền, An Phú không?',
    a: 'Có. Chúng tôi thường xuyên mua cửa nhôm tại các khu biệt thự Thảo Điền, căn hộ An Phú, văn phòng Thủ Thiêm và cả khu Bình Trưng, Cát Lái, Thạnh Mỹ Lợi.',
  },
  {
    q: 'Căn hộ chung cư cần chuẩn bị gì để tháo dỡ cửa?',
    a: 'Bạn chỉ cần báo lịch với ban quản lý. Việt Anh cung cấp danh sách thợ, thông tin xe và thi công đúng khung giờ, đúng thang hàng theo quy định tòa nhà.',
  },
  {
    q: 'Cửa xếp trượt nhiều cánh của biệt thự có được giá không?',
    a: 'Thường được giá khá tốt vì khổ lớn, nhiều phụ kiện và kính dày. Giá cụ thể tùy hệ nhôm, độ nguyên vẹn của ray, bánh xe và kính.',
  },
  {
    q: 'Kính hộp, kính cường lực dày có được tính tiền riêng không?',
    a: 'Nếu kính còn nguyên và tháo được an toàn, kính được cộng vào giá trị bộ cửa. Kính nứt vỡ sẽ không tính giá.',
  },
  {
    q: 'Tôi có nên tự tháo cửa trước để tiết kiệm thời gian?',
    a: 'Không nên. Tháo sai cách dễ làm cong khung, vỡ kính, mất phụ kiện và giảm giá trị. Việt Anh có thợ tháo dỡ chuyên nghiệp.',
  },
  {
    q: 'Bao lâu thì Việt Anh có mặt tại Quận 2?',
    a: 'Thông thường trong ngày hoặc sáng hôm sau, tùy lịch và quy định ra vào của tòa nhà, khu biệt thự.',
  },
  {
    q: 'Có thể gửi ảnh qua Zalo để báo giá trước không?',
    a: 'Được. Gửi ảnh và số lượng qua Zalo 0988.257.479, Việt Anh báo giá sơ bộ trong vài phút.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-cua-nhom-xingfa-tai-binh-duong', title: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-1', title: 'Thu Mua Cửa Nhôm Xingfa Quận 1' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-3', title: 'Thu Mua Cửa Nhôm Xingfa Quận 3' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-5', title: 'Thu Mua Cửa Nhôm Xingfa Quận 5' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-10', title: 'Thu Mua Cửa Nhôm Xingfa Quận 10' },
  { href: '/thu-mua-cua-cu-gia-cao', title: 'Thu Mua Cửa Cũ Giá Cao' },
  { href: '/thu-mua-cua-sat', title: 'Thu Mua Cửa Sắt Cũ' },
  { href: '/thu-mua-cua-cuon', title: 'Thu Mua Cửa Cuốn Cũ' },
  { href: '/thu-mua-cua-go', title: 'Thu Mua Cửa Gỗ Cũ' },
  { href: '/thu-mua-xac-nha-xuong', title: 'Thu Mua Xác Nhà Kho Xưởng' },
];

function Fig({ n, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${n}.jpg`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaNhomXingfaQuan2() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Nhà ở Quận 2 cũ – từ biệt thự Thảo Điền, căn hộ cao tầng An Phú đến văn phòng Thủ Thiêm – thường dùng hệ cửa nhôm
        Xingfa khổ lớn, kính dày, phụ kiện tốt. Khi cải tạo hay đổi phong cách nội thất, những bộ cửa này vẫn còn rất
        "đáng tiền". Vì vậy, thay vì để thợ thi công chở đi miễn phí, bạn nên tìm đơn vị{' '}
        <strong>thu mua cửa nhôm Xingfa Quận 2</strong> để được định giá đúng giá trị.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> chuyên mua lại cửa đi, cửa lùa, cửa xếp trượt, cửa sổ và vách kính khung
        nhôm Xingfa đã qua sử dụng tại khu vực Quận 2 cũ (nay thuộc TP. Thủ Đức). Đội ngũ quen làm việc với ban quản lý
        chung cư, khu biệt thự có bảo vệ và các tòa văn phòng – tháo dỡ gọn gàng, đúng giờ quy định. Đây là một nhánh trong
        dịch vụ <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> hơn 15 năm của chúng tôi.
      </p>

      <div className={s.note}>
        <p>
          🏡 <strong>Đang cải tạo biệt thự, căn hộ?</strong> Chụp ảnh các bộ cửa cần bỏ, gửi Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh báo giá trước khi bạn tháo dỡ.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="dich-vu-gom-nhung-loai-nao">1. Dịch vụ thu mua cửa nhôm Xingfa Quận 2 gồm những loại nào?</h2>
      <p>
        Đặc thù công trình ở Quận 2 là cửa kích thước lớn, nhiều cánh và hay đi kèm kính hộp, kính cường lực dày. Việt Anh
        nhận mua lại các nhóm sản phẩm sau:
      </p>
      <ul>
        <li><strong>Cửa xếp trượt 4 – 6 cánh</strong> mở ra sân vườn, hồ bơi, ban công biệt thự.</li>
        <li>Cửa lùa khổ lớn, cửa trượt quay ra lô gia căn hộ.</li>
        <li>Cửa đi chính 2 cánh, 4 cánh mở quay có ô fix phía trên.</li>
        <li>Cửa sổ mở hất, mở quay, cửa sổ vòm.</li>
        <li>Vách kính phòng tắm, vách ngăn phòng làm việc tại gia.</li>
        <li>Vách kính khung nhôm của văn phòng, showroom Thủ Thiêm.</li>
        <li>Thanh nhôm Xingfa, phụ kiện Kinlong, Cmech còn dư sau thi công.</li>
      </ul>
      <p>
        Cửa nhôm Việt Pháp, PMA, PMI hay cửa nhôm kính thông thường cũng được thu mua. Chi tiết xem tại trang{' '}
        <Link href="/thu-mua-cua-nhom">thu mua cửa nhôm Xingfa</Link>.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="nhieu-tinh-trang">2. Thu mua cửa nhôm Xingfa cũ tại Quận 2 với nhiều tình trạng</h2>
      <p>
        Không phải cửa nhôm Xingfa cũ nào cũng có giá trị như nhau. Bộ cửa còn nguyên khung, kính và phụ kiện thường tái
        sử dụng được tốt hơn cửa đã tháo rời hay hư hỏng nặng. Việt Anh tiếp nhận các trường hợp sau:
      </p>
      <h3>Cửa nhôm Xingfa còn nguyên bộ</h3>
      <p>
        Cửa còn đủ khung bao, cánh, kính và phụ kiện là nhóm giữ giá tốt nhất. Nếu cửa vẫn đóng mở bình thường, khung
        không cong vênh, bề mặt ít trầy xước thì sẽ có lợi thế khi định giá.
      </p>
      <h3>Cửa nhôm Xingfa tại biệt thự, nhà phố</h3>
      <p>
        Biệt thự và nhà phố thường dùng nhiều loại cửa nhôm kính với kích thước khác nhau. Khi thay đổi thiết kế, chủ nhà
        có thể thanh lý cửa đi, cửa sổ, cửa ban công hoặc cả hệ vách kính. Việt Anh khảo sát từng hạng mục, xem xét thu mua
        nguyên bộ hoặc theo vật liệu tùy hiện trạng.
      </p>
      <h3>Cửa nhôm kính tại căn hộ, chung cư</h3>
      <p>
        Cửa nhôm kính cũ tại căn hộ được thu mua khi chủ nhà cải tạo nội thất hoặc thay cửa. Với chung cư, phương án tháo
        dỡ và vận chuyển sẽ tuân theo quy định của ban quản lý về thang máy, lối đi và giờ thi công.
      </p>
      <h3>Cửa nhôm Xingfa bị hư hỏng</h3>
      <p>
        Cửa vỡ kính, thiếu khóa, hỏng bản lề, xệ cánh hay xuống cấp vẫn được khảo sát. Giá dựa trên tình trạng khung nhôm
        và phần vật liệu còn tận dụng được.
      </p>
      <h3>Cửa nhôm Xingfa đã tháo rời</h3>
      <p>
        Nếu cửa đã tháo khỏi công trình, bạn chỉ cần gửi hình ảnh và số lượng để được tư vấn. Với thanh nhôm rời, giá căn
        cứ vào khối lượng, chủng loại và chất lượng vật liệu.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="gia-thu-mua">3. Giá thu mua cửa nhôm Xingfa Quận 2 được tính như thế nào?</h2>
      <p>
        Với nhà ở Quận 2, phần lớn cửa còn tốt nên Việt Anh thường <strong>định giá theo bộ</strong> thay vì cân ký. Mức
        giá thu mua cửa nhôm Xingfa cũ phụ thuộc vào:
      </p>
      <h3>Những gì làm tăng giá</h3>
      <ul>
        <li>Cửa khổ lớn, nhiều cánh, kính hộp hoặc kính cường lực 8 – 10 ly còn nguyên.</li>
        <li>Nhôm hệ 55, hệ 93 chính hãng, màu sơn ít phai.</li>
        <li>Phụ kiện đồng bộ, khóa đa điểm, bản lề 3D hoạt động êm.</li>
        <li>Tháo dỡ thuận lợi: tầng thấp, có thang hàng, xe tải đỗ gần.</li>
      </ul>
      <h3>Những gì làm giảm giá</h3>
      <ul>
        <li>Khung bị cắt, móp, cong vênh, kính nứt vỡ.</li>
        <li>Thiếu phụ kiện, ron cao su lão hóa.</li>
        <li>Cửa phải hạ bằng dây ở tầng cao hoặc chỉ được tháo vào khung giờ hẹp.</li>
      </ul>
      <Fig n={7} w={900} h={1200} maxW={500} alt="Cửa nhôm Xingfa cũ được kiểm tra, phân loại trước khi định giá" />
      <h3>Trường hợp nào tính theo ký?</h3>
      <p>
        Cửa hư hỏng nặng, đã cắt rời hoặc chỉ còn thanh nhôm sẽ được cân theo khối lượng nhôm thu hồi, trừ phần kính và
        tạp chất. Để giữ giá tốt, bạn đừng tự cắt hay tháo phụ kiện trước khi Việt Anh khảo sát.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="yeu-to-anh-huong-gia">4. Những yếu tố ảnh hưởng đến giá thu mua cửa nhôm Xingfa cũ</h2>
      <h3>Hệ nhôm và chất lượng thanh nhôm</h3>
      <p>
        Cửa nhôm Xingfa có nhiều hệ và quy cách khác nhau. Xác định đúng hệ nhôm, nguồn gốc và tình trạng thanh nhôm giúp
        đánh giá chính xác khả năng tái sử dụng.
      </p>
      <h3>Tình trạng kính và phụ kiện</h3>
      <p>Kính nguyên vẹn, khóa hoạt động tốt, bản lề chắc chắn, ray trượt không hư hỏng giúp bộ cửa được giá cao hơn.</p>
      <h3>Kích thước và số lượng cửa</h3>
      <p>
        Công trình có nhiều bộ cửa cùng loại, kích thước đồng bộ sẽ thuận lợi hơn khi khảo sát, tháo dỡ và vận chuyển.
      </p>
      <h3>Vị trí và điều kiện tháo dỡ</h3>
      <p>
        Đây là yếu tố đặc biệt quan trọng tại Quận 2 – nơi có nhiều biệt thự, căn hộ cao tầng, nhà phố và văn phòng. Cửa
        ở tầng cao, phải vận chuyển qua thang máy, hành lang hẹp hoặc có quy định riêng về giờ thi công sẽ cần phương án
        tháo dỡ phù hợp; Việt Anh sẽ bố trí nhân lực và xe tương ứng.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="cua-nhom-kinh-vach-kinh">5. Thu mua cửa nhôm kính, vách nhôm kính và nhiều loại cửa cũ khác</h2>
      <p>
        Khi cải tạo biệt thự hay căn hộ, thường không chỉ có cửa nhôm cần thanh lý. Việt Anh có thể mua luôn trong một lần
        khảo sát:
      </p>
      <ul>
        <li>Vách kính cường lực phòng tắm, lan can kính ban công.</li>
        <li>Cửa kính thủy lực mặt tiền văn phòng, showroom.</li>
        <li>Cửa gỗ phòng ngủ, cửa chính – xem <Link href="/thu-mua-cua-go">thu mua cửa gỗ cũ</Link>.</li>
        <li>Cổng, hàng rào sắt – xem <Link href="/thu-mua-cua-sat">thu mua cửa sắt cũ</Link>.</li>
        <li>Cửa cuốn gara – xem <Link href="/thu-mua-cua-cuon">thu mua cửa cuốn cũ</Link>.</li>
      </ul>
      <p>
        Gom tất cả trong một lần giúp bạn chỉ phải làm việc với một đơn vị, dọn mặt bằng nhanh hơn và thường được giá tốt
        hơn so với bán lẻ từng món.
      </p>

      {/* ============ 6 ============ */}
      <h2 id="tan-noi-quan-2">6. Thu mua cửa nhôm Xingfa tận nơi tại khu vực Quận 2 cũ</h2>
      <p>
        Việt Anh nhận thu mua tại toàn bộ địa bàn Quận 2 trước đây – nay thuộc TP. Thủ Đức, và từ 01/07/2025 nằm trong
        các phường <strong>An Khánh, Bình Trưng và Cát Lái</strong>. Các khu vực thường xuyên phục vụ:
      </p>
      <h3>Thảo Điền</h3>
      <p>
        Nhiều biệt thự, nhà phố, căn hộ và công trình kinh doanh dùng hệ cửa nhôm kính. Việt Anh thu mua cửa đi, cửa sổ,
        cửa ban công và vách nhôm kính khi khách cần thay mới hoặc cải tạo.
      </p>
      <h3>An Phú</h3>
      <p>
        Nhu cầu thanh lý cửa nhôm đến từ căn hộ, nhà phố, biệt thự, văn phòng và mặt bằng kinh doanh. Cửa còn nguyên bộ
        hay đã tháo rời đều có thể gửi ảnh để được tư vấn.
      </p>
      <Fig n={15} w={900} h={1200} maxW={500} alt="Thu mua cửa lùa nhôm Xingfa kính tại nhà phố, căn hộ khu Thảo Điền – An Phú" />
      <h3>Thủ Thiêm</h3>
      <p>
        Với văn phòng, căn hộ và mặt bằng thương mại tại Thủ Thiêm, việc tháo dỡ cửa nhôm kính được thực hiện theo điều
        kiện vận chuyển và quy định thi công của từng tòa nhà.
      </p>
      <h3>Bình Trưng</h3>
      <p>Việt Anh thu mua cửa nhôm Xingfa cũ tại nhà phố, nhà ở và cửa hàng thuộc khu vực Bình Trưng.</p>
      <h3>Cát Lái, Thạnh Mỹ Lợi</h3>
      <p>
        Nhà ở, kho bãi, văn phòng và mặt bằng kinh doanh tại Cát Lái, Thạnh Mỹ Lợi đều có thể liên hệ để được tư vấn
        phương án thu mua cửa nhôm kính và vật liệu cũ.
      </p>
      <p>
        Ngoài Quận 2, chúng tôi nhận <Link href="/thu-mua-cua-cu-gia-cao">thu mua cửa cũ giá cao</Link> trên toàn TP.HCM,
        trong đó có dịch vụ <Link href="/thu-mua-cua-nhom-xingfa-quan-1">thu mua cửa nhôm Xingfa Quận 1</Link>.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="quy-trinh">7. Quy trình thu mua cửa nhôm Xingfa tại Quận 2</h2>
      {[
        ['Gửi ảnh và thông tin tòa nhà', 'Nhắn Zalo 0988.257.479 ảnh cửa, số lượng, tầng lắp đặt và tên dự án/khu biệt thự nếu có.'],
        ['Báo giá và đăng ký thi công', 'Việt Anh báo giá sơ bộ; với chung cư, chúng tôi chuẩn bị danh sách thợ và giấy tờ để bạn đăng ký với ban quản lý.'],
        ['Khảo sát, chốt giá', 'Kiểm tra thực tế kính, khung, phụ kiện; chốt giá cuối và lịch tháo dỡ phù hợp khung giờ cho phép.'],
        ['Tháo dỡ có che chắn', 'Lót sàn, bọc góc tường, dùng thang hàng đúng quy định, vận chuyển ra xe gọn gàng.'],
        ['Thanh toán, vệ sinh', 'Trả tiền ngay khi hàng lên xe; dọn sạch khu vực tháo dỡ trước khi bàn giao.'],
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
      <h2 id="vi-sao-chon-viet-anh">8. Vì sao chủ nhà Quận 2 chọn Đồ Cũ Việt Anh?</h2>
      <ul>
        <li><strong>Hiểu giá trị cửa cao cấp:</strong> phân biệt rõ kính hộp, kính cường lực, phụ kiện hãng để trả giá xứng đáng.</li>
        <li><strong>Quen quy trình chung cư:</strong> chủ động giấy tờ đăng ký thi công, đúng giờ, đúng thang hàng.</li>
        <li><strong>Tháo dỡ sạch sẽ:</strong> che chắn kỹ, không làm trầy sàn gỗ, đá hay tường mới sơn.</li>
        <li><strong>Mua trọn gói:</strong> cửa nhôm, vách kính, cửa gỗ, cổng sắt trong một lần.</li>
        <li><strong>Thanh toán ngay:</strong> tiền mặt hoặc chuyển khoản khi hàng lên xe.</li>
      </ul>
      <Fig n={10} w={900} h={1200} maxW={480} alt="Việt Anh thu mua cửa đi nhôm Xingfa kính cũ tại Quận 2" />

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa nhôm Xingfa Quận 2</h2>
      <p>
        Bạn chuẩn bị cải tạo biệt thự, bàn giao căn hộ hay trả văn phòng ở Quận 2? Gửi cho Việt Anh vài thông tin dưới đây
        để có giá ngay hôm nay:
      </p>
      <ul>
        <li>Ảnh từng loại cửa (chụp thẳng, thấy rõ khung và kính).</li>
        <li>Tên khu biệt thự, dự án căn hộ hoặc tòa văn phòng, tầng lắp đặt.</li>
        <li>Ngày dự kiến tháo dỡ và khung giờ ban quản lý cho phép.</li>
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
