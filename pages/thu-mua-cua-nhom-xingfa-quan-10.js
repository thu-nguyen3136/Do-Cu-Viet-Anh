import Link from 'next/link';
import ArticleLayout, { articleStyles as s, ArticleCover } from '../components/ArticleLayout';
import { getArticle } from '../data/serviceCategories';

const IMG = '/image/cua-nhom/thanh-ly-cua-nhom-xingfa-';
const HOTLINE = '0988257479';

const meta = {
  ...getArticle('thu-mua-cua-nhom-xingfa-quan-10'),
  title: 'Thu Mua Cửa Nhôm Xingfa Quận 10 Giá Cao, Tận Nơi | Việt Anh',
  h1: 'Thu Mua Cửa Nhôm Xingfa Quận 10 Giá Cao – Nhận Cả Lô Nhỏ, Phòng Trọ',
  description:
    'Thu mua cửa nhôm Xingfa Quận 10: cửa căn hộ, phòng trọ, quán xá tại Vườn Lài, Hòa Hưng, Diên Hồng. Nhận cả lô nhỏ, báo giá trong ngày.',
  keywords:
    'thu mua cửa nhôm Xingfa quận 10, thu mua cửa nhôm xingfa cũ quận 10, thanh lý cửa nhôm xingfa quận 10, thu mua cửa nhôm kính quận 10, thu mua vách nhôm kính quận 10, thu mua cửa nhôm Xingfa Vườn Lài, thu mua cửa nhôm Xingfa Hòa Hưng, thu mua cửa nhôm Xingfa Diên Hồng',
  coverAlt: 'Thu mua cửa nhôm Xingfa Quận 10 – cửa đi và vách kính khung nhôm Xingfa',
  coverWidth: 1200,
  coverHeight: 900,
  serviceType: 'Thu mua cửa nhôm Xingfa cũ',
  areaServed: 'Quận 10 cũ (Vườn Lài, Hòa Hưng, Diên Hồng), TP.HCM',
};

