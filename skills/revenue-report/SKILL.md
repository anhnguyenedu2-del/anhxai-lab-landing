---
name: revenue-report
description: Tổng hợp báo cáo doanh thu và chỉ số kinh doanh — P&L đơn giản, CAC, LTV, ROAS theo tháng
version: 1.0.0
category: analytics
agent: nova
tags: [revenue, report, pnl, metrics, business, vietnam]
---

# Revenue Report

Skill tổng hợp và phân tích báo cáo doanh thu. Nova lấy data từ SePay, chi phí quảng cáo, và chi phí vận hành — tạo báo cáo P&L đơn giản và các chỉ số kinh doanh quan trọng.

## Khi nào dùng

- Cuối tháng cần báo cáo tổng kết
- Muốn biết business đang thực sự lời hay lỗ
- Cần tính ROI của từng kênh marketing
- Trước khi quyết định tăng / giảm ngân sách ads

---

## Input cần có

Anh/chị cung cấp:
```
Doanh thu: [Lấy từ SePay export hoặc tự điền]
Chi phí ads: Facebook [X VND], TikTok [X VND], Google [X VND]
Chi phí cố định: Hosting [X], Tools [X], Nhân sự [X]
Chi phí biến đổi: Refund [X], Transaction fee [X]
Số khách hàng mới: [X]
Số khách hàng quay lại: [X]
```

---

## Báo cáo P&L Đơn giản

### Template P&L hàng tháng:

```
=== BÁO CÁO DOANH THU ===
Tháng: [MM/YYYY]

💰 DOANH THU
Sản phẩm A: [X] VND × [Y] đơn = [Z] VND
Sản phẩm B: [X] VND × [Y] đơn = [Z] VND
Affiliate income: [Z] VND
────────────────────────────────
Tổng doanh thu: [X] VND

💸 CHI PHÍ
Marketing:
  Facebook Ads: [X] VND
  TikTok Ads: [X] VND
  Influencer / KOL: [X] VND
  Tổng marketing: [X] VND

Vận hành:
  Tools & phần mềm: [X] VND
  Hosting / Domain: [X] VND
  Nhân sự: [X] VND

Giao dịch:
  Phí SePay: [X] VND (thường ~0%)
  Refund: [X] VND
  Tổng giao dịch: [X] VND

────────────────────────────────
Tổng chi phí: [X] VND

📊 KẾT QUẢ
Lợi nhuận gộp: [Doanh thu - Chi phí] VND
Biên lợi nhuận: [Lợi nhuận / Doanh thu × 100]%
```

---

## Chỉ số kinh doanh quan trọng

### CAC — Customer Acquisition Cost (Chi phí để có 1 khách)

```
CAC = Tổng chi phí marketing / Số khách hàng mới

Ví dụ: 10.000.000 VND / 20 khách = 500.000 VND/khách
```

**CAC tốt hay xấu?**
- Phụ thuộc vào LTV (xem bên dưới)
- Rule of thumb: LTV ≥ 3× CAC = business healthy

---

### LTV — Lifetime Value (Giá trị khách hàng trọn đời)

```
LTV = AOV × Tần suất mua × Thời gian gắn bó

Ví dụ:
AOV = 1.500.000 VND
Mua trung bình 2 lần/năm
Gắn bó 2 năm
LTV = 1.500.000 × 2 × 2 = 6.000.000 VND
```

**LTV đơn giản hơn (khi mới bắt đầu):**
```
LTV = Doanh thu / Tổng số khách hàng đã từng mua
```

---

### ROAS — Return on Ad Spend (Hiệu quả quảng cáo)

```
ROAS = Doanh thu từ ads / Chi phí ads

Ví dụ: 30.000.000 VND doanh thu / 10.000.000 VND ads = 3x ROAS
```

**ROAS benchmark:**
| ROAS | Đánh giá |
|---|---|
| <1x | Lỗ — dừng ngay |
| 1–2x | Hòa vốn / lỗ nhẹ sau chi phí khác |
| 2–4x | Có lãi — tiếp tục |
| >4x | Tốt — scale lên |

**ROAS theo từng kênh:**
```
Facebook ROAS: [X]x
TikTok ROAS: [X]x
Google ROAS: [X]x
→ Dịch ngân sách sang kênh ROAS cao nhất
```

---

### AOV — Average Order Value (Giá trị đơn hàng trung bình)

```
AOV = Tổng doanh thu / Số đơn hàng

Ví dụ: 30.000.000 VND / 20 đơn = 1.500.000 VND/đơn
```

**Tăng AOV bằng:**
- Upsell: mời nâng gói sau khi mua
- Bundle: gom nhiều sản phẩm giảm giá
- Trả góp: giúp khách chọn gói đắt hơn

---

### Churn Rate (Tỷ lệ mất khách — cho subscription)

```
Churn Rate = Khách rời đi trong tháng / Tổng khách đầu tháng × 100

Ví dụ: 5 rời / 100 khách = 5% churn
```

**Benchmark subscription:**
- <5% monthly churn = tốt
- 5–10% = cần cải thiện retention
- >10% = khẩn cấp, sản phẩm có vấn đề

---

## Phân tích xu hướng

Sau 3 tháng có data, Nova phân tích:

### MoM (Month-over-Month) Growth:
```
MoM Growth = (Tháng này - Tháng trước) / Tháng trước × 100

Ví dụ: (30M - 25M) / 25M × 100 = +20%
```

### Kênh nào đóng góp nhiều nhất:
```
Revenue attribution:
- Organic TikTok: X%
- Facebook Ads: X%
- Email marketing: X%
- Referral: X%
```

### Sản phẩm nào profitable nhất:
```
Profit per product = Revenue - (CAC × Units sold) - COGS
```

---

## Báo cáo hàng tháng

Nova xuất vào ngày 1–2 hàng tháng:

```
=== MONTHLY BUSINESS REPORT ===
Tháng: [MM/YYYY]

💰 HIGHLIGHTS
Revenue: [X] VND (+/-X% so tháng trước)
Profit: [X] VND ([X]% margin)
Đơn hàng: [X] đơn
Khách mới: [X] người

📊 KEY METRICS
CAC: [X] VND
LTV: [X] VND  
LTV/CAC ratio: [X]x (target ≥3x)
AOV: [X] VND
ROAS: [X]x

🏆 WIN THÁNG NÀY
[Điều tốt nhất xảy ra về mặt business]

⚠️ CONCERN
[Chỉ số nào đang đáng lo ngại]

✅ KẾ HOẠCH THÁNG TỚI
[Dựa trên data, 2–3 action items ưu tiên]
```

---

## Output chuẩn

Khi hoàn thành, cung cấp:
1. **P&L statement** đầy đủ theo tháng
2. **Dashboard metrics** — CAC, LTV, ROAS, AOV
3. **Phân tích xu hướng** — so sánh với tháng trước / quý trước
4. **3 khuyến nghị** — dựa trên data, có thể thực hiện ngay
