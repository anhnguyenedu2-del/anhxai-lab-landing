---
name: ab-test-generator
description: Tạo kịch bản A/B test có cấu trúc — biến thể, hypothesis, sample size, cách đọc kết quả
version: 1.0.0
category: analytics
agent: nova
tags: [ab-test, optimization, conversion, experiment, vietnam]
---

# A/B Test Generator

Skill tạo kịch bản A/B test có phương pháp. Không phải test ngẫu nhiên — mỗi test có hypothesis rõ ràng, biến thể cụ thể, sample size đủ, và cách đọc kết quả có ý nghĩa thống kê.

## Khi nào dùng

- Muốn cải thiện conversion rate landing page / ads
- Cần test headline, CTA, giá, hình ảnh, email subject
- Trước khi thay đổi lớn trong funnel — test nhỏ trước
- Sau khi `conversion-tracker` đã xác định bottleneck

---

## Quy trình A/B Test chuẩn

### Bước 1 — Xác định vấn đề

Không test ngẫu nhiên. Bắt đầu từ data:
- `conversion-tracker` cho thấy drop-off ở đâu?
- `social-analytics` cho thấy content nào kém?
- Heuristic: nhìn vào landing page, điều gì trông "không đúng"?

**Ví dụ vấn đề đúng:**
> "Landing page có 1.000 visit nhưng chỉ 5% opt-in — muốn tăng lên 10%"

**Ví dụ vấn đề sai:**
> "Muốn test xem màu xanh hay đỏ đẹp hơn" (không có hypothesis)

---

### Bước 2 — Xây dựng Hypothesis

**Template hypothesis:**
```
Vì [observation từ data],
Chúng ta tin rằng [thay đổi X]
Sẽ dẫn đến [kết quả Y]
Vì [lý do/cơ chế Z].
```

**Ví dụ:**
> "Vì heatmap cho thấy 70% người dùng không scroll xuống form,
> chúng ta tin rằng đặt form opt-in ở đầu trang (above the fold)
> sẽ tăng opt-in rate lên ít nhất 20%,
> vì người dùng mobile thường không scroll sâu."

---

### Bước 3 — Thiết kế biến thể

**Quy tắc test 1 biến tại một thời điểm (KHÔNG test đồng thời nhiều thứ):**

❌ Sai: Test cùng lúc headline mới + màu CTA mới + hình ảnh mới
✅ Đúng: Test headline mới — giữ nguyên mọi thứ khác

**Biến thể A vs B:**

| Element | Control (A) | Variation (B) |
|---|---|---|
| [Cái đang thay đổi] | [Version hiện tại] | [Version mới] |

---

### Bước 4 — Tính Sample Size

Cần đủ người xem mới có kết quả có ý nghĩa thống kê (không phải may rủi).

**Công thức đơn giản:**

```
Minimum sample size mỗi biến thể =
  16 × (σ² / δ²)

Trong đó:
σ = Standard deviation ~ √(p × (1-p)) với p = baseline conversion rate
δ = Mức thay đổi tối thiểu muốn detect (minimum detectable effect)
```

**Bảng tham khảo nhanh:**

| Baseline CVR | Muốn tăng lên | Sample mỗi nhóm |
|---|---|---|
| 5% | 7.5% (+50%) | ~800 |
| 5% | 6% (+20%) | ~3.500 |
| 10% | 15% (+50%) | ~400 |
| 10% | 12% (+20%) | ~1.700 |
| 20% | 25% (+25%) | ~600 |

**Quy tắc thực tế cho thị trường VN:**
- Traffic nhỏ (<100/ngày): test 1–2 tháng hoặc không nên test A/B
- Traffic vừa (100–500/ngày): test 2–4 tuần
- Traffic tốt (>500/ngày): test 1–2 tuần

---

### Bước 5 — Chạy test

**Các tool A/B test:**

