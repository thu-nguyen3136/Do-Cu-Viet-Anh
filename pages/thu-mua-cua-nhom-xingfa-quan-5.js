import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-nhom-xingfa-quan-5'),
  title: 'Thu Mua Cửa Nhôm Xingfa Quận 5 Giá Cao, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Cửa Nhôm Xingfa Quận 5 Giá Cao – Tháo Dỡ Ngoài Giờ Bán Hàng',
  description:
    'Thu mua cửa nhôm Xingfa Quận 5: cửa kính mặt tiền, cửa hàng, kho tại Chợ Lớn, An Đông, Chợ Quán. Tháo dỡ ngoài giờ bán hàng, trả tiền ngay.',
  keywords:
    'thu mua cửa nhôm Xingfa quận 5, thu mua cửa nhôm xingfa cũ quận 5, thanh lý cửa nhôm xingfa quận 5, thu mua cửa nhôm kính quận 5, thu mua vách nhôm kính quận 5, thu mua cửa nhôm Xingfa Chợ Lớn, thu mua cửa nhôm Xingfa An Đông, thu mua cửa nhôm Xingfa Chợ Quán',
  coverAlt: 'Thu mua cửa nhôm Xingfa Quận 5 – cửa sổ nhôm Xingfa mở quay đã qua sử dụng',
  coverWidth: 1389,
  coverHeight: 1177,
  serviceType: 'Thu mua cửa nhôm Xingfa cũ',
  areaServed: 'Quận 5 cũ (Chợ Quán, An Đông, Chợ Lớn), TP.HCM',
};

