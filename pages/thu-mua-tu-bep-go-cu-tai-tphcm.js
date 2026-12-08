import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/tu-bep/';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-tu-bep-go-cu-tai-tphcm'),
  title: 'Thu Mua Tủ Bếp Gỗ Cũ Tại TPHCM Giá Tốt, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Tủ Bếp Gỗ Cũ Tại TPHCM Giá Tốt, Tận Nơi',
  description:
    'Thu mua tủ bếp gỗ cũ tại TPHCM: tủ gỗ tự nhiên, MDF, MFC, Acrylic, Melamine. Nhận tủ trên, tủ dưới, nguyên bộ chữ L, chữ U. Tháo dỡ tận nơi, trả tiền ngay.',
  keywords:
    'thu mua tủ bếp gỗ cũ tại tphcm, thu mua tủ bếp gỗ cũ tphcm, thanh lý tủ bếp gỗ cũ tphcm, thu mua tủ bếp gỗ tự nhiên cũ, thu mua tủ bếp gỗ công nghiệp cũ, thu mua tủ bếp MDF cũ, thu mua tủ bếp Acrylic cũ, thu mua tủ bếp Melamine cũ, thanh lý bộ tủ bếp cũ',
  coverAlt: 'Thu mua tủ bếp gỗ cũ tại TPHCM – bộ tủ bếp gỗ tự nhiên trên dưới kèm tủ kho',
  coverWidth: 1200,
  coverHeight: 900,
  serviceType: 'Thu mua tủ bếp gỗ cũ',
  areaServed: 'TP.HCM',
};

const toc = [
  { id: 'loai-tu-bep', label: 'Việt Anh thu mua những loại tủ bếp gỗ cũ nào?' },
  { id: 'yeu-to-gia', label: 'Yếu tố quyết định giá thu mua tủ bếp gỗ cũ' },
  { id: 'truong-hop', label: 'Những trường hợp nên thanh lý tủ bếp' },
  { id: 'chuan-bi', label: 'Cách chuẩn bị để thanh lý thuận lợi' },
  { id: 'khu-vuc', label: 'Khu vực thu mua tại TPHCM' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'thanh-ly-dung-cach', label: 'Vì sao nên thanh lý tủ bếp đúng cách?' },
  { id: 'lien-he', label: 'Liên hệ thu mua tủ bếp gỗ cũ' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Tủ bếp gỗ tự nhiên cũ có được thu mua không?',
    a: 'Có. Việt Anh thu mua tủ bếp gỗ căm xe, xoan đào, sồi, gõ đỏ, hương, óc chó và các loại gỗ tự nhiên khác; giá theo chất liệu, kết cấu và tình trạng thực tế.',
  },
  {
    q: 'Tủ bếp MDF, MFC, HDF có bán được không?',
    a: 'Được. Tủ còn chắc, không phồng rộp hay ngấm nước nặng sẽ dễ tái sử dụng và được giá tốt hơn.',
  },
  {
    q: 'Chỉ có tủ bếp trên hoặc tủ bếp dưới thì có thu mua không?',
    a: 'Có. Bạn gửi ảnh từng phần, Việt Anh xem theo kích thước, chất liệu và điều kiện tháo dỡ – không bắt buộc phải bán nguyên bộ.',
  },
  {
    q: 'Tủ bếp bị ngấm nước có bán được không?',
    a: 'Vẫn được xem xét. Chúng tôi kiểm tra mức độ phồng rộp, mục của thùng tủ; giá phụ thuộc phần kết cấu còn dùng được.',
  },
  {
    q: 'Tủ bếp có mặt đá, chậu rửa thì định giá thế nào?',
    a: 'Tủ gỗ, mặt đá, chậu rửa và thiết bị bếp được kiểm tra riêng. Hai bên thống nhất rõ hạng mục nào nằm trong giá thu mua trước khi tháo.',
  },
  {
    q: 'Tủ bếp đóng theo kích thước riêng có được thu mua không?',
    a: 'Có thể. Bạn gửi ảnh và kích thước; khả năng tái sử dụng tùy kiểu dáng, kết cấu và tình trạng từng module tủ.',
  },
  {
    q: 'Có cần tự tháo tủ bếp trước khi bán không?',
    a: 'Không cần. Tự tháo dễ làm vỡ thùng, gãy cánh, mất phụ kiện. Việt Anh tháo dỡ cẩn thận, tránh ảnh hưởng đường nước, dây điện và mặt đá.',
  },
  {
    q: 'Muốn nhận báo giá cần cung cấp gì?',
    a: 'Ảnh toàn bộ hệ tủ, ảnh bên trong, kích thước ước tính, chất liệu nếu biết, tình trạng và địa chỉ – gửi qua Zalo 0988.257.479.',
  },
];

