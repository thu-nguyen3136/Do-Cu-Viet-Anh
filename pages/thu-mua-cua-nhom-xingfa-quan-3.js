import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-nhom-xingfa-quan-3'),
  title: 'Thu Mua Cửa Nhôm Xingfa Quận 3 Giá Cao, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Cửa Nhôm Xingfa Quận 3 Giá Cao – Vách Kính Văn Phòng, Nhà Phố',
  description:
    'Thu mua cửa nhôm Xingfa Quận 3: vách kính văn phòng, cửa nhà phố, nhà hẻm tại Bàn Cờ, Xuân Hòa, Nhiêu Lộc. Tháo dỡ ngoài giờ, trả tiền ngay.',
  keywords:
    'thu mua cửa nhôm Xingfa quận 3, thu mua cửa nhôm xingfa cũ quận 3, thanh lý cửa nhôm xingfa quận 3, thu mua cửa nhôm kính quận 3, thu mua vách nhôm kính quận 3, thu mua cửa nhôm Xingfa Bàn Cờ, thu mua cửa nhôm Xingfa Xuân Hòa, thu mua cửa nhôm Xingfa Nhiêu Lộc',
  coverAlt: 'Thu mua cửa nhôm Xingfa Quận 3 – cửa đi 2 cánh nhôm Xingfa tại nhà phố',
  coverWidth: 900,
  coverHeight: 1200,
  serviceType: 'Thu mua cửa nhôm Xingfa cũ',
  areaServed: 'Quận 3 cũ (Bàn Cờ, Xuân Hòa, Nhiêu Lộc), TP.HCM',
};

