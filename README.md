# Tư tưởng Hồ Chí Minh · Chuyên san học tập

Trang web dàn trang theo phong cách một tờ báo, dành cho học phần Tư tưởng Hồ Chí Minh. Viết bằng HTML/CSS/JS thuần, không cần cài đặt.

## Xem trang
Mở trực tiếp file `index.html` bằng trình duyệt, hoặc chạy `python3 -m http.server 8000` rồi vào http://localhost:8000.

## Điền nội dung
Mọi nội dung nằm trong **`js/content.js`**:

| Mục | Khóa trong file |
|---|---|
| Số báo, nơi phát hành | `issue` |
| Thông tin sinh viên, ảnh đại diện | `student` |
| Bài xã luận (trang nhất) | `intro` |
| Tóm tắt / Bài thu hoạch / Liên hệ thực tiễn của 6 chương | `chapters[i].summary`, `.essay`, `.practice` |
| Dòng thời gian | `timeline` |
| Lời dạy | `quotes` |
| Phóng sự ảnh (ảnh, đường dẫn, nguồn ảnh) | `projects` |
| Suy ngẫm và 3 bài học | `reflection` |
| Tài liệu tham khảo | `references` |

Ô nào để trống `''` sẽ hiện khung gợi ý "✎ Điền …". Đoạn văn dài viết trong dấu backtick, cách đoạn bằng một dòng trống. Ảnh đặt trong `assets/images/`.

## Đưa lên mạng (GitHub Pages)
Đẩy repo lên GitHub → **Settings → Pages** → Source: `main` / `root` → lưu. Sau vài phút sẽ có đường dẫn dạng `https://<tên-tài-khoản>.github.io/tthcm/`.
