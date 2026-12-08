import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-go/';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-go-cu-gia-cao-tai-tphcm'),
  title: 'Thu Mua Cửa Gỗ Cũ Giá Cao Tại TPHCM, Báo Giá Tốt | Việt Anh',
  h1: 'Thu Mua Cửa Gỗ Cũ Giá Cao Tại TPHCM – Định Giá Đúng Chất Liệu',
  description:
    'Thu mua cửa gỗ cũ giá cao tại TPHCM: cửa căm xe, gõ đỏ, lim, hương, gỗ tự nhiên và công nghiệp. Định giá đúng chất liệu, tình trạng. Gọi 0988.257.479.',
  keywords:
    'thu mua cửa gỗ cũ giá cao tại tphcm, thu mua cửa gỗ cũ giá cao tphcm, thanh lý cửa gỗ cũ giá cao, thu mua cửa gỗ tự nhiên giá cao, thu mua cửa gỗ căm xe cũ, thu mua cửa gỗ gõ đỏ cũ, thu mua cửa gỗ lim cũ, thu mua cửa gỗ hương cũ, định giá cửa gỗ cũ, bán cửa gỗ cũ được giá cao',
  coverAlt: 'Thu mua cửa gỗ cũ giá cao tại TPHCM – cửa chính gỗ tự nhiên 2 cánh chạm hoa văn',
  coverWidth: 900,
  coverHeight: 1200,
  serviceType: 'Thu mua cửa gỗ cũ giá cao',
  areaServed: 'TP.HCM',
};

const toc = [
  { id: 'loai-cua-gia-cao', label: 'Loại cửa gỗ cũ nào được giá cao?' },
  { id: 'yeu-to-quyet-dinh-gia', label: 'Những yếu tố quyết định giá thu mua' },
  { id: 'ban-duoc-gia-cao', label: '5 cách bán cửa gỗ cũ được giá cao hơn' },
  { id: 'nguyen-bo-va-phe-lieu', label: 'Cửa nguyên bộ khác cửa gỗ phế liệu thế nào?' },
  { id: 'khu-vuc', label: 'Khu vực thu mua tại TPHCM' },
  { id: 'quy-trinh', label: 'Quy trình định giá và thu mua' },
  { id: 'vi-sao-viet-anh', label: 'Vì sao nên bán cửa gỗ cho Việt Anh?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Cửa gỗ cũ loại nào thường được thu mua giá cao?',
    a: 'Cửa gỗ tự nhiên còn chắc, xác định được loại gỗ, ít hư hỏng và dùng lại được thường có giá tốt nhất – đặc biệt cửa nguyên tấm, cửa chính nhiều cánh. Giá cụ thể vẫn phải xem từng bộ.',
  },
  {
    q: 'Cửa gỗ căm xe, gõ đỏ, lim, hương có được thu mua không?',
    a: 'Có. Việt Anh định giá dựa trên chất liệu thực tế, kích thước, độ dày, kết cấu và tình trạng – không chỉ dựa vào màu sơn hay tên gọi.',
  },
  {
    q: 'Cửa gỗ bị trầy xước có bán được giá tốt không?',
    a: 'Được, nếu kết cấu vẫn chắc. Trầy xước bề mặt thường chỉ ảnh hưởng nhẹ; mức giá tùy độ trầy và tình trạng tổng thể của bộ cửa.',
  },
  {
    q: 'Có nên sơn lại cửa trước khi bán để được giá cao hơn?',
    a: 'Không cần. Chỉ cần lau sạch bụi để thấy rõ vân gỗ. Sơn mới tốn chi phí mà chưa chắc tăng giá, thậm chí che mất dấu hiệu giúp xác định loại gỗ.',
  },
  {
    q: 'Cửa gỗ bị mối mọt có được thu mua không?',
    a: 'Vẫn được xem xét. Mọt nhẹ có thể còn tận dụng một phần; mục nát nặng thì giá trị giảm, thường chỉ tính theo vật liệu.',
  },
  {
    q: 'Cửa gỗ công nghiệp có được thu mua giá cao không?',
    a: 'Cửa MDF, HDF, MFC được nhận, nhưng giá thường thấp hơn gỗ tự nhiên. Cửa còn lớp phủ đẹp, cạnh không phồng nước, khung bao đủ sẽ được giá tốt hơn.',
  },
  {
    q: 'Có cần tự tháo cửa trước khi bán không?',
    a: 'Không. Tự tháo dễ làm nứt cánh, gãy khung và mất giá. Bạn gửi ảnh hiện trạng, Việt Anh sẽ trao đổi phương án tháo dỡ và chi phí (nếu có) trước khi làm.',
  },
  {
    q: 'Chỉ có một bộ cửa gỗ cũ có bán được không?',
    a: 'Được. Gửi ảnh qua Zalo 0988.257.479 – cửa chính gỗ tự nhiên dù chỉ một bộ vẫn đáng để định giá riêng.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-go', title: 'Thu Mua Cửa Gỗ' },
  { href: '/thu-mua-cua-go-cu-tai-tphcm', title: 'Thu Mua Cửa Gỗ Cũ Tại TPHCM' },
  { href: '/thu-mua-cua-go-cong-trinh-tai-tphcm', title: 'Thu Mua Cửa Gỗ Công Trình' },
  { href: '/thu-mua-cua-cu-gia-cao', title: 'Thu Mua Cửa Cũ Giá Cao' },
  { href: '/thu-mua-do-go', title: 'Thu Mua Đồ Gỗ Cũ' },
  { href: '/thu-mua-tu-bep-go-cu-tai-tphcm', title: 'Thu Mua Tủ Bếp Gỗ Cũ' },
  { href: '/thu-mua-ban-ghe-go', title: 'Thu Mua Bàn Ghế Gỗ Cũ' },
];

