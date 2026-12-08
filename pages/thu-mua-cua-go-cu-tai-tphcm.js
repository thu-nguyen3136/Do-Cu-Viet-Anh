import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-go/';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-go-cu-tai-tphcm'),
  title: 'Thu Mua Cửa Gỗ Cũ Tại TPHCM Giá Cao, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Cửa Gỗ Cũ Tại TPHCM Giá Cao, Tận Nơi',
  description:
    'Thu mua cửa gỗ cũ tại TPHCM giá cao: cửa gỗ tự nhiên, gỗ công nghiệp, cửa phòng, cửa chính, cửa tháo dỡ công trình. Khảo sát tận nơi. Gọi 0988.257.479.',
  keywords:
    'thu mua cửa gỗ cũ tại tphcm, thu mua cửa gỗ cũ tphcm, thanh lý cửa gỗ cũ tphcm, thu mua cửa gỗ tự nhiên cũ, thu mua cửa gỗ công nghiệp cũ, thu mua cửa gỗ căm xe cũ, thu mua cửa gỗ lim cũ, thu mua cửa gỗ gõ đỏ cũ, thu mua cửa phòng ngủ cũ',
  coverAlt: 'Thu mua cửa gỗ cũ tại TPHCM – cửa gỗ, cửa chớp cũ được thu gom tại bãi',
  coverWidth: 1155,
  coverHeight: 803,
  serviceType: 'Thu mua cửa gỗ cũ',
  areaServed: 'TP.HCM',
};