const toc = [
  { id: 'dich-vu-gom-nhung-loai-nao', label: 'Dịch vụ thu mua cửa nhôm Xingfa Quận 3 gồm những loại nào?' },
  { id: 'nhieu-tinh-trang', label: 'Thu mua cửa nhôm Xingfa cũ với nhiều tình trạng' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa nhôm Xingfa Quận 3 được tính như thế nào?' },
  { id: 'yeu-to-anh-huong-gia', label: 'Yếu tố ảnh hưởng đến giá cửa nhôm Xingfa cũ' },
  { id: 'cua-nhom-kinh-vach-kinh', label: 'Thu mua vách kính văn phòng và cửa cũ khác' },
  { id: 'tan-noi-quan-3', label: 'Thu mua tận nơi tại Bàn Cờ, Xuân Hòa, Nhiêu Lộc' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'vi-sao-chon-viet-anh', label: 'Vì sao chọn Việt Anh khi thanh lý cửa ở Quận 3?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Việt Anh có thu mua cửa nhôm tại Bàn Cờ, Xuân Hòa, Nhiêu Lộc không?',
    a: 'Có. Đây là ba phường thuộc Quận 3 cũ và đều nằm trong khu vực phục vụ thường xuyên của Việt Anh, kể cả các hẻm nhỏ.',
  },
  {
    q: 'Vách ngăn văn phòng khung nhôm có được thu mua không?',
    a: 'Có. Vách văn phòng đồng bộ, kính còn tốt thường được tính theo mét vuông hoặc theo bộ, giá tốt hơn so với bán nhôm vụn.',
  },
  {
    q: 'Nhà trong hẻm nhỏ, xe tải không vào được thì sao?',
    a: 'Việt Anh dùng xe nhỏ trung chuyển ra đầu hẻm. Chi phí (nếu có) được báo rõ ngay khi chốt giá.',
  },
  {
    q: 'Tòa văn phòng chỉ cho tháo dỡ buổi tối, có làm được không?',
    a: 'Được. Chúng tôi thường xuyên tháo dỡ buổi tối hoặc cuối tuần theo đúng quy định của ban quản lý tòa nhà.',
  },
  {
    q: 'Doanh nghiệp thanh lý tài sản có được giấy tờ không?',
    a: 'Có. Việt Anh cung cấp biên nhận mua bán rõ ràng để doanh nghiệp làm thủ tục thanh lý tài sản.',
  },
  {
    q: 'Cửa đã tháo rời, chỉ còn khung nhôm có bán được không?',
    a: 'Được. Khung và thanh nhôm rời được cân theo khối lượng; bạn gửi ảnh và số lượng ước tính để được báo giá.',
  },
  {
    q: 'Bao lâu thì Việt Anh có mặt tại Quận 3?',
    a: 'Thường trong ngày hoặc sáng hôm sau. Gửi ảnh qua Zalo 0988.257.479 để được báo giá sơ bộ trước.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-cua-nhom-xingfa-tai-binh-duong', title: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-1', title: 'Thu Mua Cửa Nhôm Xingfa Quận 1' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-2', title: 'Thu Mua Cửa Nhôm Xingfa Quận 2' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-5', title: 'Thu Mua Cửa Nhôm Xingfa Quận 5' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-10', title: 'Thu Mua Cửa Nhôm Xingfa Quận 10' },
  { href: '/thu-mua-cua-cu-gia-cao', title: 'Thu Mua Cửa Cũ Giá Cao' },
  { href: '/thu-mua-cua-sat', title: 'Thu Mua Cửa Sắt Cũ' },
  { href: '/thu-mua-cua-cuon', title: 'Thu Mua Cửa Cuốn Cũ' },
  { href: '/thu-mua-cua-go', title: 'Thu Mua Cửa Gỗ Cũ' },
];

function Fig({ n, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${n}.jpg`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaNhomXingfaQuan3() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Quận 3 cũ là "thủ phủ" của văn phòng cho thuê, nhà phố cải tạo làm quán cà phê, spa, phòng khám và những con hẻm
        nhỏ san sát nhà ở. Mỗi lần đổi khách thuê hay sửa lại mặt tiền, hàng loạt bộ cửa nhôm kính còn tốt bị tháo xuống.
        Nếu bạn đang cần <strong>thu mua cửa nhôm Xingfa Quận 3</strong>, đừng vội bán cân ký – rất nhiều bộ cửa vẫn có thể
        bán theo giá trị sử dụng.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> mua lại cửa nhôm Xingfa, vách ngăn văn phòng, cửa kính mặt tiền và cửa sổ
        nhôm tại các phường Bàn Cờ, Xuân Hòa, Nhiêu Lộc. Chúng tôi có xe nhỏ để vào hẻm, thợ quen tháo dỡ trong tòa văn
        phòng ngoài giờ hành chính – một phần của dịch vụ <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> mà Việt Anh
        làm hơn 15 năm nay.
      </p>

      <div className={s.note}>
        <p>
          🏢 <strong>Sắp trả văn phòng, đổi khách thuê?</strong> Gửi ảnh vách kính và cửa qua Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> để Việt Anh hẹn tháo dỡ đúng ngày bàn giao.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="dich-vu-gom-nhung-loai-nao">1. Dịch vụ thu mua cửa nhôm Xingfa Quận 3 gồm những loại nào?</h2>
      <p>
        Ở Quận 3, cửa nhôm Xingfa xuất hiện nhiều nhất trong văn phòng và nhà phố mặt tiền. Việt Anh nhận mua:
      </p>
      <ul>
        <li><strong>Vách ngăn văn phòng</strong> khung nhôm Xingfa, kính trong hoặc kính mờ.</li>
        <li>Cửa phòng họp, phòng giám đốc mở quay 1 – 2 cánh.</li>
        <li>Cửa kính mặt tiền nhà phố, quán cà phê, spa, phòng khám.</li>
        <li>Cửa đi, cửa ban công, cửa sổ của nhà trong hẻm.</li>
        <li>Cửa lùa, cửa xếp trượt ngăn không gian quán.</li>
        <li>Thanh nhôm, phụ kiện thừa của các đội thi công nội thất văn phòng.</li>
      </ul>
      <p>
        Cửa nhôm Việt Pháp, PMA, PMI và nhôm kính thông thường cũng được thu mua – xem thêm{' '}
        <Link href="/thu-mua-cua-nhom">thu mua cửa nhôm Xingfa</Link>.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="nhieu-tinh-trang">2. Thu mua cửa nhôm Xingfa cũ tại Quận 3 với nhiều tình trạng</h2>
      <p>
        Mỗi bộ cửa nhôm Xingfa cũ có giá trị khác nhau. Cửa còn nguyên bộ, đủ kính và phụ kiện thường tái sử dụng tốt hơn
        cửa đã tháo rời hay hư hỏng nặng. Việt Anh tiếp nhận mọi tình trạng dưới đây:
      </p>
      <h3>Cửa nhôm Xingfa còn nguyên bộ</h3>
      <p>
        Khung nhôm không cong vênh, kính còn nguyên, phụ kiện hoạt động bình thường – đây là nhóm cửa được định giá theo
        giá trị sử dụng thực tế, thường cao nhất.
      </p>
      <h3>Cửa nhôm Xingfa tại nhà phố cần cải tạo</h3>
      <p>
        Khi sửa nhà, nhiều gia đình thay mới cửa đi, cửa sổ, cửa ban công. Bộ cửa cũ được tháo dỡ và thanh lý giúp thu hồi
        một phần chi phí cải tạo; Việt Anh khảo sát từng hạng mục để quyết định thu mua nguyên bộ hay theo vật liệu.
      </p>
      <h3>Cửa nhôm Xingfa tại văn phòng, cửa hàng</h3>
      <p>
        Văn phòng và mặt bằng kinh doanh khi đổi thiết kế thường phải tháo vách nhôm kính, cửa ra vào và cửa ngăn phòng.
        Bạn chỉ cần cho biết số lượng, kích thước và điều kiện thi công, chúng tôi sẽ đưa ra phương án phù hợp.
      </p>
      <h3>Cửa nhôm Xingfa bị hư hỏng</h3>
      <p>
        Cửa vỡ kính, hỏng khóa, thiếu bản lề, xệ cánh hay xuống cấp vẫn được khảo sát. Giá dựa trên phần khung nhôm, kính
        và phụ kiện còn tận dụng được.
      </p>
      <h3>Cửa nhôm Xingfa đã tháo rời</h3>
      <p>
        Cửa đã tháo khỏi công trình chỉ cần gửi hình ảnh và số lượng để được tư vấn. Với thanh nhôm rời, giá phụ thuộc vào
        chủng loại, khối lượng và chất lượng vật liệu.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="gia-thu-mua">3. Giá thu mua cửa nhôm Xingfa Quận 3 được tính như thế nào?</h2>
      <p>
        Không có bảng giá chung cho mọi bộ cửa. Ở Quận 3, Việt Anh thường gặp hai kiểu lô hàng và định giá khác nhau:
      </p>
      <h3>Lô vách ngăn, cửa văn phòng</h3>
      <p>
        Thường đồng bộ, ít trầy, kính còn tốt nên được tính <strong>theo mét vuông hoặc theo bộ</strong>. Giá phụ thuộc diện
        tích vách, độ dày kính, hệ nhôm và việc tháo rời có giữ nguyên được khung hay không.
      </p>
      <h3>Cửa nhà phố, nhà hẻm</h3>
      <p>
        Mỗi bộ một kích thước, tình trạng khác nhau nên được xem riêng từng bộ: cửa còn tốt tính theo bộ, cửa xuống cấp
        tính theo khối lượng nhôm thu hồi sau khi trừ kính và tạp chất.
      </p>
      <Fig n={13} w={900} h={1200} maxW={500} alt="Cửa nhôm Xingfa cũ đã tháo rời được định giá theo vật liệu thu hồi" />
      <h3>Yếu tố chi phí cần tính thêm</h3>
      <ul>
        <li>Hẻm nhỏ, xe tải không vào được phải trung chuyển bằng xe ba gác.</li>
        <li>Văn phòng tầng cao chỉ được dùng thang hàng ngoài giờ.</li>
        <li>Khối lượng ít, phải đi riêng một chuyến.</li>
      </ul>
      <p>
        Các chi phí này được Việt Anh nói rõ ngay lúc báo giá, không phát sinh sau khi đã chốt.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="yeu-to-anh-huong-gia">4. Những yếu tố ảnh hưởng đến giá thu mua cửa nhôm Xingfa cũ</h2>
      <h3>Hệ nhôm và nguồn gốc sản phẩm</h3>
      <p>
        Cửa nhôm Xingfa có nhiều hệ và quy cách. Xác định đúng hệ nhôm, thông số và tình trạng sản phẩm giúp đánh giá
        chính xác khả năng tái sử dụng.
      </p>
      <h3>Chất lượng kính đi kèm</h3>
      <p>Kính cường lực nguyên vẹn, không nứt vỡ hay trầy xước nặng sẽ giúp bộ cửa có giá trị cao hơn.</p>
      <h3>Phụ kiện cửa nhôm</h3>
      <p>Khóa, bản lề, tay nắm, gioăng cao su và ray trượt đều được kiểm tra khi định giá.</p>
      <h3>Kích thước và số lượng</h3>
      <p>Nhiều bộ cửa đồng bộ, kích thước tương đồng sẽ thuận lợi hơn khi phân loại, tháo dỡ và vận chuyển.</p>
      <h3>Điều kiện tháo dỡ tại công trình</h3>
      <p>
        Quận 3 có nhiều nhà phố mặt tiền hẹp, nhà trong hẻm và văn phòng ở tầng cao – những trường hợp này cần phương án
        vận chuyển riêng. Bạn nên báo trước địa chỉ, tầng lắp đặt và lối vận chuyển để được tư vấn chính xác hơn.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="cua-nhom-kinh-vach-kinh">5. Nhận thu mua vách kính văn phòng và các loại cửa cũ khác</h2>
      <p>
        Khi trả mặt bằng văn phòng hoặc cải tạo nhà phố, Việt Anh có thể thu mua luôn những hạng mục sau trong cùng một lần:
      </p>
      <ul>
        <li>Vách thạch cao khung nhôm, vách kính cường lực không khung.</li>
        <li>Cửa kính bản lề sàn, cửa kính thủy lực sảnh văn phòng.</li>
        <li>Cửa cuốn, cửa kéo mặt tiền – xem <Link href="/thu-mua-cua-cuon">thu mua cửa cuốn cũ</Link>.</li>
        <li>Cửa sắt, khung bảo vệ – xem <Link href="/thu-mua-cua-sat">thu mua cửa sắt cũ</Link>.</li>
        <li>Cửa gỗ phòng – xem <Link href="/thu-mua-cua-go">thu mua cửa gỗ cũ</Link>.</li>
      </ul>
      <p>
        Với văn phòng, chúng tôi gom tháo trong một buổi để bạn kịp bàn giao mặt bằng cho chủ nhà. Nếu cần tháo dỡ cả
        công trình, Việt Anh còn nhận <Link href="/thu-mua-xac-nha-xuong">thu mua xác nhà</Link>.
      </p>

      {/* ============ 6 ============ */}
      <h2 id="tan-noi-quan-3">6. Thu mua cửa nhôm Xingfa tận nơi tại Quận 3 cũ</h2>
      <p>
        Việt Anh nhận thu mua tại toàn bộ địa bàn Quận 3 trước đây, nay thuộc ba phường <strong>Bàn Cờ, Xuân Hòa và Nhiêu
        Lộc</strong>, TP.HCM.
      </p>
      <h3>Phường Bàn Cờ</h3>
      <p>
        Khu vực nhiều nhà phố, cửa hàng và công trình dân dụng. Chúng tôi thu mua cửa đi, cửa sổ, cửa mặt tiền và hệ nhôm
        kính khi thay mới hoặc tháo dỡ – thường xuyên phục vụ quanh các tuyến Cao Thắng, Nguyễn Đình Chiểu, Điện Biên Phủ.
      </p>
      <h3>Phường Xuân Hòa</h3>
      <p>
        Nhu cầu thanh lý cửa nhôm kính đến từ nhà ở, văn phòng, cửa hàng và mặt bằng thương mại. Việt Anh thu mua cửa
        Xingfa nguyên bộ, cửa tháo rời và vách nhôm kính tại các tuyến Võ Văn Tần, Trần Quốc Thảo, Lý Chính Thắng, Pasteur.
      </p>
      <Fig n={9} w={900} h={1200} maxW={480} alt="Thu mua cửa sổ nhôm Xingfa kính tại nhà phố Quận 3" />
      <h3>Phường Nhiêu Lộc</h3>
      <p>
        Nhiều nhà phố, cửa hàng và công trình kinh doanh cần sửa chữa, thay mới hệ cửa. Chúng tôi nhận thu mua cửa nhôm
        kính dọc đường Lê Văn Sỹ, Kỳ Đồng và các tuyến lân cận.
      </p>
      <p>
        Ngoài Quận 3, Việt Anh nhận <Link href="/thu-mua-cua-cu-gia-cao">thu mua cửa cũ giá cao</Link> khắp TP.HCM, trong đó
        có <Link href="/thu-mua-cua-nhom-xingfa-quan-1">thu mua cửa nhôm Xingfa Quận 1</Link> và{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-2">thu mua cửa nhôm Xingfa Quận 2</Link>.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="quy-trinh">7. Quy trình thu mua cửa nhôm Xingfa tại Quận 3</h2>
      {[
        ['Liên hệ, gửi ảnh', 'Gọi hoặc Zalo 0988.257.479, gửi ảnh vách/cửa và cho biết nhà mặt tiền, trong hẻm hay tòa văn phòng.'],
        ['Hẹn khảo sát', 'Lô văn phòng hoặc nhiều hạng mục, Việt Anh đến tận nơi đo đạc; lô nhỏ có thể chốt giá qua ảnh.'],
        ['Chốt giá, chốt giờ', 'Thống nhất giá, ngày tháo và khung giờ (buổi tối, cuối tuần) để không ảnh hưởng tòa nhà và hàng xóm.'],
        ['Tháo dỡ, trung chuyển', 'Thợ tháo từng tấm vách, bọc kính, dùng xe nhỏ ra đầu hẻm rồi chuyển lên xe tải.'],
        ['Thanh toán, bàn giao', 'Thanh toán ngay; dọn sạch vụn, ốc vít để bạn bàn giao mặt bằng cho chủ nhà.'],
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
      <h2 id="vi-sao-chon-viet-anh">8. Vì sao nên chọn Việt Anh khi thanh lý cửa nhôm ở Quận 3?</h2>
      <ul>
        <li><strong>Có xe nhỏ vào hẻm:</strong> không lo hẻm sâu, hẻm cụt xe tải không vào được.</li>
        <li><strong>Làm ngoài giờ:</strong> sẵn sàng tháo dỡ buổi tối, cuối tuần theo yêu cầu tòa nhà văn phòng.</li>
        <li><strong>Đúng hẹn bàn giao:</strong> tính toán tiến độ để bạn trả mặt bằng đúng hợp đồng thuê.</li>
        <li><strong>Định giá sát thực tế:</strong> vách văn phòng đồng bộ được tính theo bộ, không ép về giá nhôm vụn.</li>
        <li><strong>Biên nhận mua bán rõ ràng</strong> cho doanh nghiệp khi cần làm thủ tục thanh lý tài sản.</li>
      </ul>
      <Fig n={16} w={900} h={1200} maxW={480} alt="Việt Anh thu mua cửa nhôm Xingfa 4 cánh xếp trượt tại Quận 3" />

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa nhôm Xingfa Quận 3</h2>
      <p>Để Việt Anh báo giá chính xác ngay lần đầu, bạn gửi giúp:</p>
      <ul>
        <li>Ảnh tổng thể vách, cửa và một ảnh cận khung nhôm.</li>
        <li>Diện tích vách ước tính hoặc số bộ cửa.</li>
        <li>Địa chỉ (mặt tiền hay hẻm, rộng bao nhiêu), tầng lắp đặt.</li>
        <li>Hạn bàn giao mặt bằng nếu là văn phòng thuê.</li>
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
