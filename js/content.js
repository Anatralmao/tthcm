/* =========================================================================
   NỘI DUNG SỐ BÁO — sửa nội dung tại đây, không cần đụng tới main.js
   -------------------------------------------------------------------------
   • Ảnh: đặt file đúng tên vào thư mục assets/images/ là trang tự hiện ảnh.
     Chưa có file thì trang hiện khung gợi ý (tên file + nội dung ảnh nên dùng).
   • Có thể dùng thẻ HTML đơn giản như <b>, <i>, <br>.
   ========================================================================= */

window.NOI_DUNG = {
  issue: {
    number: '01',
    place: 'Hà Nội',
    tagline: 'Chuyên san học tập',
    theme: 'Tư tưởng kinh tế Hồ Chí Minh'
  },

  author: { group: 'Nhóm 4', class: 'TRI104(2627-HK1)GD2.4' },

  /* ---------------- TRANG NHẤT ---------------- */
  figures: [
    { value: 514, dec: 0, suffix: ' tỷ USD', label: 'quy mô GDP 2025' },
    { value: 8.02, dec: 2, suffix: '%', label: 'tăng trưởng GDP 2025' },
    { value: 32, dec: 0, suffix: '', label: 'vị trí thế giới (năm 2020: 37)' },
    { value: 2045, dec: 0, suffix: '', label: 'mốc nước phát triển, thu nhập cao' }
  ],

  editorial: {
    kicker: 'Xã luận',
    title: 'Phát triển kinh tế để dân no ấm: tư tưởng của Bác nhìn từ năm 2026',
    deck: 'Chính sách của Đảng và Chính phủ là phải hết sức chăm nom đến đời sống của nhân dân — mục tiêu cuối cùng của kinh tế không phải của cải, mà là hạnh phúc của người dân.',
    body: [
      'Khi nhắc đến Chủ tịch Hồ Chí Minh, ta thường nghĩ đến vị lãnh tụ giải phóng dân tộc. Nhưng bên cạnh chính trị, văn hóa, xã hội, Người còn để lại những quan điểm sâu sắc về phát triển kinh tế: kinh tế không chỉ tạo của cải hay làm đất nước giàu mạnh, mà phải nâng cao đời sống và đem lại hạnh phúc cho nhân dân.',
      'Chuyên san này trình bày 5 luận điểm kinh tế cốt lõi, đối chiếu từng luận điểm với thành tựu và hạn chế của kinh tế Việt Nam 2025–2026, rồi đề xuất 4 nhóm giải pháp bám sát tư tưởng của Người.'
    ],
    caption: '“Nếu dân đói, Đảng và Chính phủ có lỗi.”',
    image: 'assets/images/trang-nhat.jpg',
    hint: 'Chủ tịch Hồ Chí Minh thăm hỏi bà con nông dân trên cánh đồng lúa'
  },

  sideQuote: '“Tăng gia là tay phải của hạnh phúc, tiết kiệm là tay trái của hạnh phúc.”',

  ticker: [
    '“Nếu dân đói, Đảng và Chính phủ có lỗi; nếu dân rét là Đảng và Chính phủ có lỗi.”',
    '“Nền kinh tế xã hội chủ nghĩa có hai chân là công nghiệp và nông nghiệp… hai chân không đều nhau, không thể bước mạnh được.”',
    '“Nông dân ta giàu thì nước ta giàu. Nông nghiệp ta thịnh thì nước ta thịnh.”',
    '“Tăng gia là tay phải của hạnh phúc, tiết kiệm là tay trái của hạnh phúc.”',
    '“Lãng phí tuy không lấy của công đút túi, song kết quả cũng rất tai hại cho nhân dân, cho Chính phủ.”',
    '“Công tư đều lợi, chủ thợ đều lợi, công nông giúp nhau, lưu thông trong ngoài.”'
  ],

  /* ---------------- CỘI NGUỒN ---------------- */
  origins: {
    context: {
      title: 'Bối cảnh 1945–1954',
      stats: [
        { value: '> 90%', label: 'dân số không biết chữ' },
        { value: '1,2 triệu đồng', label: 'trong kho bạc, hơn một nửa là tiền rách' },
        { value: '≈ 50%', label: 'ruộng đất bỏ hoang' }
      ],
      text: 'Sau hơn 80 năm thuộc địa, hơn 90% dân số không biết chữ; kho bạc chỉ có khoảng 1,2 triệu đồng (hơn một nửa là tiền rách); khoảng 50% ruộng đất bỏ hoang. Sau 1954, miền Bắc vừa khôi phục kinh tế vừa làm hậu phương cho miền Nam.',
      image: 'assets/images/boi-canh-1945.jpg',
      hint: 'Nạn đói năm Ất Dậu 1945 (ảnh: Võ An Ninh)'
    },
    theory: [
      { title: 'Chủ nghĩa Mác – Lênin', text: 'Quan hệ sản xuất phù hợp với lực lượng sản xuất; kế thừa Chính sách kinh tế mới (NEP) của Lênin.' },
      { title: 'Truyền thống dân tộc', text: 'Cần cù, tiết kiệm, tương thân tương ái.' },
      { title: 'Tinh hoa nhân loại', text: '“Dân vi bản” của phương Đông kết hợp tư duy quản lý khoa học, hiện đại của phương Tây.' }
    ],
    selective: 'Bác học kinh nghiệm Liên Xô, Trung Quốc: lấy thành tựu công nghiệp hóa nhưng tỉnh táo nhận ra hạn chế của kế hoạch hóa tập trung để không rập khuôn, máy móc.'
  },

  /* ---------------- NĂM LUẬN ĐIỂM ----------------
     wins / limits: [nhãn, nội dung]                                        */
  points: [
    {
      num: 'I',
      title: 'Phát triển kinh tế là nhiệm vụ quan trọng nhất trong thời kỳ quá độ',
      card: 'Xây dựng nền tảng vật chất – kỹ thuật là nhiệm vụ chủ chốt, lâu dài.',
      quote: '“Nhiệm vụ quan trọng nhất của chúng ta là phải xây dựng nền tảng vật chất và kỹ thuật của chủ nghĩa xã hội… xây dựng là nhiệm vụ chủ chốt và lâu dài.”',
      image: 'assets/images/luan-diem-1.jpg',
      hint: 'Công nhân trong nhà máy thời kỳ xây dựng công nghiệp ở miền Bắc',
      knowledge: [
        'Nước ta đi lên chủ nghĩa xã hội từ nông nghiệp lạc hậu, không qua giai đoạn tư bản chủ nghĩa nên chưa có cơ sở vật chất – kỹ thuật hiện đại: giải phóng và phát triển lực lượng sản xuất là yêu cầu sống còn.',
        'Cải tạo nền kinh tế cũ chỉ là bước mở đường; xây dựng nền kinh tế mới mới là nhiệm vụ trung tâm, đòi hỏi công nghiệp hóa, đưa máy móc vào cả công nghiệp lẫn nông nghiệp.',
        'Mục tiêu nhân văn: nhân dân đủ ăn, đủ mặc, ai nấy được đi học, ốm đau có thuốc, già không lao động được thì nghỉ.'
      ],
      stories: [],
      wins: [
        ['Quy mô', 'GDP 514 tỷ USD, gấp 1,48 lần năm 2020; GDP/người 5.026 USD'],
        ['Nhà ở', 'Xóa xong nhà tạm, nhà dột nát (334.234 căn), sớm hơn kế hoạch 5 năm 4 tháng'],
        ['Công nghiệp', 'Chỉ số sản xuất công nghiệp tăng 9,2%, cao nhất từ 2019'],
        ['Kinh tế số', '14,02% GDP (2021: 12,87%)'],
        ['Đổi mới sáng tạo', 'Hạng 44/139 (GII 2025), thứ 3 ASEAN']
      ],
      limits: [
        ['Năng suất', '9.809 USD/lao động; thấp hơn nhiều so với Singapore, Malaysia, Thái Lan'],
        ['Nhân lực', 'Chỉ 29,2% lao động có bằng, chứng chỉ'],
        ['R&D', 'Khoảng 0,41% GDP; mục tiêu 2% vào năm 2030'],
        ['Doanh nghiệp', 'Tỷ lệ doanh nghiệp đổi mới sáng tạo 34,6%, giảm 4,2 điểm phần trăm']
      ],
      verdict: 'Thành tựu về quy mô và thu nhập rõ rệt, nhưng nền tảng Bác đặt lên hàng đầu (khoa học, công nghệ, nhân lực) vẫn là khâu yếu nhất: tăng trưởng nhanh về lượng chưa đi cùng bước nhảy về chất.'
    },
    {
      num: 'II',
      title: 'Cơ cấu kinh tế hợp lý: nền kinh tế có “hai chân” công nghiệp và nông nghiệp',
      card: 'Phát triển cân đối công – nông, củng cố liên minh công – nông.',
      quote: '“Nền kinh tế xã hội chủ nghĩa có hai chân là công nghiệp và nông nghiệp… hai chân không đều nhau, không thể bước mạnh được.”',
      image: 'assets/images/luan-diem-2.jpg',
      hint: 'Nông dân cấy lúa trên đồng ruộng',
      knowledge: [
        'Cơ cấu hợp lý gồm cơ cấu ngành, thành phần kinh tế và vùng lãnh thổ; công nghiệp và nông nghiệp là hai ngành sản xuất vật chất làm xương sống.',
        'Không rập khuôn việc ưu tiên công nghiệp nặng bằng mọi giá: nông nghiệp là mặt trận hàng đầu (lương thực, nguyên liệu, xuất khẩu tích lũy vốn, thị trường cho công nghiệp).',
        'Công nghiệp giữ vai trò chủ đạo, trang bị máy móc, phân bón, điện lực cho nông thôn; hai ngành tác động qua lại củng cố khối liên minh công – nông.'
      ],
      stories: [],
      wins: [
        ['Chế biến, chế tạo', 'Giá trị tăng thêm tăng 9,97%, cao nhất 2019–2025'],
        ['Xuất khẩu', '475,04 tỷ USD (2025), tăng 17,0%'],
        ['Lương thực', 'Sản lượng lúa 43,54 triệu tấn, cao nhất 4 năm'],
        ['Nông, lâm, thủy sản', 'Xuất khẩu kỷ lục trên 70 tỷ USD (2025)'],
        ['Hạ tầng nông thôn', '99,71% số xã có đường ô tô tới trụ sở UBND huyện']
      ],
      limits: [
        ['Phụ thuộc FDI', 'Khu vực FDI chiếm 79,8% kim ngạch xuất khẩu (5T/2026)'],
        ['Nội địa hóa', 'Khoảng 36,6%; công nghiệp hỗ trợ phát triển chậm'],
        ['Năng suất nông nghiệp', '111,3 triệu đồng/lao động, khoảng 45% bình quân toàn nền kinh tế'],
        ['Lao động', '51,93% lao động nông thôn làm nông, lâm, thủy sản'],
        ['Thị trường', 'Gạo xuất khẩu 7,9 triệu tấn nhưng kim ngạch giảm 29,1%']
      ],
      verdict: 'Hai chân cùng tăng nhưng bước chưa đều: công nghiệp xuất khẩu mạnh nhưng dựa nhiều vào FDI; nông nghiệp lập kỷ lục xuất khẩu nhưng năng suất lao động chưa bằng một nửa mức bình quân.'
    },
    {
      num: 'III',
      title: 'Nhiều hình thức sở hữu, nhiều thành phần kinh tế; kinh tế quốc doanh lãnh đạo',
      card: '4 hình thức sở hữu, 5 thành phần kinh tế (A–E) trong thời kỳ quá độ.',
      quote: '“Trong năm loại ấy, loại A là kinh tế lãnh đạo và phát triển mau hơn cả.”',
      image: 'assets/images/luan-diem-3.jpg',
      hint: 'Bác Hồ thăm đồng ruộng, cùng bà con xem máy nông nghiệp',
      knowledge: [
        'Vận dụng sáng tạo NEP của Lênin: do lực lượng sản xuất còn thấp, không đồng đều nên tất yếu tồn tại đan xen nhiều hình thức sở hữu.',
        'Bốn hình thức sở hữu: của Nhà nước (toàn dân); của hợp tác xã (tập thể); của người lao động riêng lẻ; một ít tư liệu sản xuất của nhà tư bản.',
        'Năm thành phần: A – kinh tế quốc doanh; B – hợp tác xã; C – kinh tế cá nhân, nông dân và thủ công nghệ; D – tư bản của tư nhân; E – tư bản của Nhà nước. Loại A lãnh đạo để nền kinh tế phát triển theo hướng xã hội chủ nghĩa.',
        'Bốn phương châm điều tiết: “Công tư đều lợi, chủ thợ đều lợi, công nông giúp nhau, lưu thông trong ngoài”; phân phối chủ yếu theo lao động kết hợp phúc lợi xã hội. Đây là nền móng lý luận cho kinh tế thị trường định hướng xã hội chủ nghĩa hiện nay.'
      ],
      stories: [],
      wins: [
        ['Kinh tế tư nhân', 'Khoảng 50% GDP, hơn 30% thu ngân sách; Nghị quyết 68 (4/5/2025) coi là một động lực quan trọng nhất'],
        ['Doanh nghiệp mới', '195,1 nghìn doanh nghiệp thành lập mới (tăng 24,1%) năm 2025'],
        ['Kinh tế nhà nước', 'Nghị quyết 79 (6/1/2026) khẳng định vai trò chủ đạo; ROE doanh nghiệp nhà nước 13% (2024)'],
        ['FDI', 'Chiếm 16,4% vốn đầu tư xã hội; vốn thực hiện 27,62 tỷ USD']
      ],
      limits: [
        ['Doanh nghiệp nhà nước', '671 doanh nghiệp (0,23%) nắm tài sản trên 4 triệu tỷ đồng; 20% lỗ lũy kế'],
        ['Tư nhân còn nhỏ', 'Doanh nghiệp nhỏ và vừa chiếm 94% số doanh nghiệp nhưng dưới 20% doanh thu'],
        ['Khó tiếp cận vốn', 'Chiếm khoảng 20% dư nợ tín dụng'],
        ['Khó lớn lên', 'Tỷ lệ đóng cửa 12,7% (nhỏ và vừa) so với 4,9% (lớn); chỉ 0,9% lớn lên thành doanh nghiệp lớn'],
        ['FDI chưa lan tỏa', 'Liên kết với doanh nghiệp trong nước chưa đủ sâu']
      ],
      verdict: 'Cơ cấu nhiều thành phần đã đúng hướng Bác chỉ ra, nhưng nút thắt nằm ở chất lượng từng thành phần: nhà nước chưa hiệu quả tương xứng nguồn lực, tư nhân đông nhưng nhỏ, FDI mạnh nhưng chưa lan tỏa.'
    },
    {
      num: 'IV',
      title: 'Tăng gia sản xuất đi đôi với thực hành tiết kiệm',
      card: '“Tay phải” tăng gia, “tay trái” tiết kiệm của hạnh phúc.',
      quote: '“Tăng gia là tay phải của hạnh phúc, tiết kiệm là tay trái của hạnh phúc.”',
      image: 'assets/images/luan-diem-4.jpg',
      hint: 'Bác Hồ thăm hỏi bà con nông dân trong mùa gặt, cổ vũ tăng gia sản xuất',
      knowledge: [
        'Tăng gia: mở rộng quy mô, nâng năng suất, chất lượng, hiệu quả; không có tăng gia thì không có tích lũy.',
        'Tiết kiệm: không phải bủn xỉn mà là dùng tối ưu vật tư, tiền vốn, thời gian, sức lao động, từ sản xuất đến tiêu dùng.',
        'Biện chứng: chỉ tăng gia mà không tiết kiệm như “nước đổ vào thùng không đáy”; chỉ tiết kiệm mà không tăng gia thì co cụm, khó bứt phá. Ví dụ: doanh nghiệp đầu tư dây chuyền mới (tăng gia) đồng thời kiểm soát định mức nguyên liệu, giảm phế phẩm (tiết kiệm).'
      ],
      stories: [
        {
          title: 'Nhường cơm sẻ áo',
          text: 'Sau nạn đói 1945 làm hơn 2 triệu đồng bào thiệt mạng, Bác phát động toàn dân tăng gia (“Tấc đất tấc vàng”) và kêu gọi cứ 10 ngày nhịn một bữa, mỗi tháng nhịn 3 bữa, góp gạo vào quỹ cứu đói; Người là người thực hiện đầu tiên. Chính quyền non trẻ đẩy lùi nạn đói mà không phải vay mượn nước ngoài.',
          image: 'assets/images/cau-chuyen-nhuong-com.jpg',
          hint: 'Hũ gạo cứu đói, phong trào “Nhường cơm sẻ áo” năm 1945'
        },
        {
          title: 'Phong bì và giấy viết ở Việt Bắc',
          text: 'Giấy mực khan hiếm, Bác giữ lại phong bì đã dùng, lộn trái để dùng tiếp, dùng mặt sau giấy cũ để viết nháp: tiết kiệm từng tờ giấy là tiết kiệm công sức của chiến sĩ và đồng bào.',
          image: 'assets/images/cau-chuyen-phong-bi.jpg',
          hint: 'Hiện vật phong bì, giấy viết của Bác ở chiến khu Việt Bắc'
        }
      ],
      wins: [
        ['Tích lũy cho đầu tư', 'Vốn đầu tư toàn xã hội bình quân 33,0% GDP (2021–2025), đạt mục tiêu 32–34%'],
        ['Kỷ luật tài khóa', 'Nợ công khoảng 34,4% GDP; bội chi bình quân 3,1% GDP'],
        ['Tinh gọn bộ máy', 'Chính quyền hai cấp từ 1/7/2025; còn 34 tỉnh, thành phố và 2.634 xã, đặc khu']
      ],
      limits: [
        ['Giải ngân chậm', 'Vốn đầu tư công tăng 21% nhưng giải ngân mới đạt 77% kế hoạch năm (11T/2026)'],
        ['Dự án tồn đọng', 'Dự án lớn chậm, kém hiệu quả kéo dài vẫn được nêu trong các báo cáo 2026']
      ],
      verdict: 'Kỷ luật tài khóa tốt, nhưng khâu biến vốn thành công trình còn chậm: tiết kiệm không chỉ là chi ít mà là chi đúng, chi kịp.'
    },
    {
      num: 'V',
      title: 'Chống tham ô, lãng phí, quan liêu: những thứ “giặc nội xâm”',
      card: 'Kẻ thù nằm trong bộ máy, nguy hiểm không kém giặc ngoại xâm.',
      quote: '“Lãng phí tuy không lấy của công đút túi, song kết quả cũng rất tai hại cho nhân dân, cho Chính phủ. Có khi tai hại hơn nạn tham ô.”',
      image: 'assets/images/luan-diem-5.jpg',
      hint: 'Vận dụng tư tưởng Hồ Chí Minh trong phòng, chống tham nhũng, tiêu cực',
      knowledge: [
        'Tham ô: chiếm đoạt, trục lợi tài sản công; là sự tha hóa về đạo đức công vụ và kỷ luật tài chính.',
        'Lãng phí: làm thất thoát, dùng kém hiệu quả tiền của, thời gian, công sức, cơ hội, kể cả do làm cẩu thả, đầu tư dàn trải.',
        'Quan liêu: xa rời thực tế, dựa vào giấy tờ, mệnh lệnh máy móc, thiếu kiểm tra; là mảnh đất màu mỡ nuôi dưỡng tham ô và lãng phí.'
      ],
      stories: [
        {
          title: 'Vụ án Trần Dụ Châu (1950)',
          text: 'Cục trưởng Cục Quân nhu biển thủ công quỹ, ăn chặn tiền và vật tư của bộ đội, tiệc tùng xa hoa giữa lúc chiến sĩ thiếu từng manh áo, viên thuốc. Bị tuyên tử hình, đơn xin ân giảm bị Bác bác bỏ: “Một cái ung nhọt dù có đau cũng phải cắt bỏ, không để nó lây lan nguy hiểm đến toàn thân.”',
          image: 'assets/images/cau-chuyen-tran-du-chau.jpg',
          hint: 'Tư liệu báo chí về phiên tòa xử vụ án Trần Dụ Châu năm 1950'
        },
        {
          title: 'Phê bình bệnh quan liêu (1952)',
          text: 'Một số cơ quan hậu cần lập kế hoạch trên con số đẹp mà không kiểm tra kho bãi: nơi cần thì thiếu, nơi khác hàng hóa ẩm mốc. Bác chỉ rõ quan liêu khiến người lãnh đạo chỉ thấy báo cáo mà không thấy thực tế.',
          image: 'assets/images/cau-chuyen-quan-lieu.jpg',
          hint: 'Bác phát biểu tại Hội nghị cán bộ cung cấp năm 1952'
        }
      ],
      wins: [
        ['Xử lý cán bộ', '23 cán bộ diện Trung ương quản lý bị kỷ luật, 6 người bị xử lý hình sự (2025)'],
        ['Thu hồi tài sản', 'Thi hành xong trên 27.416 tỷ đồng trong các vụ án tham nhũng, kinh tế (tăng 23,62%)'],
        ['Pháp luật', 'Quốc hội thông qua 89 luật và 91 nghị quyết (2025)']
      ],
      limits: [
        ['Thu hồi chưa trọn vẹn', 'Từ khi thành lập Ban Chỉ đạo đến 7/2025: 103.854 tỷ đồng, đạt 51,57%'],
        ['Lãng phí nguồn lực công', 'Giải ngân đầu tư công 77% kế hoạch; 20% doanh nghiệp nhà nước lỗ lũy kế']
      ],
      verdict: '“Quan liêu” không có một chỉ số định lượng duy nhất nên được đánh giá bằng định tính, kèm các chỉ số giải ngân và thu hồi tài sản.'
    }
  ],

  /* ---------------- BIÊN NIÊN ---------------- */
  timeline: [
    { year: '1945', title: 'Chính quyền non trẻ', text: 'Kho bạc chỉ khoảng 1,2 triệu đồng, hơn nửa là tiền rách; khoảng 50% ruộng đất bỏ hoang; hơn 90% dân không biết chữ.' },
    { year: '1945', title: 'Nạn đói & “Nhường cơm sẻ áo”', text: 'Hơn 2 triệu đồng bào thiệt mạng. Bác phát động nhịn ăn 3 bữa mỗi tháng để góp gạo cứu đói.' },
    { year: '1/1946', title: '“Dân đói là Đảng có lỗi”', text: 'Phiên họp đầu tiên của Ủy ban Nghiên cứu kế hoạch kiến quốc: mục tiêu kinh tế là đời sống nhân dân.' },
    { year: '1950', title: 'Vụ án Trần Dụ Châu', text: 'Bác bác đơn xin ân giảm: kiên quyết trừng trị tham ô, lãng phí giữa lúc kháng chiến.' },
    { year: '1952', title: 'Phê bình bệnh quan liêu', text: 'Hội nghị cán bộ cung cấp: quan liêu gây lãng phí mồ hôi nước mắt của dân.' },
    { year: '1954', title: 'Đất nước tạm chia cắt', text: 'Miền Bắc vừa khôi phục kinh tế vừa làm hậu phương lớn cho miền Nam.' },
    { year: '1960', title: '“Con đường phía trước”', text: 'Bác khẳng định phải dùng máy móc để sản xuất rộng rãi, cả công nghiệp và nông nghiệp.' },
    { year: '1986', title: 'Đổi mới', text: 'Lạm phát tháng 12/1986 là 774,7%; Việt Nam thuộc nhóm 20 nước nghèo nhất thế giới.' },
    { year: '2020', title: 'GDP 346,6 tỷ USD', text: 'Quy mô kinh tế đứng thứ 37 thế giới.' },
    { year: '2025', title: 'GDP 514 tỷ USD', text: 'Tăng trưởng 8,02%, đứng thứ 32 thế giới; ngày 4/5 ban hành Nghị quyết 68 về kinh tế tư nhân.' },
    { year: '1/2026', title: 'Nghị quyết 79 & Đại hội XIV', text: 'Nghị quyết 79 (6/1) về kinh tế nhà nước; mục tiêu 2026–2030: GDP tăng từ 10%/năm, GDP/người khoảng 8.500 USD.' },
    { year: '2045', title: 'Tầm nhìn hùng cường', text: 'Mục tiêu trở thành nước phát triển, thu nhập cao.' }
  ],

  /* ---------------- LỜI BÁC DẠY ---------------- */
  quotes: [
    { text: 'Nếu dân đói, Đảng và Chính phủ có lỗi; nếu dân rét là Đảng và Chính phủ có lỗi.', source: 'Phiên họp đầu tiên của Ủy ban Nghiên cứu kế hoạch kiến quốc, 1/1946' },
    { text: 'Nền kinh tế xã hội chủ nghĩa có hai chân là công nghiệp và nông nghiệp… hai chân không đều nhau, không thể bước mạnh được.', source: 'Về cơ cấu kinh tế thời kỳ quá độ' },
    { text: 'Nông dân ta giàu thì nước ta giàu. Nông nghiệp ta thịnh thì nước ta thịnh.', source: 'Về vai trò nền tảng của nông nghiệp' },
    { text: 'Tăng gia là tay phải của hạnh phúc, tiết kiệm là tay trái của hạnh phúc.', source: 'Về tăng gia sản xuất và thực hành tiết kiệm' },
    { text: 'Lãng phí tuy không lấy của công đút túi, song kết quả cũng rất tai hại cho nhân dân, cho Chính phủ.', source: 'Về “giặc nội xâm”' },
    { text: 'Công tư đều lợi, chủ thợ đều lợi, công nông giúp nhau, lưu thông trong ngoài.', source: 'Bốn phương châm điều tiết quan hệ kinh tế' }
  ],

  /* ---------------- PHÓNG SỰ SỐ LIỆU ---------------- */
  data: {
    deck: 'Việt Nam 2025–2026 qua lăng kính năm luận điểm của Bác (nguồn: Cục Thống kê và các báo cáo công bố).',
    highlights: [
      { label: 'Tăng trưởng GDP', value: '8,02%', note: '2025; chỉ thấp hơn năm 2022' },
      { label: 'Quy mô GDP', value: '514 tỷ USD', note: 'Thứ 32 thế giới, thứ 4 ASEAN' },
      { label: 'GDP bình quân đầu người', value: '5.026 USD', note: '2020: 3.552 USD' },
      { label: 'Xuất nhập khẩu', value: '930,05 tỷ USD', note: 'Tăng 18,2%; xuất siêu 20,03 tỷ USD' },
      { label: 'Lạm phát (CPI bình quân)', value: '3,31%', note: '2025' },
      { label: 'Nợ công', value: '34,4% GDP', note: 'Cuối 2025; bội chi bình quân 3,1% GDP' },
      { label: 'Hộ nghèo đa chiều', value: '1,3%', note: 'Giảm 1,0 điểm phần trăm so với 2024' },
      { label: 'Năng suất lao động', value: '9.809 USD', note: '245,0 triệu đồng/lao động; tăng 6,83%' }
    ],
    asean: [
      ['Việt Nam', 8.02], ['Malaysia', 5.2], ['Indonesia', 5.11], ['Singapore', 5.0], ['Philippines', 4.4], ['Thái Lan', 2.4]
    ],
    productivity: [
      ['Singapore', 11.4], ['Malaysia', 35.4], ['Thái Lan', 64.8]
    ],
    gdpStructure: [
      ['Dịch vụ', 42.75], ['Công nghiệp và xây dựng', 37.65], ['Nông, lâm, thủy sản', 11.64], ['Thuế sản phẩm trừ trợ cấp', 7.96]
    ],
    investment: [
      ['Ngoài Nhà nước', 53.9], ['Nhà nước', 29.7], ['Có vốn đầu tư nước ngoài', 16.4]
    ],
    doimoi: [
      ['Thu nhập bình quân đầu người', 'Khoảng 125–200 USD/năm (1975–1985)', '5.026 USD (2025)'],
      ['Lạm phát', '774,7% (12/1986)', '3,31% (2025)'],
      ['Vị thế quốc tế', 'Nhóm 20 nước nghèo nhất thế giới', 'Kinh tế lớn thứ 32 thế giới'],
      ['Tỷ lệ nghèo', 'Trên 70% (đầu thập niên 1990, Ngân hàng Thế giới)', 'Dưới 3% (2023–2024); hộ nghèo đa chiều khoảng 1,3% (2025)']
    ],
    fdiCycle: [
      'FDI chiếm 79,8% xuất khẩu (5T/2026) và khoảng 74,4% nhập khẩu (11T/2026)',
      'Nội địa hóa chỉ khoảng 36,6%, công nghiệp hỗ trợ chậm phát triển',
      'Doanh nghiệp trong nước chủ yếu nhỏ: 94% số doanh nghiệp nhưng dưới 20% doanh thu',
      'Thiếu vốn: khoảng 20% dư nợ tín dụng; 8,8% tiếp cận được vốn vay',
      'Khó đầu tư công nghệ: R&D khoảng 0,41% GDP; 29,2% lao động có bằng, chứng chỉ',
      'Năng suất và giá trị gia tăng thấp (9.809 USD/lao động) → quay lại bước 1'
    ],
    matrix: [
      ['1. Kinh tế là nhiệm vụ trung tâm', 'GDP 514 tỷ USD; 5.026 USD/người', 'Năng suất, nhân lực, R&D', '9.809 USD/lao động; R&D 0,41% GDP'],
      ['2. Hai chân công – nông', 'Công nghiệp tăng 9,2%; xuất khẩu nông sản trên 70 tỷ USD', 'Phụ thuộc FDI; năng suất nông nghiệp thấp', 'Nội địa hóa 36,6%; 111,3 triệu đồng/lao động nông nghiệp'],
      ['3. Nhiều thành phần kinh tế', 'Tư nhân khoảng 50% GDP; Nghị quyết 68, 79', 'Nhà nước kém hiệu quả ở một bộ phận; tư nhân nhỏ, thiếu vốn', '20% DN nhà nước lỗ lũy kế; 8,8% DN nhỏ và vừa tiếp cận vốn'],
      ['4. Sản xuất đi đôi tiết kiệm', 'Nợ công 34,4% GDP; tinh gọn bộ máy', 'Giải ngân chậm', 'Giải ngân 77% kế hoạch (11T/2026)'],
      ['5. Chống “giặc nội xâm”', 'Xử lý nghiêm; thi hành xong trên 27.416 tỷ đồng', 'Thu hồi mới đạt 51,57%', '103.854 tỷ đồng đã thu hồi']
    ]
  },

  /* ---------------- BẢN ĐỒ GIẢI PHÁP ---------------- */
  solutions: [
    {
      title: 'Nâng cao nội lực, giảm phụ thuộc FDI',
      basis: 'Quán triệt “Độc lập, tự chủ, tự lực, tự cường là chính”. Bác căn dặn: “Một dân tộc không tự lực cánh sinh mà cứ ngồi chờ dân tộc khác giúp đỡ thì không xứng đáng được độc lập.”',
      limit: 'Tăng trưởng phụ thuộc quá lớn vào khu vực FDI, giá trị gia tăng nội địa thấp, doanh nghiệp trong nước yếu thế.',
      actions: [
        ['Xây dựng đội ngũ doanh nghiệp dân tộc lớn mạnh', 'hỗ trợ vốn, đất đai, công nghệ cho doanh nghiệp tư nhân quy mô lớn để hình thành các “sếu đầu đàn”.'],
        ['Thu hút FDI có chọn lọc', 'ưu tiên công nghệ cao, công nghệ nguồn, cam kết chuyển giao công nghệ và nội địa hóa, liên kết với doanh nghiệp Việt.'],
        ['Phát triển công nghiệp hỗ trợ', 'đầu tư linh kiện, nguyên vật liệu đầu vào để giảm nhập siêu nguyên phụ liệu.']
      ],
      image: 'assets/images/giai-phap-1.jpg',
      hint: 'Dây chuyền sản xuất điện tử hiện đại của doanh nghiệp Việt Nam'
    },
    {
      title: 'Nâng tầm công – nông nghiệp hiện đại, bền vững',
      basis: 'Công nghiệp và nông nghiệp là “hai chân của nền kinh tế”; “Nông dân giàu thì nước ta giàu, nông nghiệp ta thịnh thì nước ta thịnh”.',
      limit: 'Năng suất lao động thấp, sản xuất nông nghiệp manh mún, xuất khẩu thô nhiều, chế biến sâu chưa phát triển.',
      actions: [
        ['Công nghiệp hóa, hiện đại hóa nông nghiệp – nông thôn', 'chuyển từ “sản xuất nông nghiệp” sang “kinh tế nông nghiệp”, ứng dụng công nghệ sinh học, nông nghiệp thông minh, tuần hoàn, chế biến sâu.'],
        ['Phát triển công nghiệp nền tảng và mũi nhọn', 'bán dẫn, năng lượng tái tạo, tự động hóa.'],
        ['Gắn kết “4 nhà”', '(Nhà nước – Nhà nông – Nhà khoa học – Doanh nghiệp) để ổn định đầu ra, giúp nông dân làm chủ công nghệ.']
      ],
      image: 'assets/images/giai-phap-2.jpg',
      hint: 'Nông nghiệp công nghệ cao: nhà kính, tưới tự động, điều khiển bằng máy tính bảng'
    },
    {
      title: 'Hoàn thiện thể chế kinh tế thị trường định hướng XHCN',
      basis: 'Nhà nước của dân, do dân, vì dân; cán bộ phải “thật sự tôn trọng quyền làm chủ của nhân dân”, chống quan liêu, cửa quyền.',
      limit: 'Thủ tục hành chính rườm rà, pháp luật chồng chéo, tâm lý sợ sai, đùn đẩy trách nhiệm.',
      actions: [
        ['Cải cách hành chính thực chất', 'cắt giảm thủ tục, giấy phép con; minh bạch tiếp cận đất đai, tín dụng, quy hoạch, bình đẳng giữa các thành phần kinh tế.'],
        ['Hoàn thiện khung pháp lý cho kinh tế mới', 'sandbox cho kinh tế số, kinh tế xanh, kinh tế chia sẻ, fintech.'],
        ['Nâng cao đạo đức công vụ', 'bảo vệ người dám nghĩ, dám làm theo tinh thần “cần, kiệm, liêm, chính, chí công vô tư”.']
      ],
      image: 'assets/images/giai-phap-3.jpg',
      hint: 'Bộ phận một cửa: cán bộ tiếp nhận, giải quyết thủ tục cho người dân'
    },
    {
      title: 'Chuyển đổi số gắn với tiết kiệm, chống lãng phí',
      basis: 'Tư tưởng “Cần, kiệm, liêm, chính”; tham ô, lãng phí, quan liêu là “giặc nội xâm”.',
      limit: 'Thất thoát, lãng phí nguồn lực công (đất đai, vốn đầu tư công chậm giải ngân), bộ máy còn cồng kềnh.',
      actions: [
        ['Số hóa quản trị công (Chính phủ số)', 'cơ sở dữ liệu quốc gia đồng bộ, công khai ngân sách, đấu thầu và giải ngân qua nền tảng số để triệt tiêu cơ chế “xin – cho”.'],
        ['Hỗ trợ doanh nghiệp nhỏ và vừa', 'ứng dụng AI, dữ liệu lớn, thương mại điện tử để tối ưu vận hành, giảm chi phí trung gian.'],
        ['Xây dựng văn hóa tiết kiệm', 'nghiêm kỷ luật tài chính, thu hồi dự án treo, đất bỏ hoang; coi tiết kiệm là chuẩn mực đạo đức trong quản lý và tiêu dùng.']
      ],
      image: 'assets/images/giai-phap-4.jpg',
      hint: 'Người dân tra cứu thủ tục hành chính trên máy tra cứu tự động'
    }
  ],

  /* ---------------- HỎI – ĐÁP NHANH ----------------
     answer: vị trí đáp án đúng (0 = A, 1 = B, 2 = C, 3 = D)                  */
  quiz: [
    {
      q: 'Luận điểm nào của Chủ tịch Hồ Chí Minh là cơ sở trực tiếp cho giải pháp nâng cao nội lực, giảm phụ thuộc vào FDI?',
      options: ['“Không có gì quý hơn độc lập, tự do”', '“Độc lập, tự chủ, tự lực, tự cường là chính”', '“Đoàn kết, đoàn kết, đại đoàn kết”', '“Dĩ bất biến, ứng vạn biến”'],
      answer: 1,
      explain: 'Sự giúp đỡ từ bên ngoài chỉ là điều kiện phụ; nội lực và tinh thần tự lực cánh sinh mới quyết định sự phát triển bền vững.'
    },
    {
      q: 'Chủ tịch Hồ Chí Minh ví quan hệ giữa công nghiệp và nông nghiệp như thế nào?',
      options: ['Đầu tàu và toa xe', 'Gốc rễ và cành lá', '“Hai chân của nền kinh tế”', 'Nền móng và mái nhà'],
      answer: 2,
      explain: 'Hai ngành phải phát triển cân đối, hỗ trợ nhau như hai chân của một con người thì nền kinh tế mới bước vững.'
    },
    {
      q: 'Định hướng chuyển dịch quan trọng nhất để nâng tầm nông nghiệp hiện nay là gì?',
      options: ['Mở rộng tối đa diện tích canh tác bằng mọi giá', 'Chuyển từ “sản xuất nông nghiệp” sang “kinh tế nông nghiệp” gắn với chế biến sâu', 'Tập trung xuất khẩu nông sản thô', 'Giảm công nghiệp để dồn lực cho nông nghiệp'],
      answer: 1,
      explain: 'Cần ứng dụng khoa học kỹ thuật, liên kết chuỗi giá trị và chế biến sâu để nâng thu nhập cho nông dân.'
    },
    {
      q: 'Mục đích cốt lõi của việc hoàn thiện thể chế, cải cách thủ tục hành chính là gì?',
      options: ['Tăng quyền kiểm soát tuyệt đối của cơ quan quản lý', 'Phục vụ nhân dân, giải phóng sức sản xuất và chống quan liêu, cửa quyền', 'Hạn chế kinh tế tư nhân', 'Giảm số doanh nghiệp mới thành lập'],
      answer: 1,
      explain: 'Nhà nước theo tư tưởng Hồ Chí Minh là Nhà nước phục vụ nhân dân; cơ chế, chính sách phải tạo thuận lợi cho người dân và doanh nghiệp.'
    },
    {
      q: 'Chủ tịch Hồ Chí Minh xếp “lãng phí” vào nhóm nguy cơ nào?',
      options: ['Khuyết điểm nhỏ có thể bỏ qua', 'Vấn đề thuần túy về kế toán', '“Giặc nội xâm” (cùng tham ô và quan liêu)', 'Hệ quả tất yếu của phát triển'],
      answer: 2,
      explain: 'Tham ô, lãng phí, quan liêu làm tiêu hao nguồn lực của nhân dân và phá hoại công cuộc kiến thiết đất nước.'
    },
    {
      q: 'Giải pháp số hóa (Chính phủ số, đấu thầu qua mạng, công khai dữ liệu) góp phần thực hiện tư tưởng nào của Bác hiệu quả nhất?',
      options: ['Phát triển văn hóa truyền thống', 'Thực hành tiết kiệm, chống tham ô, lãng phí và minh bạch hóa quản lý', 'Mở rộng đối ngoại đa phương', 'Tăng cường giáo dục thể chất'],
      answer: 1,
      explain: 'Số hóa làm minh bạch quy trình, giảm “xin – cho” và thất thoát, hiện thực hóa tinh thần tiết kiệm, liêm chính.'
    }
  ],

  /* ---------------- TƯ LIỆU THAM KHẢO ---------------- */
  references: [
    { text: 'Bộ Giáo dục và Đào tạo, <i>Giáo trình Tư tưởng Hồ Chí Minh</i> (Chương III), NXB Chính trị quốc gia Sự thật, Hà Nội.' },
    { text: 'Hồ Chí Minh, <i>Toàn tập</i>, NXB Chính trị quốc gia Sự thật, Hà Nội.' },
    { text: 'Cục Thống kê: Thông cáo báo chí quý IV và năm 2025', url: 'https://www.nso.gov.vn/du-lieu-va-so-lieu-thong-ke/2026/01/thong-cao-bao-chi-tinh-hinh-kinh-te-xa-hoi-quy-iv-va-nam-2025/' },
    { text: 'VCCI: Việt Nam từ nhóm 20 nước nghèo nhất đến nền kinh tế lớn thứ 32 thế giới', url: 'https://www.vcci.com.vn/en/news/viet-nam-tu-nhom-20-nuoc-ngheo-nhat-den-nen-kinh-te-lon-thu-32-the-gioi' },
    { text: 'Cục Thống kê: Tổng điều tra nông thôn, nông nghiệp 2025', url: 'https://www.nso.gov.vn/tin-tuc-thong-ke/2026/04/thong-cao-bao-chi-mot-so-ket-qua-chinh-thuc-cua-tong-dieu-tra-nong-thon-nong-nghiep-nam-2025/' },
    { text: 'Sài Gòn Giải Phóng: Xuất khẩu nông, lâm, thủy sản năm 2025', url: 'https://www.sggp.org.vn/xuat-khau-nong-lam-thuy-san-nam-2025-dat-hon-70-ty-usd-post834914.html' },
    { text: 'VCCI: Nghị quyết 68 và thời cơ vàng của kinh tế tư nhân', url: 'https://www.vcci.com.vn/tin-tuc/nghi-quyet-68-va-thoi-co-vang-cua-kinh-te-tu-nhan' },
    { text: 'VnBusiness: Năng suất lao động của Việt Nam so với Singapore', url: 'https://vnbusiness.vn/viet-nam/nang-suat-lao-dong-cua-viet-nam-chi-bang-11-cua-singapore-1095422.html' },
    { text: 'WIPO: Hồ sơ Việt Nam, Chỉ số đổi mới sáng tạo toàn cầu', url: 'https://www.wipo.int/edocs/gii-ranking/2026/vn.pdf' },
    { text: 'Tiền Phong: Nghị quyết 79-NQ/TW về kinh tế nhà nước', url: 'https://tienphong.vn/bo-chinh-tri-kinh-te-nha-nuoc-phai-tien-phong-kien-tao-phat-trien-dan-dat-mo-duong-post1811295.html' },
    { text: 'Báo Thanh tra: Thu hồi tài sản trong án tham nhũng, kinh tế', url: 'https://thanhtra.com.vn/tin-trong-nuoc-A7403F0EC/tin-hieu-tich-cuc-ve-thu-hoi-tai-san-trong-an-tham-nhung-kinh-te-fd59dea34.html' },
    { text: 'VOH: Xuất nhập khẩu 11 tháng 2026', url: 'https://voh.com.vn/kinh-te/kim-ngach-xuat-nhap-khau-11-thang-dat-hon-1137-ty-usd-684039.html' }
  ],

  dataNote: 'Số 2026 là ước tính 11 tháng, cần cập nhật khi có số cả năm. Số tăng trưởng ASEAN tổng hợp từ báo chí, nên đối chiếu thêm với IMF. “Quan liêu” không có một chỉ số định lượng duy nhất nên được trình bày bằng định tính. Số liệu về tiếp cận vốn của doanh nghiệp nhỏ và vừa khác nhau theo nguồn và định nghĩa (8,8%, 20,5%; tỷ trọng dư nợ khoảng 20%). Các trích dẫn lời Bác cần đối chiếu giáo trình hoặc Hồ Chí Minh Toàn tập.',

  footer: {
    title: 'Tư tưởng kinh tế Hồ Chí Minh',
    motto: '“Nếu dân đói, Đảng và Chính phủ có lỗi.”'
  }
};