const related = [
  { href: '/thu-mua-do-cu', title: 'Thu Mua Đồ Cũ (tất cả)' },
  { href: '/thu-mua-tu-bep', title: 'Thu Mua Tủ Bếp Cũ' },
  { href: '/thu-mua-thiet-bi-ve-sinh', title: 'Thu Mua Thiết Bị Vệ Sinh Cũ' },
  { href: '/thu-mua-do-go', title: 'Thu Mua Đồ Gỗ Cũ' },
  { href: '/thu-mua-ban-ghe-go', title: 'Thu Mua Bàn Ghế Gỗ Cũ' },
  { href: '/thu-mua-van-san-go', title: 'Thu Mua Ván Sàn Gỗ' },
  { href: '/thu-mua-cua-go-cu-tai-tphcm', title: 'Thu Mua Cửa Gỗ Cũ Tại TPHCM' },
];

function Fig({ file, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${file}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaTuBepGoCuTaiTphcm() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Bạn đang sửa nhà bếp, đổi thiết kế nội thất hay chuyển nhà và không biết xử lý bộ tủ bếp cũ thế nào? Tủ bếp đã qua
        sử dụng vẫn còn giá trị nếu thùng tủ, cánh tủ và phụ kiện bên trong còn chắc, tháo ra lắp lại được. Dịch vụ{' '}
        <strong>thu mua tủ bếp gỗ cũ tại TPHCM</strong> của Việt Anh giúp bạn bán đúng giá, tháo dỡ gọn gàng mà không ảnh
        hưởng tường, đường nước hay mặt đá.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> nhận mua tủ bếp gỗ tự nhiên và gỗ công nghiệp – từ tủ trên, tủ dưới đến
        nguyên bộ chữ L, chữ U đóng theo kích thước riêng. Mỗi bộ tủ được định giá theo chất liệu, kích thước, kết cấu, tình
        trạng và điều kiện tháo dỡ. Đây là một phần trong dịch vụ <Link href="/thu-mua-do-cu">thu mua đồ cũ</Link> hơn 15
        năm của chúng tôi.
      </p>

      <div className={s.note}>
        <p>
          🍳 <strong>Sắp đập bếp làm lại?</strong> Chụp ảnh tủ (mở cả cánh và ngăn kéo) gửi Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh báo giá trước ngày thợ vào thi công.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="loai-tu-bep">1. Việt Anh thu mua những loại tủ bếp gỗ cũ nào?</h2>
      <h3>Tủ bếp gỗ tự nhiên</h3>
      <p>
        Kết cấu chắc, vân gỗ đẹp, nhiều kiểu từ hiện đại đến cổ điển. Các dòng thường gặp: tủ bếp gỗ{' '}
        <strong>căm xe, xoan đào, sồi, gõ đỏ, hương, óc chó, gụ</strong>, tủ bếp chạm khắc hoặc đóng theo kích thước riêng.
      </p>
      <p>
        Khi định giá, Việt Anh kiểm tra chất liệu thực tế, độ chắc của khung tủ, cánh tủ, mối mọt và các vị trí hay tiếp xúc
        với nước. Màu sắc, vân gỗ bên ngoài chưa đủ để xác định loại gỗ vì bề mặt có thể đã sơn phủ lại.
      </p>
      <Fig file="thanh-ly-tu-bep-gia-cao.jpg" w={1200} h={900} alt="Tủ bếp gỗ tự nhiên chữ L kèm tủ trên có kính – Việt Anh thu mua giá tốt" />
      <h3>Tủ bếp gỗ công nghiệp MDF, MFC, HDF</h3>
      <p>
        Phổ biến ở căn hộ, nhà phố: tủ MDF thường, <strong>MDF chống ẩm</strong>, MFC, HDF, phủ Melamine, Laminate, Veneer.
        Với nhóm này, thùng tủ, cạnh gỗ, bề mặt phủ và chỗ tiếp xúc nước là yếu tố quyết định. Tủ chắc, cánh đóng mở tốt,
        không phồng rộp sẽ dễ tái sử dụng hơn tủ đã ngấm nước hay bong lớp phủ.
      </p>
      <h3>Tủ bếp Acrylic</h3>
      <p>Bề mặt bóng, nhiều màu, hợp bếp hiện đại. Khi xem tủ Acrylic cũ, chúng tôi kiểm tra:</p>
      <ul>
        <li>Mặt cánh có trầy xước nhiều không?</li>
        <li>Lớp Acrylic có bong, tách khỏi cốt gỗ không?</li>
        <li>Cạnh cánh có hở, phồng không?</li>
        <li>Thùng tủ có ẩm, xuống cấp không?</li>
        <li>Bản lề, ray trượt còn hoạt động không?</li>
      </ul>
      <h3>Tủ bếp trên, tủ bếp dưới và các kiểu bố trí</h3>
      <p>
        Không nhất thiết phải bán nguyên bộ – nhiều nhà chỉ thay tủ trên, giữ tủ dưới hoặc ngược lại. Việt Anh nhận: tủ trên
        treo tường, tủ dưới đặt sàn, tủ bếp chữ I, chữ L, chữ U, tủ góc, tủ kho lưu trữ và bộ tủ kết hợp đảo bếp. Bạn chỉ cần
        gửi ảnh từng phần, chưa cần tháo.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="yeu-to-gia">2. Những yếu tố quyết định giá thu mua tủ bếp gỗ cũ</h2>
      <p>
        Tủ bếp thường đóng theo kích thước riêng của từng căn nhà, nên giá không thể tính chỉ bằng mét dài hay số cánh. Việt
        Anh xem xét:
      </p>
      <h3>Chất liệu thùng tủ và cánh tủ</h3>
      <p>
        Một bộ tủ có thể dùng chất liệu khác nhau giữa thùng và cánh – ví dụ thùng MDF chống ẩm, cánh Acrylic; hoặc thùng gỗ
        tự nhiên, cánh gỗ công nghiệp. Vì vậy cần kiểm tra từng bộ phận, không chỉ nhìn mặt cánh.
      </p>
      <h3>Kích thước và thiết kế</h3>
      <p>
        Chiều dài tủ trên, tủ dưới, chiều cao, chiều sâu và cách chia khoang đều ảnh hưởng giá. Tủ kích thước phổ biến dễ bố
        trí lại hơn tủ đóng theo hình dáng bếp đặc biệt.
      </p>
      <h3>Tình trạng thùng tủ – phần quan trọng nhất</h3>
      <p>Thùng tủ chịu lực và thường xuyên gặp hơi nước, nhiệt khi nấu nướng. Cần xem:</p>
      <ul>
        <li>Đáy tủ dưới (nhất là dưới chậu rửa) có mục, phồng không?</li>
        <li>Thành tủ có bong lớp phủ không? Hậu tủ có ẩm mốc không?</li>
        <li>Các vị trí bắt vít còn chắc không? Khung tủ có biến dạng không?</li>
      </ul>
      <h3>Tình trạng cánh tủ</h3>
      <p>
        Cánh phẳng, ít trầy, không cong vênh, đóng mở tốt thì giá cao hơn. Với cánh gỗ công nghiệp, chú ý bong cạnh, phồng
        rộp do hơi nước.
      </p>
      <h3>Bản lề, ray trượt và phụ kiện</h3>
      <p>
        Bản lề giảm chấn, ray ngăn kéo, tay nắm, giá bát, kệ gia vị, giá xoong nồi, hệ nâng cánh, phụ kiện góc… còn đủ và
        chạy tốt sẽ làm tăng giá trị bộ tủ.
      </p>
      <h3>Mặt đá và thiết bị đi kèm</h3>
      <p>
        Mặt đá, chậu rửa, vòi, bếp nấu, máy hút mùi được kiểm tra và thống nhất riêng – không mặc định đã nằm trong giá tủ.
        Chậu rửa, vòi nước có thể xem thêm dịch vụ <Link href="/thu-mua-thiet-bi-ve-sinh">thu mua thiết bị vệ sinh cũ</Link>.
      </p>
      <h3>Điều kiện tháo dỡ và vận chuyển</h3>
      <p>
        Tủ bắt vít, dán keo sát tường, đi kèm đường nước, dây điện phải tháo cẩn thận. Tầng cao, lối đi và khối lượng tủ cũng
        ảnh hưởng phương án thực hiện.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="truong-hop">3. Những trường hợp nên thanh lý tủ bếp gỗ cũ</h2>
      <h3>Sửa chữa, nâng cấp nhà bếp</h3>
      <p>Đổi màu, đổi kiểu hay bố trí lại hệ tủ – bộ tủ cũ còn dùng được nên bán thay vì đập bỏ.</p>
      <h3>Thay tủ gỗ công nghiệp đã xuống cấp</h3>
      <p>
        Tủ phồng rộp, bong lớp phủ ở khu chậu rửa? Nếu chỉ hư một phần, hãy gửi ảnh toàn bộ hệ tủ – các module còn tốt vẫn
        có giá.
      </p>
      <Fig file="thanh-ly-tu-bep.jpg" w={516} h={387} maxW={516} alt="Tủ bếp gỗ chữ L kịch trần – thanh lý khi cải tạo căn bếp" />
      <h3>Chuyển nhà, đổi thiết kế nội thất</h3>
      <p>
        Tủ bếp đóng theo kích thước nhà cũ thường không hợp nhà mới. Thanh lý trước khi chuyển giúp bớt công tháo dỡ và vận
        chuyển.
      </p>
      <h3>Cải tạo căn hộ, chung cư</h3>
      <p>Thay nội thất đồng bộ thường kéo theo thanh lý cả tủ trên, tủ dưới và các hạng mục phụ trợ.</p>
      <h3>Nhà hàng, khách sạn, công trình</h3>
      <p>
        Khu bếp riêng có nhiều hệ tủ lưu trữ – gửi số lượng và tình trạng để được tư vấn thu mua theo lô, kèm{' '}
        <Link href="/thu-mua-ban-ghe-go">bàn ghế gỗ</Link>, <Link href="/thu-mua-do-go">đồ gỗ</Link> nếu có.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="chuan-bi">4. Cách chuẩn bị để thanh lý tủ bếp gỗ thuận lợi hơn</h2>
      <ul>
        <li><strong>Ảnh toàn bộ hệ tủ:</strong> chụp tổng thể khu bếp gồm tủ trên, tủ dưới và các khoang.</li>
        <li><strong>Ảnh bên trong:</strong> mở cánh, ngăn kéo để thấy thùng tủ, đáy tủ.</li>
        <li><strong>Ảnh chỗ hư hỏng:</strong> phồng, bong cạnh, mối mọt, ngấm nước.</li>
        <li><strong>Kích thước ước tính:</strong> dài tủ trên, tủ dưới, cao và sâu.</li>
        <li><strong>Chất liệu:</strong> gỗ tự nhiên, MDF, MFC, Acrylic, Laminate nếu biết.</li>
        <li><strong>Hạng mục đi kèm:</strong> mặt đá, chậu rửa, bếp nấu, máy hút mùi có bán cùng không.</li>
      </ul>
      <p>Bạn chưa cần tự tháo tủ – chỉ cần ảnh hiện trạng là đủ để trao đổi phương án.</p>

      {/* ============ 5 ============ */}
      <h2 id="khu-vuc">5. Thu mua tủ bếp gỗ cũ tại các khu vực TPHCM</h2>
      <p>Việt Anh nhận khảo sát và thu mua tủ bếp trên toàn TP.HCM:</p>
      <ul>
        <li><strong>Trung tâm:</strong> Bến Thành, Tân Định, Sài Gòn, Chợ Quán, An Đông.</li>
        <li><strong>Phía Đông:</strong> TP. Thủ Đức, An Khánh, Bình Trưng, Cát Lái.</li>
        <li><strong>Phía Bắc:</strong> Gò Vấp, Quận 12 cũ, Hóc Môn – gần xưởng Việt Anh.</li>
        <li><strong>Phía Tây:</strong> Bình Tân, Tân Tạo, An Lạc, Bình Chánh.</li>
        <li><strong>Phía Nam:</strong> Nhà Bè, Tân Hưng, Tân Mỹ.</li>
        <li><strong>Khu vực khác:</strong> Bình Thạnh, Phú Nhuận, Tân Bình, Tân Phú.</li>
      </ul>

      {/* ============ 6 ============ */}
      <h2 id="quy-trinh">6. Quy trình thu mua tủ bếp gỗ cũ tại Việt Anh</h2>
      {[
        ['Tiếp nhận thông tin', 'Gửi ảnh, kích thước ước tính, chất liệu và địa chỉ qua Zalo 0988.257.479.'],
        ['Kiểm tra tình trạng tủ', 'Việt Anh xem thùng tủ, cánh tủ, phụ kiện, mức độ ngấm nước và khả năng tái sử dụng.'],
        ['Trao đổi giá, phương án tháo dỡ', 'Thống nhất giá, hạng mục đi kèm (mặt đá, chậu, thiết bị), phạm vi tháo dỡ và chi phí vận chuyển nếu có.'],
        ['Tháo dỡ và thu gom', 'Thợ tháo theo phương án đã chốt, bảo vệ tường, sàn, đường nước và thiết bị còn sử dụng.'],
        ['Bàn giao, thanh toán', 'Kiểm tra thực tế, bàn giao và thanh toán ngay theo thỏa thuận.'],
      ].map(([t, d], i) => (
        <div className={s.step} key={t}>
          <div className={s.stepNum}>{i + 1}</div>
          <div>
            <h3>Bước {i + 1}: {t}</h3>
            <p>{d}</p>
          </div>
        </div>
      ))}

      {/* ============ 7 ============ */}
      <h2 id="thanh-ly-dung-cach">7. Vì sao nên thanh lý tủ bếp gỗ cũ đúng cách?</h2>
      <p>
        Tủ bếp gồm nhiều module liên kết với nhau. Tự tháo không đúng cách dễ gãy cánh, vỡ thùng, thất lạc phụ kiện. Thanh
        lý qua Việt Anh giúp bạn:
      </p>
      <ul>
        <li>Thu hồi một phần giá trị bộ tủ không còn dùng.</li>
        <li>Giải phóng không gian nhanh khi cải tạo bếp.</li>
        <li>Giữ nguyên các bộ phận còn tái sử dụng được.</li>
        <li>Tiết kiệm công tháo dỡ, vận chuyển.</li>
        <li>Phân loại riêng tủ gỗ tự nhiên và gỗ công nghiệp.</li>
        <li>Xử lý trọn cả tủ trên, tủ dưới trong một lần.</li>
      </ul>
      <Fig file="thu-mua-thanh-ly-tu-bep.jpg" w={1200} h={900} alt="Bộ tủ bếp gỗ chữ U có đảo bếp – kiểm tra kỹ trước khi tháo dỡ" />
      <p>
        Với tủ bếp đóng theo kích thước riêng, kiểm tra trước khi tháo càng quan trọng vì một số module có thể không lắp lại
        được ở nơi khác.
      </p>

      {/* ============ 8 ============ */}
      <h2 id="lien-he">8. Liên hệ thu mua tủ bếp gỗ cũ tại TPHCM – Đồ Cũ Việt Anh</h2>
      <p>
        Cần thanh lý tủ bếp gỗ cũ do sửa nhà, đổi nội thất, chuyển nhà hay cải tạo căn hộ? Gửi ảnh tổng thể, ảnh bên trong,
        kích thước và địa chỉ cho Việt Anh. Nếu có mặt đá hoặc thiết bị bếp đi kèm, ghi rõ để chốt từng hạng mục. Xem thêm
        trang dịch vụ <Link href="/thu-mua-tu-bep">thu mua tủ bếp cũ</Link> của chúng tôi.
      </p>
      <div className={s.note}>
        <p><strong>THU MUA ĐỒ CŨ VIỆT ANH</strong></p>
        <p>🍳 Thu mua tủ bếp gỗ tự nhiên, gỗ công nghiệp: tủ trên, tủ dưới, chữ I, chữ L, chữ U và nguyên bộ.</p>
        <p>📞 Hotline / Zalo: <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh</p>
        <p>📍 14 Lê Văn Khương, Xã Đông Thạnh, Huyện Hóc Môn, TP.HCM</p>
        <p>✉️ trinhvanviet1812@gmail.com</p>
        <p>🌐 <Link href="/">thanhlycuacutphcm.com</Link> – <Link href="/lien-he">Trang liên hệ</Link></p>
      </div>
    </ArticleLayout>
  );
}