const toc = [
  { id: 'cac-loai-cua-go', label: 'Việt Anh nhận thu mua những loại cửa gỗ cũ nào?' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa gỗ cũ phụ thuộc vào yếu tố nào?' },
  { id: 'truong-hop-nen-thanh-ly', label: 'Những trường hợp nên thanh lý cửa gỗ cũ' },
  { id: 'khu-vuc', label: 'Khu vực thu mua cửa gỗ cũ tại TPHCM' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'thanh-ly-dung-cach', label: 'Vì sao nên thanh lý cửa gỗ đúng cách?' },
  { id: 'chuan-bi-bao-gia', label: 'Cần chuẩn bị gì để được báo giá nhanh?' },
  { id: 'lien-he', label: 'Liên hệ thu mua cửa gỗ cũ' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Cửa gỗ cũ đã sử dụng lâu năm có được thu mua không?',
    a: 'Có. Cửa dùng lâu năm vẫn có giá trị nếu chất liệu và kết cấu còn tốt để tái sử dụng hoặc tận dụng vật liệu. Bạn gửi ảnh để Việt Anh xem và báo giá.',
  },
  {
    q: 'Việt Anh có thu mua cửa gỗ tự nhiên không?',
    a: 'Có. Chúng tôi thu mua cửa gỗ căm xe, gõ đỏ, lim, xoan đào, sồi, hương và nhiều loại gỗ khác; giá phụ thuộc chất liệu, kích thước, kết cấu và tình trạng cửa.',
  },
  {
    q: 'Cửa gỗ công nghiệp MDF, HDF có bán được không?',
    a: 'Có thể bán. Giá trị phụ thuộc vào tình trạng cánh, khung, lớp phủ bề mặt và việc cửa có bị ngấm nước, phồng rộp hay không.',
  },
  {
    q: 'Cửa gỗ bị mối mọt hoặc cong vênh có được thu mua không?',
    a: 'Vẫn được xem xét, nhưng giá sẽ tùy mức độ hư hỏng và phần gỗ còn tận dụng được. Cửa hư nặng thường chỉ còn giá trị vật liệu.',
  },
  {
    q: 'Chỉ có một bộ cửa gỗ cũ thì có liên hệ được không?',
    a: 'Được. Bạn cứ gửi ảnh và địa chỉ qua Zalo 0988.257.479; phương án thu mua tùy loại cửa, vị trí và điều kiện vận chuyển.',
  },
  {
    q: 'Có cần tự tháo cửa trước khi bán không?',
    a: 'Không cần. Bạn gửi ảnh hiện trạng, Việt Anh sẽ trao đổi phương án tháo dỡ; phạm vi công việc và chi phí (nếu có) được thống nhất trước.',
  },
  {
    q: 'Giá thu mua cửa gỗ cũ tính theo bộ hay theo cân?',
    a: 'Tùy tình trạng. Cửa còn nguyên bộ, dùng lại được thường tính theo bộ; cửa hư hỏng hoặc đã tháo rời được tính theo phần vật liệu còn lại.',
  },
  {
    q: 'Muốn được báo giá cần gửi những gì?',
    a: 'Ảnh tổng thể, ảnh chi tiết, số lượng, kích thước ước tính, tình trạng cửa và địa chỉ công trình – càng đủ thông tin, giá càng sát thực tế.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-go', title: 'Thu Mua Cửa Gỗ' },
  { href: '/thu-mua-cua-go-cong-trinh-tai-tphcm', title: 'Thu Mua Cửa Gỗ Công Trình' },
  { href: '/thu-mua-cua-go-cu-gia-cao-tai-tphcm', title: 'Thu Mua Cửa Gỗ Cũ Giá Cao' },
  { href: '/thu-mua-do-go', title: 'Thu Mua Đồ Gỗ Cũ' },
  { href: '/thu-mua-tu-bep-go-cu-tai-tphcm', title: 'Thu Mua Tủ Bếp Gỗ Cũ' },
  { href: '/thu-mua-ban-ghe-go', title: 'Thu Mua Bàn Ghế Gỗ Cũ' },
  { href: '/thu-mua-tu-bep', title: 'Thu Mua Tủ Bếp Cũ' },
  { href: '/thu-mua-van-san-go', title: 'Thu Mua Ván Sàn Gỗ' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-cua-sat', title: 'Thu Mua Cửa Sắt Cũ' },
];

function Fig({ file, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${file}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaGoCuTaiTphcm() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Bạn đang sửa nhà, thay cửa mới hay cần thanh lý cửa gỗ sau khi cải tạo công trình? Những bộ cửa không còn dùng
        thường chiếm chỗ, nặng, khó vận chuyển và dễ mất giá nếu tự tháo không đúng cách. Dịch vụ{' '}
        <strong>thu mua cửa gỗ cũ tại TPHCM</strong> của Việt Anh giúp bạn giải quyết gọn việc này: định giá đúng, tháo dỡ
        cẩn thận và trả tiền ngay.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> nhận mua nhiều loại cửa đã qua sử dụng – từ cửa gỗ tự nhiên, cửa gỗ công
        nghiệp đến cửa phòng ngủ, cửa chính và cửa tháo dỡ từ công trình. Mỗi bộ cửa được xem xét theo chất liệu, kích
        thước, tình trạng và khả năng tái sử dụng. Đây là một phần trong dịch vụ{' '}
        <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> hơn 15 năm của chúng tôi.
      </p>

      <div className={s.note}>
        <p>
          🚪 <strong>Có cửa gỗ cần bán?</strong> Chụp ảnh mặt trước, mặt sau và gửi Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh báo giá sơ bộ ngay.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="cac-loai-cua-go">1. Việt Anh nhận thu mua những loại cửa gỗ cũ nào?</h2>
      <p>
        Cửa gỗ có mặt ở hầu hết nhà phố, căn hộ, biệt thự, khách sạn, văn phòng và cửa hàng. Khi đổi thiết kế, nâng cấp nội
        thất hay tháo dỡ để lắp mẫu mới, những bộ cửa cũ vẫn còn giá trị nếu được thanh lý đúng chỗ.
      </p>
      <h3>Cửa gỗ tự nhiên</h3>
      <p>
        Cửa gỗ tự nhiên chắc, nặng và có giá trị tùy loại gỗ, độ dày, kiểu dáng. Các dòng khách hay thanh lý:
      </p>
      <ul>
        <li><strong>Cửa gỗ căm xe</strong>, cửa gỗ gõ đỏ, cửa gỗ lim.</li>
        <li>Cửa gỗ xoan đào, gỗ sồi, gỗ hương.</li>
        <li>Cửa gỗ tự nhiên chạm khắc hoa văn.</li>
        <li>Cửa gỗ nguyên tấm và cửa ghép thanh.</li>
      </ul>
      <p>
        Khi định giá, Việt Anh xem cả cánh lẫn khung bao, kiểm tra nứt, cong vênh, mối mọt, lớp sơn và các mối liên kết.
        Nếu bạn còn giữ thông tin loại gỗ từ hồ sơ thi công, hãy gửi kèm để định giá chính xác hơn.
      </p>
      <h3>Cửa gỗ công nghiệp</h3>
      <p>Nhóm cửa thường được thanh lý khi cải tạo căn hộ, văn phòng:</p>
      <ul>
        <li>Cửa MDF, cửa HDF.</li>
        <li>Cửa gỗ phủ Melamine, Laminate, Veneer.</li>
        <li>Cửa gỗ công nghiệp phòng ngủ, văn phòng, công trình.</li>
      </ul>
      <p>
        Với cửa công nghiệp, bề mặt, cạnh cửa, khả năng chống ẩm và độ chắc của cánh là yếu tố quan trọng. Cửa phồng rộp,
        bong lớp phủ hoặc ngấm nước lâu ngày sẽ khó tái sử dụng hơn.
      </p>
      <Fig file="thanh-ly-cua-go-cu-2.jpg" w={900} h={1200} maxW={460} alt="Thu mua cửa phòng ngủ gỗ công nghiệp cũ tại TPHCM" />
      <h3>Cửa phòng ngủ, cửa nhà vệ sinh</h3>
      <p>
        Cửa một cánh, cửa có ô kính, cửa gỗ công nghiệp hay gỗ tự nhiên đều được nhận. Nếu cửa còn đủ cánh, khung bao,
        bản lề và khóa, bạn chụp rõ các bộ phận này để Việt Anh xem đầy đủ.
      </p>
      <h3>Cửa gỗ chính, cửa 2 cánh và 4 cánh</h3>
      <p>
        Cửa chính nhà phố, cửa biệt thự, cửa đại sảnh thường lớn và dày, làm từ gỗ tự nhiên hoặc gỗ ghép. Chúng tôi kiểm
        tra kích thước, độ dày, kết cấu, hoa văn, khung bao và bản lề để định giá.
      </p>
      <h3>Cửa gỗ tháo dỡ từ công trình</h3>
      <p>Việt Anh nhận thu mua số lượng lớn từ:</p>
      <ul>
        <li>Nhà phố đang cải tạo, căn hộ, chung cư.</li>
        <li>Khách sạn, nhà nghỉ, văn phòng, tòa nhà.</li>
        <li>Nhà hàng, cửa hàng, công trình sửa chữa nội thất.</li>
      </ul>
      <p>
        Với lô lớn, bạn gửi danh sách và ảnh tổng thể để hai bên trao đổi phương án nhanh – xem chi tiết tại bài{' '}
        <Link href="/thu-mua-cua-go-cong-trinh-tai-tphcm">thu mua cửa gỗ công trình tại TPHCM</Link>. Xem thêm trang dịch vụ{' '}
        <Link href="/thu-mua-cua-go">thu mua cửa gỗ</Link> của Việt Anh.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="gia-thu-mua">2. Giá thu mua cửa gỗ cũ tại TPHCM phụ thuộc vào những yếu tố nào?</h2>
      <p>
        Không phải cửa gỗ cũ nào cũng cùng giá. Một bộ cửa gỗ tự nhiên chắc chắn, đủ khung bao và phụ kiện sẽ khác hẳn
        cửa công nghiệp đã ngấm nước hay cửa chỉ còn phần cánh. Các yếu tố chính:
      </p>
      <ul>
        <li><strong>Loại gỗ, chất liệu:</strong> gỗ tự nhiên, gỗ công nghiệp hay gỗ ghép.</li>
        <li><strong>Kích thước, độ dày:</strong> chiều rộng, chiều cao, độ dày cánh và kết cấu bên trong.</li>
        <li><strong>Tình trạng thực tế:</strong> ít cong vênh, không mối mọt, không mục nát thì dễ tái sử dụng.</li>
        <li><strong>Khung bao, phụ kiện:</strong> còn nẹp, bản lề, khóa, tay nắm hay không.</li>
        <li><strong>Kiểu dáng:</strong> cửa chạm khắc, hoa văn đặc biệt có giá trị khác cửa phổ thông.</li>
        <li><strong>Số lượng:</strong> nhiều bộ cùng lúc giúp sắp xếp thu gom thuận lợi hơn.</li>
        <li><strong>Điều kiện tháo dỡ:</strong> tầng cao, lối đi, thang máy, khoảng cách tới xe.</li>
      </ul>
      <h3>Cửa còn nguyên bộ và cửa đã tháo rời</h3>
      <p>
        Cửa nguyên bộ dễ kiểm tra kích thước, kết cấu và khả năng dùng lại. Nếu đã tháo rời, hãy giữ lại khung bao, nẹp,
        bản lề và phụ kiện. Đừng tự cắt nhỏ hay bỏ bớt bộ phận trước khi gửi ảnh – việc đó làm giảm giá trị cửa. Xem thêm{' '}
        <Link href="/thu-mua-cua-go-cu-gia-cao-tai-tphcm">cách bán cửa gỗ cũ được giá cao</Link>.
      </p>
      <h3>Cửa gỗ hư hỏng có bán được không?</h3>
      <p>
        Cửa trầy xước, bong sơn, thiếu khóa hay hư một phần vẫn bán được. Riêng cửa mục, mối mọt nặng, cong vênh hoặc ngấm
        nước lâu ngày có thể chỉ còn giá trị vật liệu. Giá cuối cùng được chốt theo tình trạng thực tế và phương án thu
        gom.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="truong-hop-nen-thanh-ly">3. Những trường hợp nên thanh lý cửa gỗ cũ</h2>
      <h3>Cải tạo nhà ở, thay cửa mới</h3>
      <p>
        Khi sửa nhà, gia chủ thường thay cửa phòng ngủ, cửa chính hay cửa nhà vệ sinh cho đồng bộ thiết kế mới. Cửa cũ
        còn dùng được nên bán thay vì bỏ đi.
      </p>
      <Fig file="thu-mua-cua-go-cu-1.jpg" w={1200} h={900} alt="Cửa đi và cửa sổ chớp gỗ tự nhiên cũ trong nhà cải tạo – Việt Anh thu mua" />
      <h3>Cải tạo căn hộ, chung cư</h3>
      <p>
        Căn hộ có nhiều cửa phòng, cửa vệ sinh, cửa kho. Khi bàn giao hay nâng cấp nội thất, chủ nhà có thể thanh lý cùng
        lúc nhiều bộ cửa.
      </p>
      <h3>Khách sạn, nhà nghỉ, văn phòng</h3>
      <p>
        Công trình nhiều phòng thường dùng cửa gỗ kích thước đồng bộ. Thanh lý theo lô giúp xử lý nhanh, không phải bán lẻ
        từng bộ.
      </p>
      <h3>Nhà hàng, cửa hàng, mặt bằng kinh doanh</h3>
      <p>
        Khi trả mặt bằng hay cải tạo, chủ kinh doanh cần tháo cửa gỗ, cửa kho và nhiều hạng mục nội thất khác. Việt Anh
        có thể mua luôn <Link href="/thu-mua-ban-ghe-go">bàn ghế gỗ</Link>, <Link href="/thu-mua-tu-bep-go-cu-tai-tphcm">tủ bếp gỗ</Link>,{' '}
        <Link href="/thu-mua-van-san-go">ván sàn gỗ</Link> hay <Link href="/thu-mua-cua-nhom">cửa nhôm</Link> trong cùng
        một lần.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="khu-vuc">4. Khu vực thu mua cửa gỗ cũ tại TPHCM</h2>
      <p>
        Việt Anh nhận thu mua cửa gỗ cũ trên toàn TP.HCM. Bạn chỉ cần gửi địa chỉ cụ thể để chúng tôi xác nhận lịch khảo
        sát và phương án vận chuyển. Các khu vực thường phục vụ:
      </p>
      <ul>
        <li><strong>Trung tâm:</strong> Bến Thành, Tân Định, Sài Gòn, Cầu Ông Lãnh (Quận 1, Quận 3 cũ), Quận 5, Quận 10.</li>
        <li><strong>Phía Đông:</strong> An Khánh, Bình Trưng, Cát Lái, TP. Thủ Đức, Dĩ An.</li>
        <li><strong>Phía Tây:</strong> Bình Tân, Tân Tạo, An Lạc, Bình Chánh.</li>
        <li><strong>Phía Bắc:</strong> Gò Vấp, Hóc Môn, Quận 12 – gần xưởng Việt Anh nhất.</li>
        <li><strong>Phía Nam:</strong> Tân Hưng, Tân Mỹ, Phú Thuận, Nhà Bè.</li>
        <li><strong>Khu vực khác:</strong> Bình Thạnh, Phú Nhuận, Tân Bình, Tân Phú.</li>
      </ul>
      <p>
        Tên quận, huyện cũ vẫn được dùng quen khi tìm dịch vụ; khi liên hệ, bạn ghi địa chỉ hiện tại để xác định vị trí
        chính xác.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="quy-trinh">5. Quy trình thu mua cửa gỗ cũ tại Việt Anh</h2>
      {[
        ['Gửi hình ảnh và thông tin cửa', 'Gửi ảnh toàn bộ cửa, ảnh cận chất liệu, khung bao, phụ kiện, số lượng và địa chỉ qua Zalo 0988.257.479.'],
        ['Đánh giá sơ bộ', 'Việt Anh xem loại cửa, kích thước, tình trạng, khả năng tái sử dụng và báo giá sơ bộ; nếu ảnh chưa đủ sẽ hỏi thêm.'],
        ['Khảo sát, thỏa thuận giá', 'Trường hợp cần xem trực tiếp, hai bên hẹn lịch khảo sát; giá, chi phí tháo dỡ và vận chuyển được thống nhất trước.'],
        ['Tháo dỡ và thu gom', 'Thợ tháo cửa cẩn thận, tránh làm hư tường, sàn và các hạng mục còn lại.'],
        ['Bàn giao, thanh toán', 'Kiểm tra số lượng, tình trạng cửa và thanh toán ngay theo thỏa thuận.'],
      ].map(([t, d], i) => (
        <div className={s.step} key={t}>
          <div className={s.stepNum}>{i + 1}</div>
          <div>
            <h3>Bước {i + 1}: {t}</h3>
            <p>{d}</p>
          </div>
        </div>
      ))}

      {/* ============ 6 ============ */}
      <h2 id="thanh-ly-dung-cach">6. Vì sao nên thanh lý cửa gỗ cũ đúng cách?</h2>
      <p>
        Cửa gỗ – nhất là cửa gỗ tự nhiên hoặc cửa nhiều cánh – rất nặng. Tự tháo và vận chuyển không đúng cách dễ làm hỏng
        cửa, ảnh hưởng công trình và tốn sức. Thanh lý qua đơn vị chuyên nghiệp giúp bạn:
      </p>
      <ul>
        <li>Thu hồi một phần giá trị từ cửa không còn dùng.</li>
        <li>Giải phóng mặt bằng nhanh trong lúc sửa nhà.</li>
        <li>Tránh làm hư tường, khung cửa hoặc sàn khi tháo.</li>
        <li>Có phương án xử lý riêng cho cửa gỗ tự nhiên và gỗ công nghiệp.</li>
        <li>Tiết kiệm công sức khi cần thanh lý nhiều bộ cùng lúc.</li>
      </ul>
      <Fig file="thu-mua-cua-go-cu-4-canh.jpeg" w={800} h={516} alt="Cửa chính gỗ tự nhiên 4 cánh chạm hoa văn – nên giữ nguyên kết cấu trước khi định giá" />
      <p>
        Với cửa gỗ tự nhiên còn dùng lại được, giữ nguyên kết cấu trước khi định giá là cách tốt nhất để không bị mất giá.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="chuan-bi-bao-gia">7. Cần chuẩn bị gì để được báo giá cửa gỗ cũ nhanh hơn?</h2>
      <ol className="list-decimal pl-6 mb-4 space-y-1">
        <li>Ảnh toàn bộ mặt trước và mặt sau của cửa.</li>
        <li>Ảnh cận cạnh cửa, khung bao và chỗ hư hỏng (nếu có).</li>
        <li>Số lượng cửa cần thanh lý.</li>
        <li>Kích thước ước tính: rộng, cao, dày.</li>
        <li>Loại gỗ nếu bạn đã biết.</li>
        <li>Tình trạng: nguyên bộ, đã tháo rời, thiếu phụ kiện hay hư hỏng.</li>
        <li>Địa chỉ công trình và điều kiện vận chuyển.</li>
      </ol>
      <p>
        Chưa biết cửa làm từ gỗ gì? Không cần đoán – chỉ cần ảnh rõ nét, Việt Anh sẽ giúp bạn nhận diện.
      </p>

      {/* ============ 8 ============ */}
      <h2 id="lien-he">8. Liên hệ thu mua cửa gỗ cũ tại TPHCM – Đồ Cũ Việt Anh</h2>
      <p>
        Thu mua cửa gỗ cũ là giải pháp hợp lý khi gia đình, cửa hàng, văn phòng hay công trình cần thanh lý cửa trong lúc
        sửa chữa, thay mới nội thất. Tùy loại gỗ, kích thước, kết cấu và phụ kiện, mỗi bộ cửa có giá trị khác nhau – hãy
        gửi ảnh để Việt Anh xem và báo giá cho bạn. Nếu cần dọn cả{' '}
        <Link href="/thu-mua-do-go">đồ gỗ cũ</Link> hay <Link href="/thu-mua-cua-sat">cửa sắt</Link>, chúng tôi nhận luôn.
      </p>
      <div className={s.note}>
        <p><strong>THU MUA ĐỒ CŨ VIỆT ANH</strong></p>
        <p>🚪 Thu mua cửa gỗ tự nhiên, cửa gỗ công nghiệp, cửa phòng, cửa chính, cửa gỗ tháo dỡ công trình.</p>
        <p>📞 Hotline / Zalo: <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh</p>
        <p>📍 14 Lê Văn Khương, Xã Đông Thạnh, Huyện Hóc Môn, TP.HCM</p>
        <p>✉️ trinhvanviet1812@gmail.com</p>
        <p>🌐 <Link href="/">thanhlycuacutphcm.com</Link> – <Link href="/lien-he">Trang liên hệ</Link></p>
      </div>
    </ArticleLayout>
  );
}
