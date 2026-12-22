# AETHER W15 · Bản chạy được

基於機器學習之即時手勢辨識與3D魔法互動系統 — web app chạy trên điện thoại. Camera → MediaPipe 21 mốc → đặc trưng F1 → KNN có từ chối → luật thời gian → hiệu ứng 3D (three.js).

Mã bản (build) hiện ở cuối trang Home và trang 設定. Mỗi ảnh chụp minh chứng nên thấy được mã này.

## 1. Đưa lên GitHub Pages (khoảng 10 phút)

1. Vào github.com, tạo repo mới, ví dụ `aether-w15`, để **Public** (Pages miễn phí cần repo public).
2. Giải nén `AETHER_W15_dist.zip`. Trong repo chọn **Add file → Upload files**, kéo **toàn bộ nội dung bên trong** thư mục `dist` vào. `index.html` phải nằm ở gốc repo, cùng các thư mục `assets`, `mediapipe` và tệp `.nojekyll`. Bấm Commit.
   - Nếu trình duyệt không kéo được tệp ẩn `.nojekyll` thì cũng không sao.
3. Vào **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, thư mục `/ (root)`. Bấm Save.
4. Đợi 1–2 phút. Địa chỉ app: `https://<tên-github>.github.io/aether-w15/`.

Lần mở đầu tiên, app tải mô hình bàn tay (khoảng 7,5 MB) từ `storage.googleapis.com`. Không gửi đi ảnh hay mốc tay. Nếu muốn app không gọi ra ngoài: tải tệp `hand_landmarker.task` (float16) từ trang MediaPipe Hand Landmarker, đặt vào thư mục `models/` của repo. App sẽ tự dùng tệp đó.

## 2. Thử trên điện thoại

- **iPhone**: mở địa chỉ trên bằng Safari. **Android**: mở bằng Chrome.
- Thu mẫu và trình diễn trong **cùng một nơi**. Safari và app "Thêm vào màn hình chính" có kho dữ liệu riêng, mẫu thu ở nơi này không thấy ở nơi kia.
- 設定 → bật **顯示除錯資訊** để thấy FPS, tần số nhận diện, p50/p95, GPU/CPU và số lần kích hoạt, chuyển phép, cắt phép.
- Nếu camera đen hoặc mốc tay lệch trên iPhone: 設定 → **強制使用 CPU 辨識**, rồi tải lại trang.
- Sau mỗi buổi thu: 模型分析 → **匯出備份 JSON** để giữ dữ liệu. Có thể nhập lại bằng **匯入備份**.

## 3. Kịch bản thu dữ liệu (đề xuất, rút gọn theo EXPERIMENTS.md)

| Bước | Ở đâu | Làm gì |
|---|---|---|
| A1 | AI 實驗室 · 訓練 · 近 | Solaris 5, Abyss 5. Thả tay giữa hai lượt. |
| A2 | 新階段 · 訓練 · 遠 | Solaris 5, Abyss 5 (đứng xa hơn, tay vẫn ≥ 8% cạnh ngắn) |
| — | 更新模型 · F1 · k=3 | Thử ngay ở 魔法工坊: xòe → nắm → thả |
| A3 | 訓練 | Glacia 5+5, Voltaris 5+5 (gần/xa), rồi 更新模型 k=5 |
| B | 新階段 · 驗證 | Mỗi lớp 3 gần + 2 xa; 陌生手勢 10 lượt (giơ ngón cái, co nửa bàn tay, ...) |
| — | 模型分析 · 離線比較 · 驗證 | So F0 / F05 / F1 / F2, k, ngưỡng khoảng cách. Chọn cấu hình → 更新模型 |
| C | 模型分析 · 開始測試 | Khóa bản đã chọn. App nhắc nhãn theo thứ tự trộn (ví dụ 5/lớp + 10 tư thế lạ). Không chỉnh mô hình rồi báo lại trên cùng C. |

Mỗi lượt thu: chọn lớp, bấm 收集樣本, giữ tay khoảng nửa giây. Vòng xanh chạy hết là xong. Lượt bị loại được đếm theo lý do.

## 4. Ứng viên cho R1–R3 (phải quan sát thật mới ghi)

| Mã | Cách tạo minh chứng trước/sau cùng điều kiện |
|---|---|
| R1 · chuyển phép | 設定 tắt 轉換緩衝 (đúng đặc tả gốc). Trong 魔法工坊 đổi xòe → nắm chậm 10 lần, chụp HUD gỡ lỗi (số `act / sw / cut`). Bật 轉換緩衝, lặp lại 10 lần, chụp lại. Nếu không thấy khác biệt thì **không** dùng mục này. |
| R2 · chuẩn hóa | 模型分析 → 離線比較, cột 近/遠: so F0 với F1 (và F05 để tách tịnh tiến với tỷ lệ). Chụp bảng. Chọn đặc trưng theo số liệu. |
| R3 · từ chối tư thế lạ | Cùng bảng: đổi 距離門檻倍率 (關 / ×1 / ×1.5 / ×2). Xem 陌生手勢誤觸率 và 已知手勢拒絕率. Chọn ngưỡng trên tập 驗證, rồi kiểm thử trên C. |
| Dự phòng | Lite và Balanced (FPS trong 效能紀錄), CPU và GPU trên iPhone, hoặc bố cục/quyền camera nếu đó là vấn đề thật. |

## 5. Phát triển

```bash
npm install
npm test          # 19 phép thử: T04, T06, T07, T08, T13
npm run dev       # http://localhost:5173 ; thêm ?sim=1 để dùng mốc tay mô phỏng (chỉ có ở bản dev)
npm run build     # tạo dist/
```

`harness.html` (chỉ bản dev) vẽ thử bốn hiệu ứng bằng điểm neo tổng hợp.

## 6. Ghi chú trung thực

- Kết quả trong chế độ `?sim=1` là dữ liệu mô phỏng, **không** được đưa vào báo cáo.
- Số đo chỉ có sau khi chạy trên điện thoại thật. App hiện 尚未測試 cho tới khi có lần kiểm thử độc lập.
- Ngoại tuyến **chưa** hỗ trợ: cần mạng để tải mô hình lần đầu (không có service worker).