function Fig({ file, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${file}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaGoCuGiaCaoTaiTphcm() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Cùng là một bộ cửa gỗ cũ, có người bán được gấp mấy lần người khác – chỉ vì cửa được <strong>định giá đúng chất
        liệu và giữ nguyên bộ</strong>. Nếu bạn đang muốn thanh lý cửa gỗ với mức giá tốt nhất, bài viết này giúp bạn hiểu
        cửa của mình đáng giá bao nhiêu, điều gì làm tăng – giảm giá, và cách chuẩn bị trước khi gọi người mua.
      </p>
      <p>
        Dịch vụ <strong>thu mua cửa gỗ cũ giá cao tại TPHCM</strong> của <strong>Đồ Cũ Việt Anh</strong> định giá từng bộ
        cửa theo loại gỗ, kích thước, độ dày, kết cấu, phụ kiện và khả năng tái sử dụng – không gom chung một giá. Thay vì
        tự tháo bỏ hay bán theo dạng củi, gỗ vụn, bạn chỉ cần gửi ảnh để chúng tôi xem giá trị của cả bộ cửa. Đây là một
        phần trong dịch vụ <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> hơn 15 năm của Việt Anh.
      </p>

      <div className={s.note}>
        <p>
          💰 <strong>Muốn biết cửa của bạn đáng giá bao nhiêu?</strong> Gửi 3 ảnh: mặt trước, mặt sau, cạnh cửa qua Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh định giá miễn phí.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="loai-cua-gia-cao">1. Loại cửa gỗ cũ nào được thu mua giá cao?</h2>
      <h3>Cửa gỗ tự nhiên – nhóm có giá trị cao nhất</h3>
      <p>
        Cửa gỗ tự nhiên còn chắc, ít cong vênh, dùng lại được thường được tính theo giá trị sản phẩm thay vì giá gỗ. Các
        loại Việt Anh hay trả giá tốt: <strong>căm xe, gõ đỏ, lim, hương, gụ</strong>, cùng gỗ sồi, xoan đào; đặc biệt là
        cửa nguyên tấm, cửa pano và cửa chạm khắc hoa văn.
      </p>
      <div className={s.note}>
        <p>
          <strong>Lưu ý quan trọng:</strong> màu sắc, vân gỗ bên ngoài chưa đủ để kết luận loại gỗ – cửa có thể đã sơn phủ,
          nhuộm màu hay xử lý bề mặt. Việt Anh kiểm tra cả cạnh cửa, trọng lượng và thớ gỗ để định giá đúng, tránh cả hai
          trường hợp: bạn bị ép giá hoặc kỳ vọng sai.
        </p>
      </div>
      <h3>Cửa chính và cửa nhiều cánh</h3>
      <p>
        Cửa chính 1 cánh, 2 cánh, 4 cánh, cửa biệt thự, cửa gỗ kết hợp kính thường lớn, dày và có thiết kế riêng nên giá
        trị cao. Khi định giá, chúng tôi xem cả cánh, khung bao, bản lề và phụ kiện.
      </p>
      <Fig file="thu-mua-cua-go-cu-2.webp" w={750} h={1000} maxW={440} alt="Cửa chính gỗ tự nhiên 2 cánh chạm hoa văn – nhóm cửa gỗ cũ được thu mua giá cao" />
      <h3>Cửa gỗ công nghiệp</h3>
      <p>
        Cửa MDF, HDF, MFC, phủ Melamine, Laminate, Veneer cũng được nhận, nhưng giá thường thấp hơn gỗ tự nhiên. Cửa còn
        nguyên, không phồng rộp, không bong lớp phủ sẽ được giá tốt hơn.
      </p>
      <h3>Cửa phòng ngủ và cửa nội thất</h3>
      <p>
        Cửa phòng ngủ, phòng làm việc, nhà vệ sinh, cửa kho – nếu có nhiều bộ cùng kiểu và kích thước, hãy báo số lượng để
        được định giá theo lô, thường có lợi hơn bán lẻ.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="yeu-to-quyet-dinh-gia">2. Những yếu tố quyết định giá thu mua cửa gỗ cũ</h2>
      <p>
        Tuổi đời hay vẻ ngoài không quyết định giá. Việt Anh đánh giá từng bộ dựa trên các yếu tố sau:
      </p>
      <h3>Loại gỗ và chất lượng gỗ</h3>
      <p>
        Yếu tố quan trọng nhất. Gỗ tự nhiên, gỗ ghép và gỗ công nghiệp có giá trị khác hẳn nhau; với gỗ tự nhiên còn phải
        xem chất lượng phần gỗ bên trong và độ nguyên vẹn.
      </p>
      <h3>Kích thước và độ dày</h3>
      <p>
        Cửa lớn, dày, kết cấu chắc thường nhiều giá trị hơn – nhưng một bộ cửa lớn mà mục nát có thể rẻ hơn một bộ cửa nhỏ
        còn nguyên vẹn.
      </p>
      <h3>Tình trạng thực tế – 6 điểm cần tự kiểm tra</h3>
      <ul>
        <li>Cửa có cong vênh không?</li>
        <li>Có vết nứt, gãy không?</li>
        <li>Có mối mọt, mục gỗ không?</li>
        <li>Bề mặt có bong tróc, ngấm nước không?</li>
        <li>Các mối ghép còn chắc không?</li>
        <li>Cửa còn đóng mở bình thường không?</li>
      </ul>
      <h3>Khung bao và phụ kiện</h3>
      <p>
        Bộ cửa đủ cánh, khung bao, nẹp, bản lề, khóa, tay nắm giúp người mua dễ phục hồi và lắp lại – nên luôn được giá cao
        hơn chỉ có cánh. Vì vậy hãy chụp cả bộ, đừng chụp riêng cánh cửa.
      </p>
      <h3>Kiểu dáng, số lượng và điều kiện thu gom</h3>
      <p>
        Cửa nguyên tấm, pano, chạm khắc có giá trị riêng. Nhiều bộ cùng lúc giúp vận chuyển hiệu quả hơn; ngược lại cửa ở
        tầng cao, lối đi hẹp có thể phát sinh chi phí tháo dỡ – các khoản này được Việt Anh báo rõ trước khi chốt giá.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="ban-duoc-gia-cao">3. 5 cách bán cửa gỗ cũ được giá cao hơn</h2>
      <h3>1. Giữ nguyên bộ cửa trước khi kiểm tra</h3>
      <p>
        Không cắt nhỏ, không tháo bỏ khung bao hay phụ kiện trước khi gửi ảnh. Cửa nguyên cánh, nguyên khung luôn dễ đánh giá
        khả năng tái sử dụng hơn.
      </p>
      <h3>2. Lau sạch – nhưng đừng sơn lại</h3>
      <p>
        Lau bụi bẩn để thấy rõ màu, vân gỗ và bề mặt. Không cần đánh bóng, sơn mới hay sửa chữa tốn kém khi chưa biết khoản
        đó có làm tăng giá hay không.
      </p>
      <h3>3. Chụp ảnh đúng góc</h3>
      <ul>
        <li>Toàn bộ mặt trước và mặt sau.</li>
        <li>Cạnh cửa – thấy rõ độ dày và thớ gỗ.</li>
        <li>Khung bao, vị trí liên kết, bản lề, khóa, tay nắm.</li>
        <li>Chỗ nứt, cong vênh, mối mọt (nếu có).</li>
      </ul>
      <h3>4. Cung cấp thông tin loại gỗ nếu có</h3>
      <p>
        Hồ sơ thi công, hóa đơn hay thông tin người đóng cửa đều giúp xác định chất liệu. Nếu không chắc, chỉ cần mô tả những
        gì bạn biết – đừng tự khẳng định gỗ quý chỉ dựa vào màu.
      </p>
      <h3>5. Thống kê số lượng theo nhóm</h3>
      <p>
        Nhiều cửa thì liệt kê theo loại: cửa chính, cửa phòng ngủ, cửa vệ sinh, cửa kho, cửa văn phòng – kèm số lượng và kích
        thước ước tính. Lô cửa công trình lớn, xem thêm bài{' '}
        <Link href="/thu-mua-cua-go-cong-trinh-tai-tphcm">thu mua cửa gỗ công trình</Link>.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="nguyen-bo-va-phe-lieu">4. Cửa gỗ còn nguyên bộ và cửa gỗ phế liệu khác nhau thế nào?</h2>
      <h3>Cửa còn nguyên bộ</h3>
      <p>
        Cánh, khung bao, phụ kiện còn tốt thì được tính theo giá trị toàn bộ sản phẩm, không chỉ phần gỗ – đây là trường hợp
        được giá cao nhất.
      </p>
      <h3>Cửa đã tháo rời</h3>
      <p>
        Vẫn có giá nếu các bộ phận còn đủ, nhưng cần kiểm tra cánh có bị cắt, gãy, biến dạng khi tháo hay không.
      </p>
      <Fig file="thanh-ly-cua-go-cu-thao-roi.jpg" w={899} h={1200} maxW={440} alt="Cánh cửa gỗ tự nhiên đã tháo rời – vẫn bán được giá nếu không bị cắt, gãy" />
      <h3>Cửa hư hỏng nặng</h3>
      <p>
        Mối mọt, mục, nứt gãy hoặc ngấm nước lâu ngày thường không dùng lại được – lúc này giá căn cứ vào phần gỗ còn tận
        dụng.
      </p>
      <h3>Vì sao không nên bán tất cả theo một giá?</h3>
      <p>
        Một lô cửa có thể lẫn cả gỗ tự nhiên, gỗ công nghiệp, cửa nguyên bộ và cửa hỏng. Gộp chung một giá, bạn sẽ bị thiệt ở
        những bộ cửa tốt. Hãy phân nhóm trước – Việt Anh sẽ báo giá riêng từng nhóm để bạn dễ so sánh.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="khu-vuc">5. Thu mua cửa gỗ cũ giá cao tại các khu vực TPHCM</h2>
      <p>Việt Anh nhận định giá và thu mua trên toàn TP.HCM:</p>
      <ul>
        <li><strong>Trung tâm:</strong> Bến Thành, Tân Định, Sài Gòn, Chợ Quán, An Đông.</li>
        <li><strong>Phía Đông:</strong> TP. Thủ Đức, An Khánh, Bình Trưng, Cát Lái.</li>
        <li><strong>Phía Bắc:</strong> Gò Vấp, Quận 12 cũ, Hóc Môn.</li>
        <li><strong>Phía Tây:</strong> Bình Tân, Tân Tạo, An Lạc, Bình Chánh.</li>
        <li><strong>Phía Nam:</strong> Nhà Bè, Tân Hưng, Tân Mỹ.</li>
        <li><strong>Khu vực khác:</strong> Bình Thạnh, Phú Nhuận, Tân Bình, Tân Phú.</li>
      </ul>
      <p>Gửi địa chỉ hiện tại để chúng tôi xác nhận lịch khảo sát và phương án thu gom.</p>

      {/* ============ 6 ============ */}
      <h2 id="quy-trinh">6. Quy trình định giá và thu mua cửa gỗ cũ tại Việt Anh</h2>
      {[
        ['Gửi ảnh cửa cần bán', 'Chụp toàn bộ cửa, mặt trước, mặt sau, cạnh cửa và phụ kiện, gửi qua Zalo 0988.257.479.'],
        ['Cung cấp thông tin', 'Loại gỗ (nếu biết), số lượng, kích thước ước tính, tình trạng và địa chỉ.'],
        ['Định giá, trao đổi', 'Việt Anh xem khả năng tái sử dụng và báo giá dự kiến; cửa giá trị cao sẽ hẹn kiểm tra trực tiếp.'],
        ['Thống nhất tháo dỡ, vận chuyển', 'Nếu cần tháo dỡ, hai bên chốt phạm vi công việc, nhân công, phương tiện và chi phí trước.'],
        ['Bàn giao, thanh toán', 'Kiểm tra số lượng, tình trạng cửa và thanh toán ngay theo giá đã chốt.'],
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
      <h2 id="vi-sao-viet-anh">7. Vì sao nên bán cửa gỗ cũ cho Đồ Cũ Việt Anh?</h2>
      <p>
        Bán cửa gỗ cũ, điều quan trọng không chỉ là ai trả giá cao trên điện thoại, mà là ai định giá đúng và giữ đúng giá
        khi đến nơi. Việt Anh cam kết:
      </p>
      <ul>
        <li><strong>Định giá theo chất liệu thật:</strong> kiểm tra thớ gỗ, cạnh cửa – không ép giá vì lớp sơn cũ.</li>
        <li><strong>Báo giá theo từng nhóm cửa:</strong> cửa tốt được tính đúng giá trị, không gộp chung với cửa hỏng.</li>
        <li><strong>Nhận cả cửa lẻ lẫn số lượng lớn.</strong></li>
        <li><strong>Chi phí rõ ràng:</strong> tháo dỡ, vận chuyển (nếu có) được báo trước, không phát sinh khi đã chốt.</li>
        <li><strong>Thanh toán ngay</strong> khi bàn giao.</li>
      </ul>
      <Fig file="thu-mua-cua-go-cu-ket-hop-voi-kinh.jpg" w={900} h={915} maxW={520} alt="Cửa gỗ tự nhiên kết hợp kính – Việt Anh định giá theo chất liệu và độ nguyên vẹn" />

      {/* ============ 8 ============ */}
      <h2 id="lien-he">8. Liên hệ thu mua cửa gỗ cũ giá cao tại TPHCM</h2>
      <p>
        Muốn bán cửa gỗ cũ được giá tốt: xác định đúng chất liệu, giữ nguyên các bộ phận còn dùng được và gửi đủ thông tin
        trước khi định giá. Gửi ảnh cho Việt Anh ngay hôm nay – nếu có thêm{' '}
        <Link href="/thu-mua-do-go">đồ gỗ cũ</Link> hay <Link href="/thu-mua-ban-ghe-go">bàn ghế gỗ</Link>, chúng tôi định giá
        luôn một lần.
      </p>
      <div className={s.note}>
        <p><strong>THU MUA ĐỒ CŨ VIỆT ANH</strong></p>
        <p>🚪 Thu mua cửa gỗ cũ giá cao: gỗ tự nhiên, gỗ công nghiệp, cửa chính, cửa phòng, cửa gỗ tháo dỡ.</p>
        <p>📞 Hotline / Zalo: <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh</p>
        <p>📍 14 Lê Văn Khương, Xã Đông Thạnh, Huyện Hóc Môn, TP.HCM</p>
        <p>✉️ trinhvanviet1812@gmail.com</p>
        <p>🌐 <Link href="/">thanhlycuacutphcm.com</Link> – <Link href="/lien-he">Trang liên hệ</Link></p>
      </div>
    </ArticleLayout>
  );
}