const toc = [
  { id: 'dich-vu-gom-nhung-loai-nao', label: 'Dịch vụ thu mua cửa nhôm Xingfa Quận 5 gồm những loại nào?' },
  { id: 'nhieu-tinh-trang', label: 'Thu mua cửa nhôm Xingfa cũ với nhiều tình trạng' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa nhôm Xingfa Quận 5 được tính như thế nào?' },
  { id: 'yeu-to-anh-huong-gia', label: 'Yếu tố ảnh hưởng đến giá cửa nhôm Xingfa cũ' },
  { id: 'cua-nhom-kinh-vach-kinh', label: 'Thu mua trọn gói khi sang nhượng cửa hàng' },
  { id: 'tan-noi-quan-5', label: 'Thu mua tận nơi tại Chợ Quán, An Đông, Chợ Lớn' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'vi-sao-chon-viet-anh', label: 'Vì sao chủ cửa hàng Quận 5 chọn Việt Anh?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Việt Anh có thu mua cửa nhôm ở khu Chợ Lớn, An Đông, Chợ Quán không?',
    a: 'Có. Cả ba phường thuộc Quận 5 cũ đều nằm trong khu vực phục vụ thường xuyên, từ phố Hải Thượng Lãn Ông đến An Dương Vương, Trần Hưng Đạo.',
  },
  {
    q: 'Tháo cửa kính mặt tiền có ảnh hưởng việc buôn bán không?',
    a: 'Việt Anh tháo vào sáng sớm hoặc sau giờ đóng cửa, thường xong trong một buổi nên gần như không ảnh hưởng kinh doanh.',
  },
  {
    q: 'Sang nhượng mặt bằng, có mua luôn cửa cuốn và kệ không?',
    a: 'Có. Chúng tôi mua trọn gói cửa nhôm, cửa cuốn, cửa sắt, mái tôn và nhiều hạng mục khác trong cùng một lần.',
  },
  {
    q: 'Cửa nhôm cũ, trầy sơn, xệ cánh có được giá không?',
    a: 'Vẫn được tính theo bộ, chỉ trừ chi phí sửa chữa. Chỉ khi khung hỏng nặng mới chuyển sang tính theo ký.',
  },
  {
    q: 'Chỉ có 1 – 2 bộ cửa, Việt Anh có nhận không?',
    a: 'Có. Bạn gửi ảnh qua Zalo, chúng tôi sẽ gom lịch theo tuyến để đến nhanh nhất có thể.',
  },
  {
    q: 'Đường phố đông, xe tải có đỗ được không?',
    a: 'Việt Anh chọn giờ thấp điểm và xe phù hợp, đỗ đúng quy định, bốc xếp nhanh để không gây cản trở giao thông.',
  },
  {
    q: 'Thanh toán bằng hình thức nào?',
    a: 'Tiền mặt hoặc chuyển khoản ngay khi hàng lên xe, theo lựa chọn của bạn.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-cua-nhom-xingfa-tai-binh-duong', title: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-1', title: 'Thu Mua Cửa Nhôm Xingfa Quận 1' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-2', title: 'Thu Mua Cửa Nhôm Xingfa Quận 2' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-3', title: 'Thu Mua Cửa Nhôm Xingfa Quận 3' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-10', title: 'Thu Mua Cửa Nhôm Xingfa Quận 10' },
  { href: '/thu-mua-cua-cu-gia-cao', title: 'Thu Mua Cửa Cũ Giá Cao' },
  { href: '/thu-mua-cua-sat', title: 'Thu Mua Cửa Sắt Cũ' },
  { href: '/thu-mua-cua-cuon', title: 'Thu Mua Cửa Cuốn Cũ' },
];

function Fig({ n, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${n}.jpg`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaNhomXingfaQuan5() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Quận 5 cũ gắn liền với khu Chợ Lớn sầm uất: dãy phố buôn bán, nhà thuốc Đông y, cửa hàng vải, kho hàng và nhà ở
        kết hợp kinh doanh. Mặt bằng ở đây đổi chủ, sang nhượng liên tục, kéo theo nhu cầu tháo bỏ cửa kính mặt tiền và cửa
        nhôm cũ. Nếu bạn cần <strong>thu mua cửa nhôm Xingfa Quận 5</strong>, Việt Anh có thể giúp bạn biến số cửa đó thành
        tiền thay vì tốn thêm chi phí dọn dẹp.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> mua lại cửa nhôm Xingfa, cửa kính mặt tiền, cửa lùa, vách ngăn kho và cửa
        sổ nhôm tại ba phường Chợ Quán, An Đông, Chợ Lớn. Chúng tôi sắp xếp tháo dỡ sáng sớm hoặc sau giờ đóng cửa để không
        làm gián đoạn việc buôn bán của bạn và các hộ bên cạnh. Xem thêm dịch vụ{' '}
        <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> của Việt Anh.
      </p>

      <div className={s.note}>
        <p>
          🏪 <strong>Sang nhượng cửa hàng, đổi mặt tiền?</strong> Gửi ảnh cửa qua Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh hẹn giờ tháo dỡ ngoài giờ bán hàng.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="dich-vu-gom-nhung-loai-nao">1. Dịch vụ thu mua cửa nhôm Xingfa Quận 5 gồm những loại nào?</h2>
      <p>Với đặc thù nhà phố kinh doanh, Việt Anh thường thu mua các nhóm cửa sau tại Quận 5:</p>
      <ul>
        <li><strong>Cửa kính mặt tiền</strong> nhiều cánh của cửa hàng, nhà thuốc, tiệm vàng, showroom.</li>
        <li>Cửa đi nhôm Xingfa 2 – 4 cánh của nhà ở kết hợp buôn bán.</li>
        <li>Vách ngăn nhôm kính chia khu bán hàng – kho – văn phòng.</li>
        <li>Cửa lùa, cửa sổ nhôm của các tầng trên.</li>
        <li>Cửa nhôm kho hàng, cửa thông gió, ô cửa fix lấy sáng.</li>
        <li>Tủ kệ, quầy kính khung nhôm (xem xét theo hiện trạng).</li>
      </ul>
      <p>
        Cửa nhôm Việt Pháp, PMA, PMI và nhôm kính thông thường cũng được nhận. Thông tin chung xem tại{' '}
        <Link href="/thu-mua-cua-nhom">thu mua cửa nhôm Xingfa</Link>.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="nhieu-tinh-trang">2. Thu mua cửa nhôm Xingfa cũ tại Quận 5 với nhiều tình trạng</h2>
      <p>
        Mỗi bộ cửa nhôm Xingfa có tình trạng và giá trị khác nhau: có bộ còn nguyên vẹn, tháo ra là tái sử dụng được; có bộ
        đã xuống cấp, vỡ kính hay thiếu phụ kiện nhưng vẫn còn giá trị vật liệu. Việt Anh tiếp nhận các trường hợp sau:
      </p>
      <h3>Cửa nhôm Xingfa còn nguyên bộ</h3>
      <p>
        Cửa đủ khung bao, cánh, kính và phụ kiện là nhóm tái sử dụng tốt nhất. Chúng tôi kiểm tra độ nguyên vẹn của khung,
        tình trạng kính, độ chắc của bản lề, khóa và khả năng đóng mở.
      </p>
      <h3>Cửa nhôm Xingfa tại nhà phố</h3>
      <p>
        Nhiều nhà phố ở Quận 5 thay mới cửa mặt tiền, cửa ban công, cửa sổ hay cửa ngăn phòng khi sửa chữa. Bộ cửa cũ được
        khảo sát để thu mua nguyên bộ hoặc phân loại theo vật liệu tùy hiện trạng.
      </p>
      <h3>Cửa nhôm kính tại cửa hàng, mặt bằng kinh doanh</h3>
      <p>
        Khi sang nhượng hoặc cải tạo cửa hàng, chủ kinh doanh thường phải tháo cửa ra vào, cửa kính mặt tiền và vách nhôm
        kính. Việt Anh xem xét số lượng, kích thước và phương án tháo dỡ để đưa ra giá phù hợp.
      </p>
      <h3>Cửa nhôm Xingfa tại văn phòng</h3>
      <p>
        Văn phòng thường có nhiều cửa nhôm kính và vách ngăn. Khi chuyển địa điểm hay đổi thiết kế, bạn có thể thanh lý cửa
        phòng, vách nhôm kính, cửa sổ và phụ kiện đi kèm.
      </p>
      <h3>Cửa nhôm Xingfa bị hư hỏng hoặc đã tháo rời</h3>
      <p>
        Cửa vỡ kính, thiếu khóa, hỏng bản lề, xệ cánh hay cong vênh vẫn được khảo sát, giá dựa trên phần khung nhôm và vật
        liệu còn tận dụng. Cửa đã tháo khỏi công trình chỉ cần gửi ảnh và số lượng; thanh nhôm rời được định giá theo chủng
        loại, khối lượng và chất lượng.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="gia-thu-mua">3. Giá thu mua cửa nhôm Xingfa Quận 5 được tính như thế nào?</h2>
      <p>
        Giá được Việt Anh xác định sau khi xem hiện trạng thực tế. Với cửa hàng, nhà phố Quận 5, chúng tôi chia làm ba
        mức:
      </p>
      <h3>Mức 1 – Cửa còn đẹp, dùng lại ngay</h3>
      <p>
        Khung thẳng, kính nguyên, phụ kiện đủ, đóng mở êm. Nhóm này được trả theo bộ, giá cao nhất – đặc biệt với cửa mặt
        tiền khổ lớn, kính cường lực.
      </p>
      <h3>Mức 2 – Cửa cũ, cần sửa nhẹ</h3>
      <p>
        Trầy sơn, xệ cánh, thiếu tay nắm hoặc ron cao su. Vẫn tính theo bộ nhưng trừ chi phí sửa chữa, thay phụ kiện.
      </p>
      <h3>Mức 3 – Cửa hỏng, tính theo vật liệu</h3>
      <p>
        Khung móp, cong, đã cắt hoặc kính vỡ nhiều. Việt Anh cân theo khối lượng nhôm sau khi tách kính, ron và sắt.
      </p>
      <Fig n={11} w={768} h={1024} maxW={460} alt="Cửa lùa nhôm Xingfa cũ được phân loại trước khi định giá thu mua" />
      <p>
        Ngoài tình trạng cửa, giá còn tùy số lượng, tầng lắp đặt và việc xe có đỗ được trước cửa hay phải chờ giờ cho phép
        trên các tuyến phố đông.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="yeu-to-anh-huong-gia">4. Những yếu tố ảnh hưởng đến giá thu mua cửa nhôm Xingfa cũ</h2>
      <h3>Thương hiệu và hệ nhôm</h3>
      <p>
        Cửa nhôm Xingfa có nhiều hệ và quy cách. Xác định đúng hệ nhôm, thông số và nguồn gốc giúp đánh giá chính xác khả
        năng tái sử dụng.
      </p>
      <h3>Tình trạng khung nhôm</h3>
      <p>Khung còn thẳng, không móp méo, lớp sơn tương đối tốt và không bị ăn mòn nặng sẽ có lợi thế khi định giá.</p>
      <h3>Chất lượng kính và phụ kiện</h3>
      <p>
        Kính nguyên vẹn, không nứt vỡ hay sứt góc; khóa, bản lề, tay nắm, gioăng cao su và ray trượt còn tốt giúp bộ cửa
        được giá cao hơn.
      </p>
      <h3>Số lượng và điều kiện tháo dỡ</h3>
      <p>
        Nhiều bộ cửa cùng loại sẽ thuận lợi hơn khi phân loại và vận chuyển. Với nhà phố, cửa hàng trong hẻm hay mặt bằng
        lối đi nhỏ – rất phổ biến ở Quận 5 – Việt Anh tính toán phương án vận chuyển trước để không ảnh hưởng hoạt động kinh
        doanh và các nhà xung quanh.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="cua-nhom-kinh-vach-kinh">5. Thu mua trọn gói khi sang nhượng, cải tạo cửa hàng</h2>
      <p>
        Khi trả hoặc sang nhượng mặt bằng ở Quận 5, ngoài cửa nhôm thường còn nhiều hạng mục cần dọn. Việt Anh có thể nhận
        luôn:
      </p>
      <ul>
        <li>Cửa cuốn, cửa kéo mặt tiền – xem <Link href="/thu-mua-cua-cuon">thu mua cửa cuốn cũ</Link>.</li>
        <li>Cửa sắt, khung sắt bảo vệ, cầu thang sắt – xem <Link href="/thu-mua-cua-sat">thu mua cửa sắt cũ</Link>.</li>
        <li>Cửa gỗ, quầy gỗ – xem <Link href="/thu-mua-cua-go">thu mua cửa gỗ cũ</Link>.</li>
        <li>Mái tôn, gác lửng khung thép của kho hàng.</li>
        <li>Toàn bộ kết cấu khi phá dỡ – xem <Link href="/thu-mua-xac-nha-xuong">thu mua xác nhà</Link>.</li>
      </ul>
      <p>
        Một lần khảo sát, một lần báo giá cho tất cả – bạn tiết kiệm thời gian và bàn giao mặt bằng sạch sẽ cho chủ mới.
      </p>

      {/* ============ 6 ============ */}
      <h2 id="tan-noi-quan-5">6. Thu mua cửa nhôm Xingfa tận nơi tại Quận 5 cũ</h2>
      <p>
        Việt Anh nhận thu mua tại toàn bộ địa bàn Quận 5 trước đây, nay thuộc ba phường <strong>Chợ Quán, An Đông và Chợ
        Lớn</strong>, TP.HCM.
      </p>
      <h3>Phường Chợ Quán</h3>
      <p>
        Nhiều nhà phố, công trình dân dụng và mặt bằng kinh doanh. Chúng tôi thu mua cửa mặt tiền, cửa sổ, cửa ra vào và
        vách kính khi thay mới – thường xuyên phục vụ quanh Nguyễn Trãi, Trần Bình Trọng, An Dương Vương.
      </p>
      <h3>Phường An Đông</h3>
      <p>
        Tập trung nhiều cửa hàng, cơ sở kinh doanh, nhà phố và mặt bằng thương mại. Khi cải tạo cửa hàng, khách thường cần
        thanh lý cửa nhôm kính, cửa Xingfa và vách ngăn – khu vực An Dương Vương, Trần Hưng Đạo, Nguyễn Duy Dương, Hùng
        Vương.
      </p>
      <Fig n={12} w={768} h={1024} maxW={440} alt="Thu mua cửa đi nhôm Xingfa tại nhà phố, cửa hàng khu Chợ Lớn – An Đông" />
      <h3>Phường Chợ Lớn</h3>
      <p>
        Nhiều nhà phố kinh doanh, cửa hàng, kho hàng và công trình thương mại. Việt Anh thu mua cửa nhôm kính mặt tiền, cửa
        đi, cửa sổ và vách nhôm kính dọc Hải Thượng Lãn Ông, Châu Văn Liêm, Nguyễn Trãi, Lương Nhữ Học.
      </p>
      <p>
        Ngoài Quận 5, Việt Anh nhận <Link href="/thu-mua-cua-cu-gia-cao">thu mua cửa cũ giá cao</Link> khắp TP.HCM, như{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-1">thu mua cửa nhôm Xingfa Quận 1</Link>,{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-3">Quận 3</Link> và{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-2">Quận 2</Link>.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="quy-trinh">7. Quy trình thu mua cửa nhôm Xingfa tại Quận 5</h2>
      {[
        ['Báo thông tin cửa hàng', 'Gửi Zalo 0988.257.479 ảnh mặt tiền, các bộ cửa cần bán và giờ mở – đóng cửa hàng.'],
        ['Báo giá theo ảnh', 'Việt Anh báo giá sơ bộ trong vài phút; mặt bằng lớn sẽ đến xem trực tiếp.'],
        ['Hẹn giờ tháo dỡ', 'Ưu tiên sáng sớm hoặc sau giờ đóng cửa, tránh giờ cao điểm trên các tuyến phố buôn bán.'],
        ['Tháo dỡ nhanh, gọn', 'Đội thợ tháo, bọc kính và đưa lên xe trong thời gian ngắn, không lấn chiếm vỉa hè lâu.'],
        ['Thanh toán tại chỗ', 'Trả tiền mặt hoặc chuyển khoản ngay; quét dọn khu vực tháo dỡ trước khi rời đi.'],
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
      <h2 id="vi-sao-chon-viet-anh">8. Vì sao chủ cửa hàng Quận 5 tin chọn Việt Anh?</h2>
      <ul>
        <li><strong>Không làm gián đoạn buôn bán:</strong> linh hoạt giờ giấc, tháo nhanh trong một buổi.</li>
        <li><strong>Phân loại 3 mức giá rõ ràng:</strong> cửa đẹp tính theo bộ, cửa hỏng mới tính theo ký.</li>
        <li><strong>Mua kèm mọi hạng mục:</strong> cửa nhôm, cửa cuốn, cửa sắt, mái tôn trong một lần.</li>
        <li><strong>Gọn gàng, lịch sự:</strong> không xả rác ra đường, không làm phiền các hộ bên cạnh.</li>
        <li><strong>Tiền trao tay ngay</strong> khi hàng lên xe.</li>
      </ul>
      <Fig n={14} w={900} h={1200} maxW={480} alt="Việt Anh thu mua cửa nhôm Xingfa kính mờ cũ tại Quận 5" />

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa nhôm Xingfa Quận 5</h2>
      <p>Chỉ cần vài thông tin dưới đây, Việt Anh có thể báo giá cho bạn ngay trong ngày:</p>
      <ul>
        <li>Ảnh mặt tiền và từng loại cửa cần thanh lý.</li>
        <li>Số lượng cửa, kích thước ước tính.</li>
        <li>Địa chỉ cửa hàng, giờ có thể tháo dỡ.</li>
        <li>Các hạng mục khác muốn bán kèm (cửa cuốn, kệ, mái tôn…).</li>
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
