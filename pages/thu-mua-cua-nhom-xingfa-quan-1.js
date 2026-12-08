import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-nhom-xingfa-quan-1'),
  title: 'Thu Mua Cửa Nhôm Xingfa Quận 1 Giá Cao, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Cửa Nhôm Xingfa Quận 1 Giá Cao, Tận Nơi – Tháo Dỡ Nhanh Chóng',
  description:
    'Thu mua cửa nhôm Xingfa Quận 1 giá cao: cửa cũ, cửa hư hỏng, cửa nhôm kính, vách nhôm. Khảo sát, tháo dỡ tận nơi, trả tiền ngay. Gọi 0988.257.479.',
  keywords:
    'thu mua cửa nhôm Xingfa quận 1, thu mua cửa nhôm xingfa cũ quận 1, thanh lý cửa nhôm xingfa quận 1, thu mua cửa nhôm kính quận 1, thu mua cửa nhôm cũ quận 1',
  coverAlt: 'Thu mua cửa nhôm Xingfa Quận 1 – các bộ cửa nhôm Xingfa cũ đã tháo dỡ',
  coverWidth: 1200,
  coverHeight: 900,
  serviceType: 'Thu mua cửa nhôm Xingfa cũ',
  areaServed: 'Quận 1, TP.HCM',
};

