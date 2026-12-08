import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-go/';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-go-cong-trinh-tai-tphcm'),
  title: 'Thu Mua Cửa Gỗ Công Trình Tại TPHCM Giá Tốt | Việt Anh',
  h1: 'Thu Mua Cửa Gỗ Công Trình Tại TPHCM Giá Tốt',
  description:
    'Thu mua cửa gỗ công trình tại TPHCM: cửa khách sạn, chung cư, văn phòng, cửa tháo dỡ số lượng lớn. Khảo sát, kiểm đếm, báo giá theo lô, trả tiền ngay.',
  keywords:
    'thu mua cửa gỗ công trình tại tphcm, thu mua cửa gỗ công trình tphcm, thanh lý cửa gỗ công trình, thu mua cửa gỗ số lượng lớn, thu mua cửa gỗ khách sạn, thu mua cửa gỗ chung cư, thu mua cửa gỗ văn phòng, thu mua cửa gỗ tháo dỡ, thu mua cửa gỗ dự án',
  coverAlt: 'Thu mua cửa gỗ công trình tại TPHCM – bộ cửa gỗ tự nhiên 4 cánh ô kính tháo dỡ từ công trình',
  coverWidth: 922,
  coverHeight: 935,
  serviceType: 'Thu mua cửa gỗ công trình',
  areaServed: 'TP.HCM',
};

