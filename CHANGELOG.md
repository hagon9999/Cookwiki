# Changelog

Mọi thay đổi đáng chú ý của **Bếp Wiki (Cookwiki)** được ghi nhận tại đây theo chuẩn [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).

## [1.5.1] - 2026-12-27
### Added
- **Thông báo cập nhật PWA đáng tin cậy (`version.json` + `sw.js`):** kiểm tra `version.json` trực tiếp từ mạng (`cache: "no-store"`), đăng ký Service Worker với `updateViaCache: "none"`, tự kiểm tra khi mở app lại từ nền (`visibilitychange`), có mạng lại (`online`), hoặc định kỳ 30 phút.
- Thêm nút **`🔄 Kiểm tra bản cập nhật mới`** trong **`⚙️ Gia đình & Dữ liệu`** và ép xóa cache cũ khi bấm **`Cập nhật`**.

## [1.5.0] - 2026-12-27
### Added
- **Cấu hình lịch ăn trong tuần:** chọn các bữa cần nấu (Sáng/Trưa/Tối), bữa sáng **Chỉ gợi ý (không nấu, không tính đi chợ)** / **Tự nấu** / **Bỏ qua**, chế độ **Bình thường** / **Xen kẽ mặn + chay** / **Thuần chay** / **Ăn kiêng (Eat Clean)**.
- **Thực đơn ăn kiêng có cấu hình:** trần calo mỗi món, hạn chế chiên/nướng nhiều dầu, ít tinh bột (Low-carb), hiển thị tổng calo dự kiến mỗi ngày.
- **Nhóm & sắp xếp món theo loại đạm** (`Thịt heo`, `Thịt bò`, `Thịt gà`, `Cá`, `Hải sản`, `Trứng`, `Đậu hũ & Chay`, `Rau củ & Khác`).

### Fixed
- **Sửa lỗi font tiếng Việt** bằng Google Fonts **`Be Vietnam Pro`** (400–800).
- **Định dạng số tiền có dấu hàng ngàn** theo chuẩn Việt Nam (`1.000.000 đ`).
- **Sửa lỗi Navigation khi bấm Back** bằng History API (`pushState` / `popstate`).

## [1.4.0] - 2026-12-27
### Added
- Dữ liệu công thức chi tiết (`recipes-extra.js`), metadata chi phí/calories/mức cay.
- PWA offline chuẩn (`manifest.json`, `icon.svg`, PNG icons `180/192/512`, `sw.js`).
- Cá nhân hóa & gia đình, đi chợ theo quầy, Cook Mode đa hẹn giờ song song, sao lưu `.bepwiki`.

## [1.0.1] - 2026-12-27
### Changed
- Ẩn toàn bộ nút và giao diện **Wiki / JSON** khỏi người dùng và thêm cơ chế đánh version.

## [1.0.0] - 2026-12-27
### Added
- Phiên bản đầu tiên của **Bếp Wiki**.
