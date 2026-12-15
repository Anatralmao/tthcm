/* =========================================================================
   NỘI DUNG SỐ BÁO — BẠN CHỈ CẦN SỬA FILE NÀY
   -------------------------------------------------------------------------
   • Ô nào để trống ('') sẽ hiện ô gợi ý "✎ Điền ..." trên trang web.
   • Đoạn văn dài: viết trong dấu `...` (backtick), cách đoạn bằng 1 dòng trống.
   • Có thể dùng thẻ HTML đơn giản như <b>, <i>, <br>, <a href="...">.
   ========================================================================= */

window.NOI_DUNG = {
  /* ---------- Thông tin số báo ---------- */
  issue: {
    number: '01',               // Số báo
    place: 'Hà Nội',            // Nơi "phát hành"
    tagline: 'Chuyên san học tập'
  },

  /* ---------- Thông tin sinh viên ---------- */
  student: {
    name: '',        // Họ và tên
    id: '',          // Mã sinh viên
    class: '',       // Lớp tín chỉ / lớp hành chính
    school: '',      // Trường
    lecturer: '',    // Giảng viên hướng dẫn
    semester: '',    // Học kỳ, năm học
    avatar: ''       // Đường dẫn ảnh, ví dụ: 'assets/images/avatar.jpg'
  },

  /* ---------- Lời mở đầu ---------- */
  // Bài xã luận ở trang nhất
  intro: ``,

  /* ---------- 6 chương của học phần ----------
     summary  : Tóm tắt kiến thức
     essay    : Bài thu hoạch / bài tập
     practice : Liên hệ thực tiễn & bản thân                                */
  chapters: [
    {
      num: 'I',
      title: 'Khái niệm, đối tượng, phương pháp nghiên cứu và ý nghĩa học tập môn Tư tưởng Hồ Chí Minh',
      desc: 'Làm rõ khái niệm tư tưởng Hồ Chí Minh, đối tượng, nhiệm vụ, phương pháp luận nghiên cứu và ý nghĩa của việc học tập môn học đối với sinh viên.',
      summary: ``,
      essay: ``,
      practice: ``
    },
    {
      num: 'II',
      title: 'Cơ sở, quá trình hình thành và phát triển tư tưởng Hồ Chí Minh',
      desc: 'Cơ sở thực tiễn, cơ sở lý luận và nhân tố chủ quan; các thời kỳ hình thành, phát triển và giá trị của tư tưởng Hồ Chí Minh.',
      summary: ``,
      essay: ``,
      practice: ``
    },
    {
      num: 'III',
      title: 'Tư tưởng Hồ Chí Minh về độc lập dân tộc và chủ nghĩa xã hội',
      desc: 'Vấn đề độc lập dân tộc, chủ nghĩa xã hội và con đường quá độ lên chủ nghĩa xã hội ở Việt Nam; mối quan hệ biện chứng giữa hai vấn đề.',
      summary: ``,
      essay: ``,
      practice: ``
    },
    {
      num: 'IV',
      title: 'Tư tưởng Hồ Chí Minh về Đảng Cộng sản Việt Nam và Nhà nước của nhân dân, do nhân dân, vì nhân dân',
      desc: 'Vai trò, bản chất và nguyên tắc xây dựng Đảng trong sạch, vững mạnh; xây dựng Nhà nước dân chủ, pháp quyền, trong sạch, vững mạnh.',
      summary: ``,
      essay: ``,
      practice: ``
    },
    {
      num: 'V',
      title: 'Tư tưởng Hồ Chí Minh về đại đoàn kết toàn dân tộc và đoàn kết quốc tế',
      desc: 'Vai trò, lực lượng, điều kiện và hình thức của khối đại đoàn kết toàn dân tộc; đoàn kết quốc tế và sự vận dụng trong giai đoạn hiện nay.',
      summary: ``,
      essay: ``,
      practice: ``
    },
    {
      num: 'VI',
      title: 'Tư tưởng Hồ Chí Minh về văn hóa, đạo đức, con người',
      desc: 'Quan điểm về văn hóa, chuẩn mực đạo đức cách mạng, chiến lược “trồng người” và sự vận dụng trong xây dựng con người Việt Nam hiện nay.',
      summary: ``,
      essay: ``,
      practice: ``
    }
  ],

  /* ---------- Dòng thời gian ---------- */
  timeline: [
    { year: '1890', date: '19/5/1890', title: 'Ra đời tại quê hương Nam Đàn', text: 'Sinh ra tại làng Hoàng Trù, lớn lên ở làng Kim Liên (làng Sen), huyện Nam Đàn, tỉnh Nghệ An, trong một gia đình nhà nho yêu nước.' },
    { year: '1911', date: '5/6/1911', title: 'Ra đi tìm đường cứu nước', text: 'Từ bến Nhà Rồng (Sài Gòn), người thanh niên Nguyễn Tất Thành lên tàu sang phương Tây, bắt đầu hành trình 30 năm bôn ba.' },
    { year: '1919', date: '6/1919', title: 'Bản yêu sách của nhân dân An Nam', text: 'Lấy tên Nguyễn Ái Quốc, gửi bản yêu sách 8 điểm tới Hội nghị Versailles, đòi các quyền tự do, dân chủ cho nhân dân Việt Nam.' },
    { year: '1920', date: '7/1920 – 12/1920', title: 'Tìm thấy con đường cứu nước', text: 'Đọc Sơ thảo luận cương của Lênin về vấn đề dân tộc và thuộc địa; tại Đại hội Tours, tham gia sáng lập Đảng Cộng sản Pháp.' },
    { year: '1925', date: '6/1925', title: 'Hội Việt Nam Cách mạng Thanh niên', text: 'Thành lập Hội tại Quảng Châu (Trung Quốc), đào tạo cán bộ; bài giảng được tập hợp thành tác phẩm “Đường Kách mệnh” (1927).' },
    { year: '1930', date: 'Đầu năm 1930', title: 'Thành lập Đảng Cộng sản Việt Nam', text: 'Chủ trì Hội nghị hợp nhất các tổ chức cộng sản tại Hương Cảng; ngày 3/2 trở thành ngày kỷ niệm thành lập Đảng.' },
    { year: '1941', date: '28/1/1941', title: 'Trở về Tổ quốc', text: 'Về nước tại Pác Bó (Cao Bằng), trực tiếp lãnh đạo cách mạng; tháng 5/1941 thành lập Mặt trận Việt Minh.' },
    { year: '1945', date: '2/9/1945', title: 'Tuyên ngôn Độc lập', text: 'Tại Quảng trường Ba Đình, đọc bản Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa.' },
    { year: '1946', date: '19/12/1946', title: 'Lời kêu gọi toàn quốc kháng chiến', text: '“Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”' },
    { year: '1966', date: '17/7/1966', title: '“Không có gì quý hơn độc lập, tự do”', text: 'Lời kêu gọi đồng bào và chiến sĩ cả nước, trở thành chân lý của thời đại và nguồn sức mạnh của dân tộc.' },
    { year: '1969', date: '2/9/1969', title: 'Để lại bản Di chúc thiêng liêng', text: 'Người qua đời tại Hà Nội, để lại cho toàn Đảng, toàn dân bản Di chúc và di sản tư tưởng vô giá.' }
  ],

  /* ---------- Lời dạy ---------- */
  quotes: [
    { text: 'Không có gì quý hơn độc lập, tự do.', source: 'Lời kêu gọi đồng bào và chiến sĩ cả nước, 17/7/1966' },
    { text: 'Nước Việt Nam là một, dân tộc Việt Nam là một. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi.', source: 'Thư gửi đồng bào Nam Bộ, 1946' },
    { text: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.', source: 'Phát biểu tại Đại hội Mặt trận Tổ quốc Việt Nam' },
    { text: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.', source: 'Bài nói tại lớp học chính trị của giáo viên, 9/1958' },
    { text: 'Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.', source: 'Thư gửi các học sinh, 9/1945' }
  ],

  /* ---------- Phóng sự ảnh: dự án / hoạt động ----------
     image: ảnh (tùy chọn) · link: đường dẫn slide/video (tùy chọn) · credit: nguồn ảnh */
  projects: [
    { title: 'Thuyết trình nhóm', type: 'Slide', desc: '', image: '', link: '', credit: '' },
    { title: 'Video / Phóng sự', type: 'Video', desc: '', image: '', link: '', credit: '' },
    { title: 'Hoạt động trải nghiệm', type: 'Hình ảnh', desc: '', image: '', link: '', credit: '' }
  ],

  /* ---------- Suy ngẫm cá nhân ---------- */
  reflection: {
    text: ``,
    lessons: ['', '', '']   // 3 bài học rút ra
  },

  /* ---------- Tài liệu tham khảo ---------- */
  references: [
    'Bộ Giáo dục và Đào tạo (2021), <i>Giáo trình Tư tưởng Hồ Chí Minh</i> (Dành cho bậc đại học hệ không chuyên lý luận chính trị), NXB Chính trị quốc gia Sự thật, Hà Nội.',
    'Hồ Chí Minh (2011), <i>Toàn tập</i>, 15 tập, NXB Chính trị quốc gia Sự thật, Hà Nội.',
    'Bảo tàng Hồ Chí Minh — <a href="https://baotanghochiminh.vn" target="_blank" rel="noopener">baotanghochiminh.vn</a>',
    'Báo điện tử Đảng Cộng sản Việt Nam — <a href="https://dangcongsan.vn" target="_blank" rel="noopener">dangcongsan.vn</a>'
  ]
};
