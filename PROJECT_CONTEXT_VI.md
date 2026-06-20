# 60secs Survival - Bối cảnh & Kiến trúc Dự án

*Tài liệu này là nguồn sự thật tuyệt đối (source of truth) về kiến trúc, các giới hạn và logic trò chơi của dự án. Các trợ lý AI phải đọc và tuân thủ các nguyên tắc này trước khi tạo khung (scaffolding) hoặc sửa đổi code.*

## 1. TỔNG QUAN DỰ ÁN

**Ý tưởng Game:** Một trò chơi sinh tồn trên web lấy cảm hứng từ "60 Seconds!".

**Vòng lặp Gameplay:**
* **Giai đoạn 1 (Thu thập - Action Phase):** 60 giây để thu thập vật phẩm trong môi trường 2D.
* **Giai đoạn 2 (Sinh tồn - Survival Phase):** Sinh tồn trong hầm ngầm, dựa trên văn bản (text-based) và theo lượt (từng ngày). Người chơi quản lý tài nguyên (súp, nước), chỉ số nhân vật (sức khỏe, cơn đói, cơn khát, tinh thần) và phản ứng với các sự kiện ngẫu nhiên động (Lựa chọn Có/Không).

**Hệ thống Quản trị (CMS/Admin Dashboard):**
Trò chơi phải hoàn toàn động. Quản trị viên (Admin) có thể tạo Vật phẩm (Items), Nhân vật (Characters), Sự kiện (Events), và Kết cục (Endings) mới thông qua giao diện UI mà không cần sửa đổi code.

---

## 2. CÔNG NGHỆ & GIỚI HẠN HẠ TẦNG

* **Mục tiêu triển khai:** Máy chủ ảo (VPS) với 1 Core CPU (ARM/aarch64) và 6GB RAM. *(Backend PHẢI được tối ưu hóa cho CPU, do đó chọn PostgreSQL thay vì MongoDB).*
* **Frontend & Backend:** Next.js (App Router, strict TypeScript, Turbopack). Next.js API Routes / Server Actions sẽ đóng vai trò là Máy chủ Thẩm quyền (Authority Server).
* **Styling:** TailwindCSS.
* **Game Engine (Giai đoạn 1):** Phaser.js hoặc PixiJS (Render qua HTML5 Canvas, tách biệt khỏi state của React).
* **Quản lý State:** Zustand (Dùng để cập nhật UI Giai đoạn 2 và lưu trữ state phía client).
* **Database:** PostgreSQL.
* **ORM:** Prisma ORM.
* **Xác thực (Authentication):** NextAuth.js (Auth.js v5) kết nối với Prisma Adapter.

---

## 3. KIẾN TRÚC CỐT LÕI & LUỒNG DỮ LIỆU

**Thẩm quyền của Backend:**
Frontend KHÔNG BAO GIỜ tính toán logic game. FE chỉ render giao diện và gửi các lựa chọn của người chơi. BE xác thực (Chống gian lận) và tính toán việc giảm chỉ số, các sự kiện ngẫu nhiên (RNG), và cập nhật hòm đồ (inventory).

**Lưu trữ dữ liệu động:**
Để tránh các câu lệnh SQL JOIN phức tạp và tiết kiệm CPU, toàn bộ state hiện tại của một file save được lưu trữ trong một cột JSONB duy nhất tên là `game_state` trong bảng `game_sessions`.

---

## 4. THIẾT KẾ SCHEMA DATABASE (PostgreSQL + Prisma)

**Hệ thống Auth:**
* `users`, `user_settings` (Quan hệ 1-1).

**Nội dung Game (Tĩnh, được quản lý bởi Admin):**
* `items` (code, name, type).
* `base_characters` (code, name, base_stats).
* `events` (điều kiện dạng JSONB, các lựa chọn dạng JSONB, văn bản).
* `endings` (điều kiện dạng JSONB).

**Tiến trình Game (Động):**
* `game_sessions` (user_id, current_day, status, `game_state` dạng JSONB).
* `achievements`, `user_achievements`.

---

## 5. LOGIC GAME ENGINE (BACKEND)

**Cấu trúc JSONB của `game_state`:**
Chứa 3 key chính:
* `inventory` (`Record<itemCode, quantity>`)
* `flags` (`Record<flagName, boolean>` dùng để nối chuỗi sự kiện)
* `characters` (Mảng các object).

**Object Nhân vật bên trong `game_state`:**
* `status`: `'IN_BUNKER' | 'SCAVENGING' | 'DEAD'`.
* `stats`: Giá trị số từ 0-100 (Ví dụ: `hunger: 0, thirst: 50, health: 100`).
* `effects`: Mảng các thẻ tag chuỗi (Ví dụ: `["SICK", "STARVING", "DEHYDRATED", "BEDRIDDEN", "INSANE"]`).
* `hidden_counters`: Các bộ đếm cho cái chết bị trì hoãn (Ví dụ: `days_starving`).

**Logic qua ngày (Daily Tick Logic) (API: `/api/game/next-day`):**
1. Trừ chỉ số mặc định tĩnh (Ví dụ: đói -15, khát -25).
2. Áp dụng các thay đổi dựa trên effects (Ví dụ: nếu "SICK" thì sức khỏe -20).
3. **Kiểm tra ngưỡng (Threshold checks):** Nếu một chỉ số chạm ngưỡng khắc nghiệt, thêm thẻ tag mới vào effects (Ví dụ: hunger == 0 -> thêm "STARVING"). Xử lý logic cái chết trì hoãn thông qua `hidden_counters`.
4. Lấy tất cả sự kiện đang hoạt động từ DB, lọc chúng bằng cách kiểm tra điều kiện đối chiếu với `game_state` hiện tại (Ví dụ: kiểm tra cờ flags yêu cầu, giới hạn ngày, hiệu ứng nhân vật), chọn ngẫu nhiên một sự kiện và trả về cho FE.

**Thám hiểm (Scavenging):**
Được xử lý thông qua `status: 'SCAVENGING'` và một đồng hồ đếm ngược bên trong `expedition_data`. Quá trình trở về được xử lý thông qua các Sự kiện (Events) đặc biệt trong Nhóm Sự kiện (Event Pool).

---
**Mục tiêu cho AI:** Giữ bối cảnh này trong bộ nhớ. Toàn bộ backend logic, Zustand stores, và database schemas được tạo ra PHẢI tuân thủ chặt chẽ pattern này.