const toc = [
  { id: 'dich-vu-gom-nhung-gi', label: 'Dịch vụ thu mua cửa nhôm Xingfa Quận 1 gồm những gì?' },
  { id: 'nhieu-tinh-trang', label: 'Thu mua cửa nhôm Xingfa cũ với nhiều tình trạng khác nhau' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa nhôm Xingfa Quận 1 được tính như thế nào?' },
  { id: 'yeu-to-anh-huong-gia', label: 'Yếu tố ảnh hưởng đến giá cửa nhôm Xingfa cũ' },
  { id: 'cua-nhom-kinh-vach-kinh', label: 'Thu mua cửa nhôm kính, vách nhôm kính và cửa cũ khác' },
  { id: 'tan-noi-quan-1', label: 'Thu mua cửa nhôm Xingfa tận nơi tại Quận 1' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'vi-sao-chon-viet-anh', label: 'Vì sao nên chọn Đồ Cũ Việt Anh?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Cửa nhôm Xingfa cũ đã sử dụng nhiều năm có bán được không?',
    a: 'Có. Cửa nhôm Xingfa đã qua sử dụng vẫn được thu mua. Giá trị phụ thuộc vào tình trạng khung nhôm, kính, phụ kiện và khả năng tái sử dụng của từng bộ cửa.',
  },
  {
    q: 'Cửa nhôm Xingfa bị vỡ kính có thu mua không?',
    a: 'Có. Nếu kính vỡ nhưng khung nhôm còn dùng được, Việt Anh sẽ định giá theo phần khung và vật liệu còn lại để đưa ra mức giá phù hợp.',
  },
  {
    q: 'Có nhận thu mua cửa nhôm Xingfa số lượng ít không?',
    a: 'Có. Bạn chỉ cần gửi ảnh và số lượng qua Zalo 0988.257.479, Việt Anh sẽ tư vấn phương án thu mua phù hợp với loại cửa và điều kiện vận chuyển thực tế.',
  },
  {
    q: 'Cửa nhôm Xingfa còn nguyên bộ có giá cao hơn nhôm tháo rời không?',
    a: 'Thông thường có. Cửa còn nguyên bộ, tái sử dụng được sẽ định giá theo giá trị sản phẩm; cửa đã tháo rời hoặc hư hỏng nặng thường định giá theo giá trị vật liệu thu hồi.',
  },
  {
    q: 'Có hỗ trợ tháo dỡ cửa nhôm Xingfa tận nơi tại Quận 1 không?',
    a: 'Có. Đội ngũ Việt Anh hỗ trợ tháo dỡ và vận chuyển tận nơi tại Quận 1; phương án và chi phí (nếu có) được thống nhất rõ ràng trước khi thực hiện.',
  },
  {
    q: 'Tôi ở Quận 1, có thể gửi hình ảnh để báo giá trước không?',
    a: 'Được. Bạn gửi hình ảnh cửa, số lượng và địa chỉ công trình qua Zalo, Việt Anh sẽ báo giá sơ bộ và hẹn khảo sát nếu cần.',
  },
  {
    q: 'Thu mua cửa nhôm Xingfa mất bao lâu?',
    a: 'Tùy số lượng cửa, vị trí công trình và điều kiện tháo dỡ. Với công trình nhỏ, Việt Anh có thể có mặt khảo sát trong ngày và thu mua ngay sau khi thống nhất giá.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-cua-nhom-xingfa-tai-binh-duong', title: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-2', title: 'Thu Mua Cửa Nhôm Xingfa Quận 2' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-3', title: 'Thu Mua Cửa Nhôm Xingfa Quận 3' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-5', title: 'Thu Mua Cửa Nhôm Xingfa Quận 5' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-10', title: 'Thu Mua Cửa Nhôm Xingfa Quận 10' },
  { href: '/thu-mua-cua-cu-gia-cao', title: 'Thu Mua Cửa Cũ Giá Cao' },
  { href: '/thu-mua-cua-sat', title: 'Thu Mua Cửa Sắt Cũ' },
  { href: '/thu-mua-cua-cuon', title: 'Thu Mua Cửa Cuốn Cũ' },
  { href: '/thu-mua-cua-go', title: 'Thu Mua Cửa Gỗ Cũ' },
  { href: '/thu-mua-cong-nhom', title: 'Thu Mua Cổng Nhôm Đúc' },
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

export default function ThuMuaCuaNhomXingfaQuan1() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Bạn đang cần <strong>thu mua cửa nhôm Xingfa Quận 1</strong> khi sửa chữa nhà ở, cải tạo mặt bằng kinh doanh,
        thay mới hệ thống cửa hay thanh lý công trình? Những bộ cửa nhôm Xingfa đã qua sử dụng vẫn còn giá trị nếu khung
        nhôm, kính và phụ kiện còn tận dụng được. Thay vì bỏ đi hoặc bán rẻ theo giá nhôm phế liệu, bạn nên liên hệ đơn vị
        thu mua chuyên nghiệp để được khảo sát và định giá đúng với tình trạng thực tế.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> nhận thu mua cửa nhôm Xingfa cũ, cửa nhôm kính, cửa lùa, cửa mở quay, vách
        nhôm kính và nhiều loại cửa công trình khác tại Quận 1, TP.HCM. Với hơn 15 năm trong nghề{' '}
        <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link>, chúng tôi làm việc nhanh gọn, báo giá rõ ràng, hỗ trợ tháo dỡ và
        vận chuyển tận nơi – giúp bạn tiết kiệm thời gian khi cần thanh lý.
      </p>

      <div className={s.note}>
        <p>
          📞 <strong>Báo giá nhanh:</strong> gọi hoặc gửi ảnh cửa qua Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh phản hồi trong vài phút.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="dich-vu-gom-nhung-gi">1. Dịch vụ thu mua cửa nhôm Xingfa Quận 1 gồm những gì?</h2>
      <p>
        Cửa nhôm Xingfa được dùng phổ biến trong nhà phố, căn hộ, văn phòng, cửa hàng, khách sạn và công trình thương mại
        nhờ kết cấu chắc chắn, kiểu dáng hiện đại và dễ kết hợp với nhiều loại kính. Khi công trình đổi thiết kế hoặc
        không còn nhu cầu sử dụng, những bộ cửa này hoàn toàn có thể được thu mua để tái sử dụng hoặc phân loại tái chế.
      </p>
      <p>Việt Anh nhận khảo sát và thu mua nhiều loại cửa nhôm Xingfa đã qua sử dụng:</p>
      <ul>
        <li>Cửa nhôm Xingfa 1 cánh, <strong>2 cánh, 4 cánh</strong>.</li>
        <li>Cửa đi nhôm Xingfa mở quay.</li>
        <li>Cửa nhôm Xingfa mở lùa, cửa trượt.</li>
        <li>Cửa sổ nhôm Xingfa mở hất, mở quay.</li>
        <li>Cửa nhôm Xingfa xếp trượt.</li>
        <li>Vách ngăn nhôm kính văn phòng, vách kính khung nhôm tại cửa hàng, showroom.</li>
        <li>Khung nhôm Xingfa đã tháo rời, thanh nhôm Xingfa còn dư sau thi công.</li>
        <li>Phụ kiện cửa nhôm: khóa, bản lề, tay nắm, ray trượt.</li>
      </ul>
      <p>
        Ngoài nhôm Xingfa, chúng tôi còn thu mua cửa nhôm Việt Pháp, PMA, PMI, cửa nhôm kính thông thường và các loại cửa
        cũ khác. Xem thêm dịch vụ <Link href="/thu-mua-cua-nhom">thu mua cửa nhôm Xingfa</Link> trên toàn TP.HCM.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="nhieu-tinh-trang">2. Thu mua cửa nhôm Xingfa cũ tại Quận 1 với nhiều tình trạng khác nhau</h2>
      <p>
        Không phải bộ cửa nhôm cũ nào cũng có giá trị như nhau. Cửa còn nguyên khung, kính và phụ kiện được định giá theo
        khả năng tái sử dụng; cửa hư hỏng hoặc đã tháo rời thường được tính theo giá trị vật liệu thu hồi. Việt Anh tiếp
        nhận cả 4 trường hợp sau:
      </p>
      <h3>Cửa nhôm Xingfa còn nguyên bộ</h3>
      <p>
        Nhóm cửa giữ giá tốt nhất nếu còn đủ khung bao, cánh, kính và phụ kiện. Bộ cửa ít trầy xước, không cong vênh, đóng
        mở bình thường sẽ có lợi thế khi định giá.
      </p>
      <h3>Cửa nhôm Xingfa đã sử dụng lâu năm</h3>
      <p>
        Cửa dùng nhiều năm vẫn được thu mua. Nhân viên sẽ kiểm tra khung nhôm, lớp sơn, kính, gioăng cao su và phụ kiện
        trước khi báo giá.
      </p>
      <h3>Cửa nhôm Xingfa bị vỡ kính hoặc thiếu phụ kiện</h3>
      <p>
        Cửa vỡ kính, mất khóa, hư bản lề hay thiếu phụ kiện vẫn được khảo sát. Giá được tính trên phần vật liệu còn giá trị
        và chi phí tháo dỡ.
      </p>
      <h3>Cửa nhôm Xingfa đã tháo rời</h3>
      <p>
        Với cửa đã tháo khỏi công trình, bạn chỉ cần gửi hình ảnh để được tư vấn sơ bộ. Nếu chỉ còn thanh nhôm rời, chúng
        tôi xem xét khối lượng, chủng loại và chất lượng vật liệu để định giá.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="gia-thu-mua">3. Giá thu mua cửa nhôm Xingfa Quận 1 được tính như thế nào?</h2>
      <p>
        Không có một mức giá cố định cho mọi bộ cửa Xingfa. <strong>Giá thu mua cửa nhôm Xingfa cũ</strong> phụ thuộc vào
        tình trạng cửa, kích thước, hệ nhôm, kính, phụ kiện và điều kiện tháo dỡ tại công trình. Thông thường có hai hình
        thức định giá:
      </p>
      <h3>Thu mua nguyên bộ</h3>
      <p>Áp dụng cho cửa còn khả năng tái sử dụng, dựa trên:</p>
      <ul>
        <li>Diện tích và kích thước thực tế.</li>
        <li>Loại hệ nhôm Xingfa (hệ 55, hệ 93…).</li>
        <li>Độ nguyên vẹn của khung và cánh.</li>
        <li>Tình trạng kính đi kèm (kính thường, kính cường lực).</li>
        <li>Khả năng hoạt động của khóa, bản lề, ray trượt.</li>
        <li>Mức độ thuận tiện khi tháo dỡ.</li>
      </ul>
      <h3>Thu mua theo vật liệu</h3>
      <p>Áp dụng cho cửa hư hỏng nặng, bị cắt rời hoặc không thể lắp lại, dựa trên:</p>
      <ul>
        <li>Khối lượng nhôm thu hồi và chủng loại nhôm định hình.</li>
        <li>Mức độ lẫn tạp chất.</li>
        <li>Phần kính và phụ kiện còn lại.</li>
        <li>Chi phí thu gom, vận chuyển.</li>
      </ul>
      <Fig n={17} w={1200} h={900} alt="Cửa lùa nhôm Xingfa kính cường lực cũ được định giá theo nguyên bộ" />
      <div className={s.note}>
        <p>
          <strong>Mẹo để được giá chính xác:</strong> gửi ảnh toàn bộ cửa, kích thước ước tính và số lượng cần thanh lý.
          Việt Anh sẽ báo giá sơ bộ ngay và hẹn khảo sát nếu cần.
        </p>
      </div>

      {/* ============ 4 ============ */}
      <h2 id="yeu-to-anh-huong-gia">4. Những yếu tố ảnh hưởng đến giá thu mua cửa nhôm Xingfa cũ</h2>
      <h3>Thương hiệu và hệ nhôm</h3>
      <p>
        Cửa dùng nhôm Xingfa có nguồn gốc, hệ nhôm và thông số rõ ràng sẽ dễ đánh giá khả năng tái sử dụng hơn. Bạn có thể
        chụp tem nhôm hoặc gửi thông tin sản phẩm nếu còn lưu giữ.
      </p>
      <h3>Kích thước và số lượng cửa</h3>
      <p>
        Cửa kích thước lớn, nhiều cánh hoặc số lượng đồng bộ thường có giá trị thu hồi tốt hơn. Thanh lý nhiều bộ cùng lúc
        cũng giúp tối ưu chi phí khảo sát và vận chuyển.
      </p>
      <h3>Tình trạng kính và phụ kiện</h3>
      <p>Kính nguyên vẹn, phụ kiện đầy đủ, khóa và bản lề hoạt động tốt giúp bộ cửa được giá cao hơn.</p>
      <h3>Điều kiện tháo dỡ tại công trình</h3>
      <p>
        Vị trí lắp đặt, độ cao, lối vận chuyển và mức độ khó khi tháo dỡ đều ảnh hưởng đến phương án thu mua. Ở khu trung
        tâm Quận 1 – nhà trong hẻm nhỏ, nhà phố nhiều tầng, mặt bằng kinh doanh cần bàn giao gấp – Việt Anh sẽ bố trí nhân
        lực và xe phù hợp, hạn chế ảnh hưởng đến khu vực xung quanh.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="cua-nhom-kinh-vach-kinh">5. Nhận thu mua cửa nhôm kính, vách nhôm kính và nhiều loại cửa cũ khác</h2>
      <p>Ngoài cửa nhôm Xingfa, Việt Anh còn thu mua các loại cửa và vật liệu liên quan:</p>
      <ul>
        <li>Cửa nhôm kính Việt Pháp, cửa nhôm hệ 700, hệ 1000.</li>
        <li>Cửa nhôm kính mở quay, mở lùa; cửa sổ nhôm kính các loại.</li>
        <li>Cửa kính cường lực, vách ngăn nhôm kính văn phòng.</li>
        <li>
          <Link href="/thu-mua-cua-sat">Cửa sắt</Link>, cửa kéo,{' '}
          <Link href="/thu-mua-cua-cuon">cửa cuốn cũ</Link>, <Link href="/thu-mua-cua-go">cửa gỗ cũ</Link>.
        </li>
        <li>Khung nhôm, thanh nhôm định hình, kính cường lực và phụ kiện cửa.</li>
      </ul>
      <p>
        Dịch vụ phù hợp với hộ gia đình, chủ cửa hàng, văn phòng, khách sạn, nhà hàng và các đơn vị đang cải tạo hoặc
        thanh lý công trình. Nếu có nhiều hạng mục cùng lúc, bạn có thể gửi danh sách và hình ảnh để được khảo sát tổng
        thể – kể cả <Link href="/thu-mua-xac-nha-xuong">xác nhà, kho xưởng</Link> – không cần liên hệ nhiều đơn vị.
      </p>

      {/* ============ 6 ============ */}
      <h2 id="tan-noi-quan-1">6. Thu mua cửa nhôm Xingfa tận nơi tại Quận 1</h2>
      <p>Việt Anh tiếp nhận thu mua tại toàn bộ địa bàn Quận 1 trước đây, bao gồm các khu vực:</p>
      <ul>
        <li>Phường Bến Thành.</li>
        <li>Phường Tân Định.</li>
        <li>Phường Sài Gòn.</li>
        <li>Phường Cầu Ông Lãnh.</li>
      </ul>
      <Fig n={18} w={900} h={1200} maxW={520} alt="Thu mua cửa đi nhôm Xingfa kính tại nhà phố Quận 1" />
      <p>
        Chúng tôi phục vụ nhà phố, căn hộ, cửa hàng, văn phòng, khách sạn, nhà hàng và mặt bằng thương mại. Với công trình
        cần tháo nhiều bộ cửa, bạn nên cung cấp trước số lượng và hình ảnh để Việt Anh chuẩn bị nhân lực, phương tiện phù
        hợp. Ngoài Quận 1, chúng tôi nhận <Link href="/thu-mua-cua-cu-gia-cao">thu mua cửa cũ giá cao</Link> trên toàn
        TP.HCM và các tỉnh lân cận, trong đó có
        dịch vụ <Link href="/thu-mua-cua-nhom-xingfa-quan-2">thu mua cửa nhôm Xingfa Quận 2</Link> (Thảo Điền, An Phú, Thủ Thiêm).
      </p>

      {/* ============ 7 ============ */}
      <h2 id="quy-trinh">7. Quy trình thu mua cửa nhôm Xingfa tại Quận 1</h2>
      {[
        ['Tiếp nhận thông tin', 'Bạn gọi hoặc nhắn Zalo 0988.257.479, gửi hình ảnh cửa nhôm Xingfa, số lượng và địa chỉ công trình.'],
        ['Khảo sát và định giá', 'Dựa trên thông tin ban đầu, Việt Anh báo giá sơ bộ; khi cần sẽ khảo sát trực tiếp để kiểm tra cửa, kính và phụ kiện.'],
        ['Thống nhất giá và phương án tháo dỡ', 'Hai bên thống nhất giá, thời gian, nhân công tháo dỡ và phương án vận chuyển trước khi tiến hành.'],
        ['Tháo dỡ và thanh toán', 'Đội ngũ tiến hành tháo dỡ, thu gom, vận chuyển; bạn nhận tiền mặt hoặc chuyển khoản ngay tại chỗ.'],
        ['Kiểm tra và bàn giao mặt bằng', 'Sau khi thu gom, hai bên kiểm tra khu vực tháo dỡ và bàn giao mặt bằng gọn gàng.'],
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
      <h2 id="vi-sao-chon-viet-anh">8. Vì sao nên chọn dịch vụ thu mua cửa nhôm Xingfa của Việt Anh?</h2>
      <p>
        Khi thanh lý cửa nhôm kính cũ, bạn không chỉ cần giá tốt mà còn cần một đơn vị làm việc rõ ràng, nhanh và an toàn
        khi tháo dỡ. Việt Anh cam kết:
      </p>
      <ul>
        <li><strong>Định giá theo thực tế:</strong> xem xét từng bộ cửa dựa trên chất lượng và khả năng tái sử dụng.</li>
        <li><strong>Nhận mọi số lượng:</strong> từ vài bộ cửa gia đình đến hệ thống cửa văn phòng, công trình.</li>
        <li><strong>Hỗ trợ tháo dỡ:</strong> phương án phù hợp từng công trình, an toàn, gọn gàng.</li>
        <li><strong>Vận chuyển tận nơi:</strong> thống nhất phương án trước khi thực hiện.</li>
        <li><strong>Thanh toán minh bạch:</strong> chốt giá và hình thức thanh toán trước khi thu gom.</li>
        <li><strong>Tiết kiệm thời gian:</strong> báo giá sơ bộ qua ảnh Zalo trước khi khảo sát.</li>
      </ul>

      <Fig n={21} w={893} h={1190} maxW={480} alt="Việt Anh thu mua cửa nhôm Xingfa cũ số lượng lớn tại Quận 1" />

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa nhôm Xingfa Quận 1</h2>
      <p>
        Nếu bạn có cửa nhôm Xingfa cũ cần thanh lý do sửa nhà, thay cửa mới, cải tạo văn phòng hay bàn giao mặt bằng, hãy
        liên hệ Việt Anh. Để được báo giá nhanh, bạn nên chuẩn bị:
      </p>
      <ul>
        <li>Hình ảnh tổng thể cửa nhôm cần thanh lý.</li>
        <li>Số lượng bộ cửa hoặc số cánh, kích thước ước tính (nếu có).</li>
        <li>Địa chỉ công trình tại Quận 1.</li>
        <li>Tình trạng cửa: còn nguyên bộ hay đã tháo rời.</li>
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
