# AETHER · Ghi chú triển khai so với đặc tả

Đây là các quyết định khi viết mã. Phần lớn đến từ bản rà soát R0 (17/12). Đây là thay đổi thiết kế, **không** phải kết quả đo trên máy.

| # | Đặc tả ban đầu | Đã làm | Lý do |
|---|---|---|---|
| D1 | React, Zustand, Motion, Tailwind, R3F, ECharts | TypeScript thuần + Vite + three.js. Ma trận và bảng dựng bằng HTML | Ít thư viện hơn, dữ liệu theo khung không đi qua vòng vẽ lại của React (R0 · rủi ro B), dựng xong trong một ngày |
| D2 | Từ chối → tắt phép trong 150 ms | Giữ đúng đặc tả làm mặc định, thêm tùy chọn **轉換緩衝** (ân hạn 450 ms khi tay vẫn còn) | R0 · rủi ro A: xòe → nắm đi qua tư thế nửa mở bị từ chối, làm vỡ cảnh nhật thực. Phép thử T08 ghi lại cả hai hành vi |
| D3 | Bản thử: k = 3 với ≥ 3 lượt/lớp | Hiệu chỉnh khoảng cách yêu cầu ≥ k+1 lượt/lớp, nếu thiếu hiện 未完成校正 | R0 · rủi ro D: bỏ-một-lượt không đủ láng giềng cùng lớp |
| D4 | F0 → F1 → F2 | Thêm **F05** (trừ cổ tay, chưa chia tỷ lệ) | Tách ảnh hưởng tịnh tiến và tỷ lệ cho câu hỏi nghiên cứu |
| D5 | Lưu vector F0–F2 | Lưu 21 mốc gốc (trung vị theo lượt), tính đặc trưng khi cần | Có thể tính lại mọi đặc trưng cho cùng lượt, không suy ngược |
| D6 | Lưu IndexedDB ở C06 | Có ngay từ đầu, kèm xuất/nhập JSON và CSV | R0 · rủi ro E: thu nhiều phiên trước khi có kho lưu |
| D7 | Lõi 3D ở Home | Quỹ đạo 21 chấm bằng SVG/CSS | Chỉ Studio giữ WebGL |
| D8 | Mô hình lưu mã lượt | Mô hình lưu ảnh chụp bất biến của tập học (mã + nhãn + mốc) | Xóa lượt mẫu không làm hỏng phiên bản cũ, mọi kết quả truy được về đúng mô hình |
| D9 | — | Tùy chọn ép CPU cho Hand Landmarker | Dự phòng khi GPU trên Safari iOS trục trặc |
| D10 | `trials.csv` | Thêm các cột build_id, camera_facing, timestamp, mean_distance, detector_version, palm_frac | Theo R0 mục 4 |
| D11 | Kết quả quá 250 ms coi như cũ | Hạn này co giãn theo nhịp nhận diện thực tế | Báo lỗi trên máy Android thật (22/12, 20:38): tay rõ trong khung nhưng app không vẽ mốc. Tái hiện bằng ảnh đó với mô hình thật: suy luận > 250 ms thì mọi kết quả bị bỏ |
| D12 | Chỉ dùng GPU, lỗi mới sang CPU | Tự đối chiếu GPU với CPU trên khung thật rồi chọn | GPU trong trình duyệt có thể rất chậm hoặc không trả về tay mà không báo lỗi |
| D13 | Ngưỡng = p95 bỏ-một-lượt | Thêm mức sàn 20% khoảng cách trung vị tới lớp khác gần nhất | Các lượt quá giống nhau cho p95 nhỏ hơn độ rung của tay, tư thế đúng 3/3 phiếu vẫn bị từ chối |
| D14 | Nhận diện trên luồng chính, dò hai tay | Chạy trong worker, ảnh vào tối đa 640 px, mặc định dò một tay | Máy Android thật (22/12, 21:12): CPU, 4 Hz, 168 ms mỗi khung, hình giật. Đo trên máy thử: 81–92 ms → 32 ms. Đổi lại: cảnh báo hai tay chỉ bật khi máy đủ nhanh |
| D15 | — | Thẻ hướng dẫn 4 bước trong Lab | Người dùng thu mẫu xong không biết bước tiếp theo |
| D16 | F1, ngưỡng chung, k = 3 cần 3/3 phiếu | Đặc trưng F3, ngưỡng riêng từng lớp (trần 1,5), k = 3 cần 2/3 phiếu | Người dùng báo càng thêm cử chỉ càng không nhận ra (22/12, 22:51). Đo ngoại tuyến với mốc tay công khai (kinivi/hand-gesture-recognition-mediapipe, Apache-2.0; vài lớp ghép ngón từ khung thật), 3 lượt/lớp: 4 lớp đúng 9% → 72–75%, 8 lớp 9% → 61–64%. Tham số được chọn trên chính bộ này nên **không** phải độ chính xác của app |
| D17 | ≥ 3–5 lượt/lớp | 3 lượt/lớp, hiệu chỉnh bằng bỏ-một-lượt trong lớp | Yêu cầu của chủ dự án |
| D18 | Chỉ xóa lượt gần nhất | Quản lý từng lượt (vẽ lại từ mốc), xóa mẫu, thêm/sửa/xóa cử chỉ, cảnh báo cử chỉ trùng | Yêu cầu của chủ dự án |
| D19 | 4 hiệu ứng | Thêm Ignis, Aqua, Sakura, Portal, vòng sóng khi kích hoạt và xem trước trong hộp thoại | Yêu cầu của chủ dự án (23/12). Không đổi phần nhận diện |
| D20 | Hiệu ứng vẽ đè lên video | Lớp dàn dựng: nạp năng lượng, sóng, phóng, khung va chạm, nổ; hậu kỳ bloom, làm tối cảnh, ánh sáng phép nhân lên hình camera; âm thanh tổng hợp | Yêu cầu của chủ dự án (23/12), theo video tham khảo. Không dùng chớp trắng đen liên tiếp như video; chỉ một khung nét sáng trên nền tối. Bỏ tay khi đã nạp đầy thì phép phóng đi thay vì tắt trong 250 ms như đặc tả |

Giới hạn đã biết: tư thế chỉ khác ngón cái (giơ ngón cái so với nắm tay, bốn ngón so với xòe tay) lọt qua bộ từ chối khoảng 70–80% trong phép đo ngoại tuyến trên.

Chưa làm (cắt theo thứ tự R0): 雙視圖, Supernova, ANN, PCA, âm thanh, ngoại tuyến, biến dạng nền của Abyss.