const toc = [
  { id: 'dich-vu-gom-nhung-loai-nao', label: 'Dịch vụ thu mua cửa nhôm Xingfa Quận 10 gồm những loại nào?' },
  { id: 'nhieu-tinh-trang', label: 'Thu mua cửa nhôm Xingfa cũ với nhiều tình trạng' },
  { id: 'gia-thu-mua', label: 'Giá thu mua cửa nhôm Xingfa Quận 10 được tính như thế nào?' },
  { id: 'yeu-to-anh-huong-gia', label: 'Yếu tố ảnh hưởng đến giá cửa nhôm Xingfa cũ' },
  { id: 'cua-nhom-kinh-vach-kinh', label: 'Thu mua đồ cũ kèm theo khi sửa nhà, phòng trọ' },
  { id: 'tan-noi-quan-10', label: 'Thu mua tận nơi tại Vườn Lài, Hòa Hưng, Diên Hồng' },
  { id: 'quy-trinh', label: 'Quy trình thu mua 5 bước' },
  { id: 'vi-sao-chon-viet-anh', label: 'Vì sao nên bán cửa nhôm cũ cho Việt Anh?' },
  { id: 'lien-he', label: 'Liên hệ báo giá' },
  { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' },
];

const faq = [
  {
    q: 'Việt Anh có thu mua cửa nhôm tại Vườn Lài, Hòa Hưng, Diên Hồng không?',
    a: 'Có. Ba phường thuộc Quận 10 cũ đều được phục vụ thường xuyên, từ Nguyễn Tri Phương, Ba Tháng Hai đến Sư Vạn Hạnh, Tô Hiến Thành.',
  },
  {
    q: 'Chỉ có vài bộ cửa sổ phòng trọ, có thu mua không?',
    a: 'Có. Việt Anh nhận cả lô nhỏ và xếp lịch theo tuyến để đến nhanh; cửa cùng mẫu được tính đồng giá theo bộ.',
  },
  {
    q: 'Chung cư cũ không có thang hàng thì tháo cửa thế nào?',
    a: 'Thợ sẽ mang cửa xuống bằng thang bộ hoặc thang máy theo giờ ban quản lý cho phép, bọc kính cẩn thận để an toàn.',
  },
  {
    q: 'Cửa nhôm đã dùng hơn 10 năm có bán được không?',
    a: 'Được. Nếu khung còn tốt sẽ tính theo bộ; nếu đã xuống cấp sẽ tính theo khối lượng nhôm thu hồi.',
  },
  {
    q: 'Sửa nhà vệ sinh, có mua luôn bồn cầu, lavabo không?',
    a: 'Có. Việt Anh thu mua thiết bị vệ sinh, tủ bếp, cửa sắt, cửa gỗ cùng lúc với cửa nhôm.',
  },
  {
    q: 'Quán ăn thay cửa kính mặt tiền có được tháo ngoài giờ không?',
    a: 'Được. Chúng tôi sắp xếp tháo vào giờ quán nghỉ để không ảnh hưởng việc kinh doanh.',
  },
  {
    q: 'Làm sao để nhận báo giá nhanh?',
    a: 'Chụp ảnh cửa, ghi số lượng và địa chỉ, gửi Zalo 0988.257.479 – Việt Anh báo giá trong ngày.',
  },
];

const related = [
  { href: '/thu-mua-cua-cu', title: 'Thu Mua Cửa Cũ (tất cả)' },
  { href: '/thu-mua-cua-nhom', title: 'Thu Mua Cửa Nhôm Xingfa' },
  { href: '/thu-mua-cua-nhom-xingfa-tai-binh-duong', title: 'Thu Mua Cửa Nhôm Xingfa Tại Bình Dương' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-1', title: 'Thu Mua Cửa Nhôm Xingfa Quận 1' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-2', title: 'Thu Mua Cửa Nhôm Xingfa Quận 2' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-3', title: 'Thu Mua Cửa Nhôm Xingfa Quận 3' },
  { href: '/thu-mua-cua-nhom-xingfa-quan-5', title: 'Thu Mua Cửa Nhôm Xingfa Quận 5' },
  { href: '/thu-mua-cua-cu-gia-cao', title: 'Thu Mua Cửa Cũ Giá Cao' },
  { href: '/thu-mua-cua-sat', title: 'Thu Mua Cửa Sắt Cũ' },
];

function Fig({ n, w, h, alt, maxW }) {
  return (
    <figure style={maxW ? { maxWidth: maxW, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
      <img src={`${IMG}${n}.jpg`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{alt}</figcaption>
    </figure>
  );
}

export default function ThuMuaCuaNhomXingfaQuan10() {
  return (
    <ArticleLayout meta={meta} toc={toc} faq={faq} related={related}>
      <p>
        Quận 10 cũ có mật độ dân cư thuộc hàng cao nhất TP.HCM: chung cư cũ, căn hộ dịch vụ, nhà trọ sinh viên quanh các
        trường đại học, quán ăn và cửa hàng dọc Ba Tháng Hai, Sư Vạn Hạnh. Công trình nhỏ, sửa chữa liên tục nên lượng cửa
        nhôm cũ thải ra rất nhiều. Bạn đang tìm nơi <strong>thu mua cửa nhôm Xingfa Quận 10</strong> uy tín? Việt Anh nhận
        mua cả khi bạn chỉ có vài bộ cửa.
      </p>
      <p>
        <strong>Thu Mua Đồ Cũ Việt Anh</strong> thu mua cửa nhôm Xingfa, cửa sổ, cửa lùa ban công, vách kính và cửa nhôm
        kính quán xá tại ba phường Vườn Lài, Hòa Hưng, Diên Hồng. Chúng tôi gom lịch theo tuyến nên đến nhanh, giá rõ ràng
        ngay cả với lô nhỏ – nằm trong dịch vụ <Link href="/thu-mua-cua-cu">thu mua cửa cũ</Link> hơn 15 năm của Việt Anh.
      </p>

      <div className={s.note}>
        <p>
          🔧 <strong>Chủ nhà trọ, căn hộ cho thuê đang sửa phòng?</strong> Gửi ảnh cửa qua Zalo{' '}
          <a href={`tel:${HOTLINE}`}>0988.257.479</a> – lô nhỏ vẫn được báo giá trong ngày.
        </p>
      </div>

      <ArticleCover meta={meta} />

      {/* ============ 1 ============ */}
      <h2 id="dich-vu-gom-nhung-loai-nao">1. Dịch vụ thu mua cửa nhôm Xingfa Quận 10 gồm những loại nào?</h2>
      <p>Các loại cửa Việt Anh thu mua nhiều nhất ở Quận 10:</p>
      <ul>
        <li><strong>Cửa lùa ban công, lô gia</strong> của căn hộ chung cư.</li>
        <li>Cửa sổ nhôm kính phòng trọ, căn hộ dịch vụ (số lượng nhiều, cùng kích thước).</li>
        <li>Cửa đi nhôm Xingfa 1 – 2 cánh của nhà ống.</li>
        <li>Cửa kính mặt tiền quán ăn, quán cà phê, tiệm điện thoại.</li>
        <li>Cửa nhà vệ sinh nhôm kính, vách tắm.</li>
        <li>Cửa xếp trượt ngăn phòng khách – bếp.</li>
      </ul>
      <p>
        Cửa nhôm Việt Pháp, PMA, PMI, nhôm hệ 700 – 1000 cũng được nhận. Xem thêm{' '}
        <Link href="/thu-mua-cua-nhom">thu mua cửa nhôm Xingfa</Link>.
      </p>

      {/* ============ 2 ============ */}
      <h2 id="nhieu-tinh-trang">2. Thu mua cửa nhôm Xingfa cũ tại Quận 10 với nhiều tình trạng</h2>
      <p>
        Có bộ cửa còn nguyên vẹn, tháo ra là dùng lại được; có bộ đã xuống cấp, vỡ kính, thiếu phụ kiện nhưng vẫn còn giá
        trị vật liệu. Việt Anh tiếp nhận tất cả các trường hợp:
      </p>
      <h3>Cửa nhôm Xingfa còn nguyên bộ</h3>
      <p>
        Cửa đủ khung bao, cánh, kính và phụ kiện tái sử dụng tốt nhất. Chúng tôi kiểm tra độ nguyên vẹn khung nhôm, tình
        trạng kính, bản lề, khóa và khả năng đóng mở.
      </p>
      <h3>Cửa nhôm Xingfa tại nhà phố</h3>
      <p>
        Nhà phố thường có cửa mặt tiền, cửa đi, cửa ban công, cửa sổ và cửa ngăn phòng bằng nhôm kính. Khi sửa chữa hay thay
        mới, các bộ cửa cũ được khảo sát để thu mua nguyên bộ hoặc theo vật liệu.
      </p>
      <h3>Cửa nhôm kính tại căn hộ, chung cư</h3>
      <p>
        Cửa nhôm kính căn hộ được thanh lý khi cải tạo nội thất hoặc nâng cấp hệ cửa. Với chung cư, Việt Anh tuân thủ quy
        định ban quản lý về giờ thi công, thang máy và lối vận chuyển.
      </p>
      <h3>Cửa nhôm Xingfa tại văn phòng, cửa hàng</h3>
      <p>
        Văn phòng, mặt bằng kinh doanh dùng nhiều cửa kính, vách nhôm kính và cửa ra vào. Khi chuyển địa điểm hay cải tạo,
        bạn có thể thanh lý nhiều hạng mục cùng lúc – chúng tôi khảo sát số lượng, kích thước và phương án tháo dỡ phù hợp.
      </p>
      <h3>Cửa nhôm Xingfa bị hư hỏng hoặc đã tháo rời</h3>
      <p>
        Cửa vỡ kính, thiếu khóa, hỏng bản lề, xệ cánh, cong vênh vẫn được khảo sát theo phần khung, kính và phụ kiện còn tận
        dụng. Cửa đã tháo rời chỉ cần gửi ảnh và số lượng; thanh nhôm rời định giá theo chủng loại, khối lượng, độ dày và
        chất lượng vật liệu.
      </p>

      {/* ============ 3 ============ */}
      <h2 id="gia-thu-mua">3. Giá thu mua cửa nhôm Xingfa Quận 10 được tính như thế nào?</h2>
      <p>
        Ở Quận 10, nhiều khách thanh lý số lượng nhỏ hoặc cửa đã dùng lâu năm. Vì vậy Việt Anh trả giá theo cách dễ hiểu
        nhất cho từng trường hợp:
      </p>
      <h3>Cửa phòng trọ, căn hộ cùng mẫu</h3>
      <p>
        Nhiều bộ cửa sổ, cửa đi cùng kích thước được tính <strong>đồng giá theo bộ</strong>, giúp chủ nhà dễ tính toán và
        thường được giá tốt hơn bán lẻ.
      </p>
      <h3>Cửa lẻ, mỗi bộ một kiểu</h3>
      <p>
        Xem riêng từng bộ: khung còn thẳng, kính nguyên thì tính theo bộ; khung đã cũ, oxy hóa, cong vênh thì tính theo
        khối lượng nhôm.
      </p>
      <Fig n={5} w={900} h={1200} maxW={480} alt="Cửa nhôm Xingfa cũ nhiều kích thước được tập kết, phân loại để định giá" />
      <h3>Những điều chủ nhà hay thắc mắc</h3>
      <ul>
        <li><strong>Kính có tính tiền không?</strong> Kính nguyên, tháo được an toàn sẽ cộng vào giá bộ cửa.</li>
        <li><strong>Cửa đã cũ 10 năm có bán được không?</strong> Được, nhôm vẫn có giá trị thu hồi.</li>
        <li><strong>Có trừ tiền vận chuyển không?</strong> Việt Anh báo rõ trước khi chốt, không phát sinh sau.</li>
      </ul>

      {/* ============ 4 ============ */}
      <h2 id="yeu-to-anh-huong-gia">4. Những yếu tố ảnh hưởng đến giá thu mua cửa nhôm Xingfa cũ</h2>
      <h3>Hệ nhôm và nguồn gốc sản phẩm</h3>
      <p>Xác định đúng hệ nhôm, thông số và tình trạng sản phẩm giúp đánh giá chính xác khả năng tái sử dụng.</p>
      <h3>Tình trạng khung nhôm</h3>
      <p>Khung thẳng, không móp méo, không cong vênh và lớp sơn còn tốt sẽ có lợi thế khi định giá.</p>
      <h3>Chất lượng kính và phụ kiện</h3>
      <p>
        Kính nguyên vẹn, không nứt vỡ hay sứt góc; khóa, bản lề, tay nắm, gioăng cao su và ray trượt còn tốt giúp bộ cửa
        được giá cao hơn.
      </p>
      <h3>Kích thước và số lượng cửa</h3>
      <p>Nhiều bộ cửa đồng bộ, kích thước tương đồng sẽ thuận lợi hơn khi phân loại, tháo dỡ và vận chuyển.</p>
      <h3>Điều kiện vận chuyển tại công trình</h3>
      <p>
        Nhà phố trong hẻm, căn hộ cao tầng, văn phòng hay mặt bằng có lối vận chuyển hạn chế – rất phổ biến tại Quận 10 –
        cần phương án thu gom riêng. Bạn nên báo trước địa chỉ, tầng lắp đặt và điều kiện vận chuyển để được tư vấn sát hơn.
      </p>

      {/* ============ 5 ============ */}
      <h2 id="cua-nhom-kinh-vach-kinh">5. Thu mua đồ cũ kèm theo khi sửa nhà, sửa phòng trọ</h2>
      <p>
        Sửa chữa ở Quận 10 thường là cải tạo từng phòng, từng tầng. Ngoài cửa nhôm, Việt Anh có thể thu mua luôn những thứ
        bạn muốn bỏ:
      </p>
      <ul>
        <li>Cửa sắt, khung bông gió, lan can sắt – xem <Link href="/thu-mua-cua-sat">thu mua cửa sắt cũ</Link>.</li>
        <li>Cửa gỗ phòng ngủ – xem <Link href="/thu-mua-cua-go">thu mua cửa gỗ cũ</Link>.</li>
        <li>Cửa cuốn, cửa kéo tầng trệt – xem <Link href="/thu-mua-cua-cuon">thu mua cửa cuốn cũ</Link>.</li>
        <li>Bồn cầu, lavabo khi sửa nhà vệ sinh – xem <Link href="/thu-mua-thiet-bi-ve-sinh">thu mua thiết bị vệ sinh cũ</Link>.</li>
        <li>Tủ bếp cũ – xem <Link href="/thu-mua-tu-bep">thu mua tủ bếp cũ</Link>.</li>
      </ul>
      <p>
        Bán chung một lần giúp phòng trọ, căn hộ của bạn nhanh trống để thợ vào thi công, không phải thuê thêm người dọn.
      </p>

      {/* ============ 6 ============ */}
      <h2 id="tan-noi-quan-10">6. Thu mua cửa nhôm Xingfa tận nơi tại Quận 10 cũ</h2>
      <p>
        Việt Anh nhận thu mua tại toàn bộ địa bàn Quận 10 trước đây, nay thuộc ba phường <strong>Vườn Lài, Hòa Hưng và Diên
        Hồng</strong>, TP.HCM.
      </p>
      <h3>Phường Vườn Lài</h3>
      <p>
        Nhiều nhà phố, cửa hàng, công trình dân dụng và mặt bằng kinh doanh. Chúng tôi thu mua cửa mặt tiền, cửa đi, cửa sổ
        và vách nhôm kính khi thay mới – thường xuyên phục vụ quanh Nguyễn Tri Phương, Ngô Gia Tự, Ba Tháng Hai, Hòa Hảo.
      </p>
      <h3>Phường Hòa Hưng</h3>
      <p>
        Nhu cầu thanh lý đến từ nhà phố, văn phòng, cửa hàng và công trình đang sửa chữa. Việt Anh thu mua cửa Xingfa nguyên
        bộ, cửa tháo rời và vách nhôm kính dọc Cách Mạng Tháng Tám, Bắc Hải, Tô Hiến Thành, Lý Thường Kiệt.
      </p>
      <Fig n={3} w={512} h={474} maxW={512} alt="Thu mua cửa nhôm Xingfa 4 cánh mặt tiền nhà phố Quận 10" />
      <h3>Phường Diên Hồng</h3>
      <p>
        Các công trình nhà ở, cửa hàng và mặt bằng kinh doanh cần thay mới hệ cửa. Chúng tôi khảo sát cửa nhôm Xingfa, cửa
        nhôm kính và vách kính theo số lượng, điều kiện công trình quanh Sư Vạn Hạnh, Thành Thái, Ba Tháng Hai.
      </p>
      <p>
        Ngoài Quận 10, Việt Anh nhận <Link href="/thu-mua-cua-cu-gia-cao">thu mua cửa cũ giá cao</Link> khắp TP.HCM, như{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-3">thu mua cửa nhôm Xingfa Quận 3</Link>,{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-5">Quận 5</Link>,{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-1">Quận 1</Link> và{' '}
        <Link href="/thu-mua-cua-nhom-xingfa-quan-2">Quận 2</Link>.
      </p>

      {/* ============ 7 ============ */}
      <h2 id="quy-trinh">7. Quy trình thu mua cửa nhôm Xingfa tại Quận 10</h2>
      {[
        ['Chụp ảnh, nhắn Zalo', 'Gửi ảnh cửa và số lượng tới 0988.257.479; với chung cư nhớ ghi tên chung cư, tầng.'],
        ['Nhận giá trong ngày', 'Việt Anh báo giá qua tin nhắn; lô nhỏ thường chốt luôn mà không cần khảo sát.'],
        ['Hẹn lịch theo tuyến', 'Chúng tôi xếp lịch ghép với các điểm gần đó để đến nhanh, kể cả khi bạn chỉ có vài bộ cửa.'],
        ['Tháo và mang đi', 'Thợ tháo cửa, bọc kính, mang xuống tầng; chung cư sẽ làm đúng giờ và thang ban quản lý cho phép.'],
        ['Nhận tiền ngay', 'Thanh toán tại chỗ, dọn sạch ốc vít, vữa vụn quanh khung cửa.'],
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
      <h2 id="vi-sao-chon-viet-anh">8. Vì sao nên bán cửa nhôm cũ cho Việt Anh ở Quận 10?</h2>
      <ul>
        <li><strong>Nhận cả lô nhỏ:</strong> vài bộ cửa sổ phòng trọ vẫn được đến tận nơi.</li>
        <li><strong>Đồng giá cho cửa cùng mẫu:</strong> chủ nhà trọ, căn hộ dịch vụ dễ tính toán.</li>
        <li><strong>Quen chung cư cũ:</strong> thang bộ, thang máy nhỏ, hành lang hẹp đều xử lý được.</li>
        <li><strong>Mua kèm đồ cũ khác:</strong> thiết bị vệ sinh, tủ bếp, cửa sắt khi sửa nhà.</li>
        <li><strong>Đến nhanh:</strong> xếp lịch theo tuyến, thường có mặt trong ngày.</li>
      </ul>
      <Fig n={20} w={1200} h={900} alt="Việt Anh thu mua vách kính, cửa nhôm Xingfa công trình số lượng lớn" />

      {/* ============ 9 ============ */}
      <h2 id="lien-he">9. Liên hệ thu mua cửa nhôm Xingfa Quận 10</h2>
      <p>Nhắn cho Việt Anh những thông tin sau để nhận giá nhanh nhất:</p>
      <ul>
        <li>Ảnh các bộ cửa (mỗi loại một ảnh là đủ).</li>
        <li>Số lượng từng loại, có cùng kích thước hay không.</li>
        <li>Địa chỉ, tên chung cư và tầng (nếu có).</li>
        <li>Những đồ cũ khác muốn bán kèm.</li>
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