| Tool | Miễn phí | Phù hợp |
|---|---|---|
| Google Optimize | Đã ngừng | - |
| VWO | 30 ngày trial | Landing page |
| Optimizely | Có phí | Enterprise |
| **Tự làm (khuyến nghị cho VN)** | Miễn phí | Xem bên dưới |

**Cách tự làm A/B test đơn giản:**

```javascript
// Trong landing page HTML
const variant = Math.random() < 0.5 ? 'A' : 'B';

// Lưu vào localStorage để consistent
if (!localStorage.getItem('ab_variant')) {
  localStorage.setItem('ab_variant', variant);
}
const currentVariant = localStorage.getItem('ab_variant');

// Hiện version tương ứng
if (currentVariant === 'B') {
  document.getElementById('headline').textContent = '[HEADLINE B MỚI]';
  document.getElementById('cta-btn').textContent = '[CTA B MỚI]';
}

// Track variant với GA4
gtag('event', 'ab_variant', {
  variant: currentVariant,
  test_name: 'headline_test_jan2025'
});
```

**Theo dõi kết quả trong GA4:**
- Tạo Event: `ab_variant` với parameter `variant` (A hoặc B)
- So sánh conversion rate giữa 2 nhóm sau khi đủ sample

---

### Bước 6 — Đọc kết quả

**Khi nào kết luận được?**
- Đã đủ sample size (tính ở bước 4)
- Đã chạy ≥ 7 ngày (tránh weekly cycle bias)
- Chưa đủ thì tiếp tục chạy — không kết luận sớm

**Cách đọc kết quả:**

```
Variant A: [X] visitors → [Y] conversions → [Z]% CVR
Variant B: [X] visitors → [Y] conversions → [Z]% CVR

Chênh lệch: [+/-X]% so với A
Có ý nghĩa thống kê? [Dùng calculator: abtestguide.com/calc]
```

**Kết luận:**
- B tốt hơn A có ý nghĩa (p < 0.05) → Deploy B, tạo test tiếp theo
- B không khác A → Hypothesis sai, thử idea khác
- A tốt hơn B → Giữ nguyên A, học từ lý do B thất bại

---

## Library A/B Test theo element

### Headline Tests (ưu tiên cao nhất — impact lớn nhất)
- Kết quả vs Feature: "Kiếm 10 triệu" vs "Khóa học 20 module"
- Số cụ thể vs Mơ hồ: "30 ngày" vs "Nhanh chóng"
- Câu hỏi vs Tuyên bố: "Bạn muốn X?" vs "Cách đạt X"
- Có audience vs Không: "Dành cho người mới" vs "Cho tất cả"

### CTA Tests
- Text: "Đăng ký ngay" vs "Tôi muốn học miễn phí"
- Màu: Brand color vs Contrasting color
- Size: Lớn vs Vừa
- Vị trí: Above fold vs Below benefits

### Form Tests
- Số trường: Email only vs Tên + Email
- Placeholder text: "Email của bạn" vs "example@gmail.com"
- Submit button: "Gửi" vs "Nhận ngay"

### Pricing Tests
- Hiện giá đầu vs Cuối
- Giá theo tháng vs Theo năm
- Hiển thị value stack vs Chỉ hiện giá
- Có payment plan vs Không

---

## Output chuẩn

Với mỗi request, cung cấp:

1. **Test plan document:**
```
Test Name: [Tên ngắn gọn]
Ngày bắt đầu: [DD/MM]
Ngày kết thúc dự kiến: [DD/MM]
Hypothesis: [Theo template]
Metric chính: [1 metric duy nhất để đo thắng/thua]
Control (A): [Mô tả + screenshot/code nếu có]
Variation (B): [Mô tả + code thay đổi]
Sample size cần: [X per variant]
Cách track: [Tool/method]
```

2. **Code implementation** (nếu cần)
3. **Lịch check kết quả** — không check quá sớm
4. **Template báo cáo kết quả** — điền vào sau khi đủ data