const toc = [
  { id: 'dich-vu', label: 'Dịch vụ thu mua cửa gỗ công trình khác gì thu mua lẻ?' },
  { id: 'loai-cua', label: 'Những loại cửa gỗ công trình được tiếp nhận' },
  { id: 'cong-trinh', label: 'Công trình nào thường thanh lý cửa gỗ số lượng lớn?' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa gỗ công trình được xác định thế nào?' },
  { id: 'quy-trinh', label: 'Quy trình 6 bước cho công trình' },
  { id: 'phuong-an-rieng', label: 'Vì sao công trình cần phương án thu mua riêng?' },
  { id: 'khu-vuc', label: 'Khu vực tiếp nhận tại TPHCM' },
  { id: 'chuan-bi', label: 'Chủ đầu tư, nhà thầu cần chuẩn bị gì?' },
  { id: 'lien-he', label: 'Liên hệ thu mua cửa gỗ công trình' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Việt Anh có nhận thu mua cửa gỗ số lượng lớn không?',
    a: 'Có. Chúng tôi nhận lô cửa từ khách sạn, chung cư, văn phòng, nhà xưởng và công trình cải tạo; phương án thu mua tùy chất liệu, tình trạng, quy mô và địa điểm.',
  },
  {
    q: 'Có thu mua cửa gỗ từ khách sạn và chung cư không?',
    a: 'Có. Bạn gửi danh sách cửa phòng ngủ, nhà vệ sinh, phòng chức năng… phân theo tầng và số phòng để Việt Anh kiểm tra, định giá nhanh.',
  },
  {
    q: 'Cửa gỗ công nghiệp MDF, HDF, MFC có được thu mua không?',
    a: 'Có. Giá phụ thuộc tình trạng bề mặt, kết cấu, khung bao và khả năng tái sử dụng – cửa phồng nước, bong lớp phủ sẽ giảm giá trị.',
  },
  {
    q: 'Cửa đã tháo dỡ khỏi công trình có bán được không?',
    a: 'Được. Gửi ảnh cửa đã tháo; nên giữ lại cánh, khung bao và phụ kiện đi kèm để được đánh giá đầy đủ.',
  },
  {
    q: 'Cửa chống cháy bề mặt gỗ có thu mua không?',
    a: 'Có thể xem xét, nhưng Việt Anh chỉ định giá theo giá trị vật liệu/sử dụng thông thường. Cửa cũ không mặc định còn đạt yêu cầu chống cháy nếu không có hồ sơ kiểm định.',
  },
  {
    q: 'Công trình nhiều tầng cần chuẩn bị gì?',
    a: 'Lập danh sách cửa theo tầng, khu vực và số lượng; cung cấp thông tin thang máy, lối vận chuyển, điểm tập kết và khung giờ được phép tháo dỡ.',
  },
  {
    q: 'Có hỗ trợ tháo dỡ và vận chuyển không?',
    a: 'Có. Nhân công, phương tiện và chi phí (nếu có) được thống nhất theo từng công trình, ghi rõ trong phạm vi công việc trước khi triển khai.',
  },
  {
    q: 'Có thanh lý cửa gỗ cùng các vật tư khác được không?',
    a: 'Được. Bàn ghế, tủ kệ, cửa nhôm, cửa sắt, thiết bị vệ sinh hay xác công trình đều có thể gửi danh sách riêng để báo giá cùng lúc.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-go', title: 'Thu Mua Cửa Gỗ' },
  { href: '/thu-mua-cua-go-cu-tai-tphcm', title: 'Thu Mua Cửa Gỗ Cũ Tại TPHCM' },
  { href: '/thu-mua-cua-go-cu-gia-cao-tai-tphcm', title: 'Thu Mua Cửa Gỗ Cũ Giá Cao' },
  { href: '/thu-mua-xac-nha-xuong', title: 'Thu Mua Xác Nhà Kho Xưởng' },
  { href: '/thu-mua-do-go', title: 'Thu Mua Đồ Gỗ Cũ' },
  { href: '/thu-mua-tu-bep-go-cu-tai-tphcm', title: 'Thu Mua Tủ Bếp Gỗ Cũ' },
  { href: '/thu-mua-thiet-bi-ve-sinh', title: 'Thu Mua Thiết Bị Vệ Sinh Cũ' },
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

export default function ThuMuaCuaGoCongTrinhTaiTphcm() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Bạn đang cải tạo khách sạn, tháo dỡ văn phòng, sửa chữa chung cư hay cần thanh lý hàng chục, hàng trăm bộ cửa gỗ
        từ một công trình? Rất nhiều bộ cửa sau khi tháo vẫn còn giá trị – nhất là cửa gỗ tự nhiên, cửa công nghiệp còn
        nguyên kết cấu và đủ phụ kiện. Dịch vụ <strong>thu mua cửa gỗ công trình tại TPHCM</strong> của Việt Anh giúp chủ
        đầu tư, nhà thầu và ban quản lý thu hồi một phần giá trị tài sản, giảm chi phí xử lý vật tư cũ và giải phóng mặt
        bằng đúng tiến độ.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> nhận thanh lý cửa gỗ từ khách sạn, văn phòng, chung cư, nhà phố, cửa hàng
        và công trình tháo dỡ. Mỗi lô được phân loại theo chất liệu, tình trạng, số lượng và điều kiện tháo dỡ để đưa ra
        mức giá sát thực tế – một nhánh chuyên sâu của dịch vụ <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> mà chúng
        tôi làm hơn 15 năm.
      </p>

      <div className={s.note}>
        <p>
          🏗️ <strong>Nhà thầu, chủ đầu tư cần thanh lý theo lô?</strong> Gửi danh sách cửa và ảnh tổng thể qua Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh hẹn khảo sát và báo giá theo từng nhóm cửa.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="dich-vu">1. Dịch vụ thu mua cửa gỗ công trình khác gì thu mua lẻ?</h2>
      <p>
        Thanh lý một hai bộ cửa trong nhà chỉ cần vài tấm ảnh. Còn cửa gỗ công trình thường <strong>số lượng lớn, nhiều kích
        thước</strong> và nằm rải rác ở nhiều tầng, nhiều khu vực. Một khách sạn có thể cần bỏ hàng chục cửa phòng ngủ, cửa
        vệ sinh, cửa kỹ thuật; một tòa văn phòng có thể thay toàn bộ cửa phòng làm việc, phòng họp, cửa kho.
      </p>
      <p>
        Nếu không có phương án thu gom bài bản, việc tháo và chở từng bộ sẽ tốn nhân công, chiếm chỗ tập kết và kéo dài tiến
        độ. Việt Anh nhận trọn các hạng mục:
      </p>
      <ul>
        <li>Cửa gỗ tự nhiên từ nhà phố, biệt thự và công trình.</li>
        <li>Cửa gỗ công nghiệp MDF, HDF, MFC, Veneer, Laminate.</li>
        <li>Cửa khách sạn, nhà nghỉ, căn hộ dịch vụ, chung cư.</li>
        <li>Cửa văn phòng, tòa nhà, mặt bằng kinh doanh.</li>
        <li>Cửa 1 cánh, 2 cánh, nhiều cánh; cửa ô kính, cửa pano, cửa trang trí.</li>
        <li>Cửa đã tháo rời, thiếu phụ kiện hoặc hư hỏng một phần.</li>
      </ul>

      {/* ============ 2 ============ */}
      <h2 id="loai-cua">2. Những loại cửa gỗ công trình được tiếp nhận</h2>
      <h3>Cửa gỗ tự nhiên</h3>
      <p>
        Thường gặp ở cửa chính, phòng ngủ biệt thự, khách sạn cao cấp – các dòng căm xe, gõ đỏ, lim, hương, sồi, xoan đào,
        cửa chạm khắc và cửa pano. Giá trị phụ thuộc loại gỗ, độ dày, kích thước, kết cấu và bề mặt; nếu có hồ sơ vật tư ghi
        rõ chất liệu, bạn nên gửi kèm.
      </p>
      <Fig file="thu-mua-cua-go-cu-2.webp" w={750} h={1000} maxW={440} alt="Cửa chính gỗ tự nhiên 2 cánh chạm hoa văn tháo dỡ từ công trình" />
      <h3>Cửa gỗ công nghiệp</h3>
      <p>
        Phổ biến ở căn hộ, khách sạn, văn phòng: cửa MDF, HDF, MFC, phủ Melamine, Laminate, Veneer, cửa có ô kính, cửa chống
        ẩm. Khi kiểm tra, Việt Anh chú ý bề mặt, cạnh cửa, độ chắc của cánh, khung bao và dấu hiệu phồng rộp do nước.
      </p>
      <h3>Cửa khách sạn và căn hộ dịch vụ</h3>
      <p>
        Thường đồng bộ kích thước, kiểu dáng, màu sắc – rất thuận lợi để định giá theo lô. Khi nâng cấp phòng, chủ cơ sở có
        thể thanh lý cùng lúc cửa phòng ngủ, cửa vệ sinh, cửa kho, cửa khu nhân viên, cửa phòng chức năng và vách gỗ trang
        trí. Thống kê theo tầng, theo loại phòng sẽ giúp kiểm tra và bàn giao nhanh hơn.
      </p>
      <h3>Cửa văn phòng và tòa nhà</h3>
      <p>
        Gồm cửa phòng làm việc, phòng họp, phòng quản lý, phòng lưu trữ, khu kỹ thuật. Doanh nghiệp nên tách sẵn ba nhóm:
        cửa còn nguyên bộ, cửa thiếu phụ kiện và cửa đã tháo rời.
      </p>
      <h3>Cửa chống cháy có bề mặt hoặc kết cấu gỗ</h3>
      <p>
        Nhóm này được kiểm tra riêng về kết cấu, tem nhãn, hồ sơ kiểm định. <strong>Lưu ý:</strong> không nên mặc định cửa
        chống cháy đã qua sử dụng vẫn đạt yêu cầu để lắp lại – khả năng dùng đúng công năng phải được xác minh theo hồ sơ
        và quy định an toàn của công trình mới.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="cong-trinh">3. Những công trình thường thanh lý cửa gỗ số lượng lớn</h2>
      <h3>Khách sạn, nhà nghỉ, cơ sở lưu trú</h3>
      <p>
        Cải tạo phòng hay nâng cấp toàn bộ hệ cửa tạo ra lượng cửa lớn, kèm cửa vệ sinh, cửa kho và đồ gỗ khác. Nên lập
        danh sách theo tầng, số phòng và tình trạng từng bộ.
      </p>
      <h3>Chung cư và khu căn hộ</h3>
      <p>
        Cửa phát sinh từ nhiều căn hộ, phòng kỹ thuật, khu dịch vụ. Lịch thu gom phải theo giờ làm việc của ban quản lý,
        quy định thang máy và khu tập kết vật tư.
      </p>
      <h3>Văn phòng, tòa nhà thương mại</h3>
      <p>
        Chuyển địa điểm hoặc chia lại mặt bằng thường kéo theo tháo cửa phòng, cửa kho, phòng họp. Thời gian thi công, lối
        vận chuyển và phạm vi tháo dỡ cần chốt trước để không ảnh hưởng hoạt động của tòa nhà.
      </p>
      <h3>Nhà phố, biệt thự cải tạo</h3>
      <p>
        Cửa chính, cửa phòng, cửa ban công, cửa kho được thay đồng loạt. Cửa gỗ tự nhiên còn nguyên nên được kiểm tra riêng,
        tránh tháo phụ kiện hay cắt nhỏ trước khi định giá.
      </p>
      <h3>Công trình tháo dỡ, xây lại</h3>
      <p>
        Cửa gỗ là hạng mục nên thu hồi trước khi xử lý phần kết cấu. Phân loại sớm giúp biết bộ nào còn dùng lại được, bộ
        nào chỉ còn giá trị vật liệu. Nếu cần xử lý cả phần còn lại, Việt Anh nhận luôn{' '}
        <Link href="/thu-mua-xac-nha-xuong">thu mua xác nhà, kho xưởng</Link>.
      </p>

      {/* ============ 4 ============ */}
      <h2 id="gia-thu-mua">4. Giá thu mua cửa gỗ công trình được xác định như thế nào?</h2>
      <p>
        Số lượng lớn không tự động đồng nghĩa với giá cao – từng nhóm cửa vẫn được xem theo chất liệu, kích thước, tình
        trạng và điều kiện tháo dỡ:
      </p>
      <ul>
        <li><strong>Chất liệu:</strong> gỗ tự nhiên hay công nghiệp; với gỗ tự nhiên cần xác định đúng loại gỗ, không chỉ dựa vào màu sơn.</li>
        <li><strong>Kích thước, độ dày:</strong> cửa lớn, kết cấu dày hoặc thiết kế đặc biệt được xem riêng.</li>
        <li><strong>Tình trạng cánh:</strong> nứt, cong vênh, mục, mối mọt, ngấm nước đều làm giảm giá.</li>
        <li><strong>Khung bao, phụ kiện:</strong> nẹp, bản lề, khóa, tay nắm còn đủ hay không.</li>
        <li><strong>Số lượng:</strong> giúp tổ chức nhân công, xe hiệu quả hơn, nhưng giá vẫn theo từng loại cửa.</li>
        <li><strong>Điều kiện tháo dỡ:</strong> nhiều tầng, lối hẹp, làm ngoài giờ, phải dùng thang máy riêng.</li>
        <li><strong>Khả năng tái sử dụng:</strong> cửa đồng bộ, còn nguyên bộ được đánh giá cao hơn cửa chỉ còn vật liệu.</li>
      </ul>
      <Fig file="thu-mua-cua-go-cu-ket-hop-voi-kinh.jpg" w={900} h={915} maxW={520} alt="Cửa gỗ tự nhiên kết hợp kính còn nguyên bộ – được định giá theo khả năng tái sử dụng" />
      <h3>Phân biệt giá cửa nguyên bộ và vật liệu thu hồi</h3>
      <ul>
        <li><strong>Cửa nguyên bộ:</strong> tính theo chất liệu, kích thước, kiểu dáng, khả năng dùng lại.</li>
        <li><strong>Cửa đã tháo rời:</strong> xem mức độ đầy đủ của cánh, khung bao, phụ kiện.</li>
        <li><strong>Cửa hư hỏng:</strong> tính phần gỗ, vật liệu còn tận dụng được.</li>
        <li><strong>Cửa thiếu nhiều bộ phận:</strong> định giá theo giá trị còn lại thực tế.</li>
      </ul>
      <p>
        Vì vậy, đừng gộp tất cả cửa vào một nhóm nếu chất liệu và tình trạng khác nhau – phân loại rõ thì báo giá mới minh
        bạch và có lợi cho bạn.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="quy-trinh">5. Quy trình thu mua cửa gỗ công trình tại TPHCM</h2>
      {[
        ['Tiếp nhận thông tin công trình', 'Bạn cung cấp địa chỉ, loại công trình, số lượng cửa ước tính, thời hạn cần thanh lý và hiện trạng.'],
        ['Phân loại, thống kê cửa', 'Chia cửa theo chất liệu, kích thước, vị trí, số lượng và tình trạng; có sơ đồ mặt bằng hoặc danh sách theo tầng thì gửi kèm.'],
        ['Khảo sát thực tế', 'Việt Anh đến kiểm tra chất liệu, kết cấu, phụ kiện và điều kiện vận chuyển theo quy mô công trình.'],
        ['Thống nhất giá và phạm vi công việc', 'Chốt danh sách cửa thu mua, giá, phương thức thanh toán, phạm vi tháo dỡ, nhân công, phương tiện, thời gian bắt đầu – hoàn thành và trách nhiệm bảo vệ các hạng mục còn lại.'],
        ['Tháo dỡ và thu gom', 'Thực hiện đúng phương án đã thống nhất, không ảnh hưởng kết cấu và các hạng mục khác.'],
        ['Kiểm đếm, bàn giao, thanh toán', 'Hai bên đối chiếu số lượng thực tế với danh sách và thanh toán theo thỏa thuận.'],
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
      <h2 id="phuong-an-rieng">6. Vì sao công trình cần phương án thu mua riêng?</h2>
      <p>
        Thanh lý cửa từ một công trình lớn khác hẳn bán cửa cũ của một gia đình. Không có kế hoạch, việc thu gom dễ làm chậm
        tiến độ thi công và ảnh hưởng hoạt động tòa nhà. Một phương án rõ ràng giúp:
      </p>
      <ul>
        <li>Thu hồi giá trị từ cửa còn dùng được, giảm diện tích lưu kho vật tư cũ.</li>
        <li>Hạn chế tháo dỡ tùy tiện làm hỏng cửa.</li>
        <li>Chủ động lịch nhân công, vận chuyển.</li>
        <li>Tách riêng cửa nguyên bộ và vật liệu hư hỏng, dễ kiểm đếm theo tầng, theo khu.</li>
        <li>Hỗ trợ tiến độ cải tạo và bàn giao mặt bằng.</li>
      </ul>
      <Fig file="thanh-ly-cua-go-cu-1.jpg" w={835} h={1200} maxW={440} alt="Cổng, cửa gỗ tự nhiên khổ lớn cần phương án tháo dỡ và vận chuyển riêng" />
      <p>
        Với chủ đầu tư và nhà thầu, chốt phạm vi công việc ngay từ đầu là điều quan trọng nhất để tránh phát sinh tranh chấp
        về số lượng, chi phí tháo dỡ và trách nhiệm vận chuyển.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="khu-vuc">7. Khu vực tiếp nhận thu mua cửa gỗ công trình tại TPHCM</h2>
      <p>Việt Anh nhận công trình trên toàn TP.HCM và khu vực lân cận, tùy quy mô và số lượng:</p>
      <ul>
        <li><strong>Trung tâm:</strong> Bến Thành, Tân Định, Sài Gòn, Chợ Quán, An Đông.</li>
        <li><strong>Phía Đông:</strong> TP. Thủ Đức, An Khánh, Bình Trưng, Cát Lái và các khu căn hộ.</li>
        <li><strong>Phía Bắc:</strong> Gò Vấp, Quận 12 cũ, Hóc Môn – gần xưởng Việt Anh.</li>
        <li><strong>Phía Tây:</strong> Bình Tân, Tân Tạo, An Lạc, Bình Chánh.</li>
        <li><strong>Phía Nam:</strong> Nhà Bè, Tân Hưng, Tân Mỹ.</li>
        <li><strong>Khu vực khác:</strong> Bình Thạnh, Phú Nhuận, Tân Bình, Tân Phú.</li>
      </ul>
      <p>
        Khi gửi yêu cầu, hãy ghi địa chỉ hiện tại, tên công trình và vị trí tập kết. Với công trình ở Bình Dương cũ, xem thêm{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-tai-binh-duong">dịch vụ thu mua tại Bình Dương</Link> của Việt Anh.
      </p>

      {/* ============ 8 ============ */}
      <h2 id="chuan-bi">8. Chủ đầu tư, nhà thầu cần chuẩn bị gì khi thanh lý cửa gỗ?</h2>
      <ol className="list-decimal pl-6 mb-4 space-y-1">
        <li>Tên công trình và địa chỉ cụ thể.</li>
        <li>Loại công trình: khách sạn, chung cư, văn phòng, nhà phố hay nhà xưởng.</li>
        <li>Tổng số lượng cửa và danh sách theo tầng / khu vực.</li>
        <li>Loại gỗ hoặc chất liệu cửa (nếu đã biết).</li>
        <li>Kích thước và tình trạng hiện tại.</li>
        <li>Ảnh tổng thể và ảnh chi tiết từng nhóm cửa.</li>
        <li>Thời gian dự kiến tháo dỡ, bàn giao mặt bằng.</li>
        <li>Quy định ra vào, vận chuyển, tập kết vật tư của công trình.</li>
      </ol>
      <p>
        Nếu có bản vẽ hoàn công, bảng thống kê cửa hay danh mục vật tư nội thất, gửi kèm sẽ giúp kiểm tra nhanh hơn nhiều.
      </p>

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa gỗ công trình tại TPHCM – Đồ Cũ Việt Anh</h2>
      <p>
        Bạn là chủ đầu tư, nhà thầu, đơn vị cải tạo hay quản lý tòa nhà đang cần thanh lý cửa gỗ số lượng lớn? Gửi số lượng,
        hình ảnh, địa chỉ và thời hạn hoàn thành cho Việt Anh để được lên lịch khảo sát, tháo dỡ và vận chuyển. Nếu chỉ có
        vài bộ cửa gia đình, xem bài <Link href="/thu-mua-cua-go-cu-tai-tphcm">thu mua cửa gỗ cũ tại TPHCM</Link>.
      </p>
      <div className={s.note}>
        <p><strong>THU MUA ĐỒ CŨ VIỆT ANH</strong></p>
        <p>🏗️ Thu mua cửa gỗ công trình, cửa khách sạn, chung cư, văn phòng, cửa gỗ tháo dỡ – gỗ tự nhiên và gỗ công nghiệp.</p>
        <p>📞 Hotline / Zalo: <a href={`tel:${HOTLINE}`}>0988.257.479</a> – Việt Anh</p>
        <p>📍 14 Lê Văn Khương, Xã Đông Thạnh, Huyện Hóc Môn, TP.HCM</p>
        <p>✉️ trinhvanviet1812@gmail.com</p>
        <p>🌐 <Link href="/">thanhlycuacutphcm.com</Link> – <Link href="/lien-he">Trang liên hệ</Link></p>
      </div>
    </ArticleLayout>
  );
}
