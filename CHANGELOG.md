# Changelog

Mọi thay đổi đáng chú ý của **Bếp Wiki (Cookwiki)** được ghi nhận tại đây theo chuẩn [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`):
- **MAJOR** (`x.0.0`): Thay đổi kiến trúc lớn hoặc phá vỡ tương thích dữ liệu cũ.
- **MINOR** (`1.x.0`): Thêm tính năng mới nhưng giữ nguyên tương thích.
- **PATCH** (`1.0.x`): Sửa lỗi, tinh chỉnh giao diện nhỏ hoặc cập nhật nội dung.

## [1.4.0] - 2026-12-27
### Added
- **Dữ liệu công thức chi tiết & metadata (`recipes-extra.js`)**: bổ sung định lượng, các bước nấu và hẹn giờ thật cho 24 món chủ lực (Kho, Canh, Xào, Chiên/Nướng, Bún/Phở/Mì, Chay). Mọi món đều có ước tính chi phí/khẩu phần, calories, mức cay, bữa ăn và quầy hàng nguyên liệu.
- **PWA offline chuẩn**: thêm `manifest.json`, `icon.svg`, và Service Worker `sw.js` có cơ chế cache thực sự, banner **Cập nhật phiên bản mới** và nút **Cài app** khi trình duyệt hỗ trợ.
- **Cá nhân hóa & Gia đình**:
  - Đồng bộ bộ lọc **loại trừ dị ứng** xuyên suốt Kho công thức, cảnh báo trang chi tiết, Thực đơn tuần tự động và AI Món mới.
  - Bộ lọc nhanh ở trang chủ: **≤20 phút**, **Ít cay**, **Đã lưu**, **Đã nấu**, **Ẩn dị ứng**.
  - **Lịch sử món đã nấu** (tự ghi nhận khi hoàn tất Cook Mode hoặc bấm nút ghi nhận thủ công).
  - **Ngân sách tuần** kèm thanh theo dõi chi phí dự kiến và giới hạn thời gian nấu cho ngày thường.
  - **Tự thêm / sửa / xóa món gia đình** (CRUD lưu cục bộ).
  - **Tủ lạnh / Nguyên liệu sẵn có** ngay trong tab Đi chợ để tự trừ khỏi danh sách cần mua.
- **Đi chợ, Cook Mode & Sao lưu**:
  - Nhóm danh sách đi chợ theo **quầy hàng** (Thịt & Cá, Rau củ & Nấm, Trứng & Sữa, Gia vị & Đồ khô, Khác).
  - **Cook Mode**: thêm nút **`-1p` / `+1p` / `Đặt lại`** và hỗ trợ **nhiều hẹn giờ song song** chạy nền.
  - **Sao lưu / Khôi phục dữ liệu** cục bộ bằng tệp `.bepwiki` trong mục Gia đình & Dữ liệu (`⚙️`).

## [1.0.1] - 2026-12-27
### Changed
- Ẩn toàn bộ nút và giao diện **Wiki / JSON** khỏi người dùng (header, thanh tab dưới cùng, gợi ý trong trang chi tiết món và trang Đi chợ).
- Giữ dữ liệu `WIKI_DATA` nội bộ để bảo đảm logic tạo nguyên liệu và các bước nấu hoạt động bình thường.
- Bổ sung cơ chế đánh số phiên bản (`APP_VERSION`, thẻ meta `app-version`, nhãn phiên bản nhỏ ở trang chủ) và file `CHANGELOG.md`.

## [1.0.0] - 2026-12-27
### Added
- Phiên bản đầu tiên của **Bếp Wiki** (`index.html`): kho 100 công thức món Việt chạy offline, lọc theo danh mục & tìm kiếm.
- Lên thực đơn tuần tự động/thủ công (Sáng / Trưa / Tối) và lưu cục bộ qua `localStorage`.
- Tổng hợp danh sách đi chợ kèm link tìm mua (Bách Hóa Xanh, WinMart, Google Mua Sắm) và sao chép nhanh.
- Tính năng **AI Món mới (Alpha)**: kiểm tra dị ứng, cảnh báo kết hợp thực phẩm không an toàn, hỗ trợ offline và tùy chọn Gemini API Key.
- **Cook Mode**: đếm giờ vòng tròn, giữ sáng màn hình (Wake Lock), đọc bước nấu và điều khiển giọng nói tiếng Việt.
