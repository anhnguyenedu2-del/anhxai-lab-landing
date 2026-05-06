---
name: conversion-tracker
description: Thiết lập hệ thống theo dõi conversion theo từng bước funnel — biết chính xác đang mất khách ở đâu
version: 1.0.0
category: analytics
agent: nova
tags: [conversion, tracking, funnel, analytics, facebook-pixel, vietnam]
---

# Conversion Tracker

Skill thiết lập và phân tích hệ thống theo dõi conversion. Sau khi setup, anh/chị biết chính xác: bao nhiêu người vào landing page, bao nhiêu điền form, bao nhiêu mua hàng — và đang mất khách ở bước nào.

## Khi nào dùng

- Sau khi landing page đã có traffic nhưng không biết conversion rate thực tế
- Khi muốn tối ưu funnel (cần biết bottleneck ở đâu trước)
- Trước khi chạy ads — phải có tracking trước, không thì không đo được kết quả
- Kết hợp với `ab-test-generator` để test các thay đổi

---

## Funnel Tracking Framework

### Các điểm đo lường trong funnel chuẩn

```
Ads Impression
     ↓ CTR (Click-through rate)
Landing Page View
     ↓ Scroll Rate (xuống đến CTA chưa?)
CTA Click (Click nút / Form)
     ↓ Form Completion Rate
Lead / Opt-in
     ↓ Email Open Rate
Sales Page View
     ↓ Conversion Rate
Purchase
     ↓ Refund Rate
Net Customer
```

**Mục tiêu benchmark VN:**

| Bước | Benchmark tốt |
|---|---|
| Ad CTR (Facebook) | 1–3% |
| Landing page → Lead | 20–40% (traffic ấm), 5–15% (cold) |
| Lead → Sales page view | 30–50% (email open) |
| Sales page → Purchase | 1–5% (cold), 3–10% (warm) |
| Refund rate | <5% |

---

## Setup Tracking — 4 Kênh

### Kênh 1 — Facebook Pixel

**Cài đặt Pixel:**

```html
<!-- Paste vào <head> của MỌI trang -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
```

**Events cần track:**

```javascript
// Landing page view (đã có PageView tự động)

// Khi khách click nút CTA / Đăng ký
document.getElementById('cta-btn').addEventListener('click', function() {
  fbq('track', 'InitiateCheckout');
});

// Khi khách submit form (lead)
document.getElementById('lead-form').addEventListener('submit', function() {
  fbq('track', 'Lead');
});

// Trang Thank You sau khi mua
// (Paste vào trang thank-you.html)
fbq('track', 'Purchase', {
  value: 990000,
  currency: 'VND'
});
```

---

### Kênh 2 — Google Analytics 4

**Cài đặt GA4:**

```html
<!-- Paste vào <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Custom events:**

```javascript
// Click CTA
gtag('event', 'cta_click', {
  event_category: 'engagement',
  event_label: 'hero_button'
});

// Form submit
gtag('event', 'generate_lead', {
  currency: 'VND',
  value: 0
});

// Purchase
gtag('event', 'purchase', {
  currency: 'VND',
  value: 990000,
  transaction_id: '[ORDER_ID]'
});
```

---

### Kênh 3 — SePay Dashboard (Doanh thu thực tế)

SePay có sẵn dashboard theo dõi:
- Tổng giao dịch theo ngày/tuần/tháng
- Giá trị trung bình đơn hàng (AOV)
- Giao dịch theo sản phẩm (dựa trên `content` chuyển khoản)

**Cách đọc báo cáo SePay:**
1. Vào Dashboard → **Giao dịch**
2. Filter theo khoảng thời gian
3. Export CSV nếu cần phân tích sâu hơn

---

### Kênh 4 — Google Sheets Dashboard (Tổng hợp)

Tạo dashboard đơn giản không cần code:

**Cấu trúc sheet:**

| Ngày | Landing Views | Leads | Purchases | Revenue (VND) | CVR Lead | CVR Purchase |
|---|---|---|---|---|---|---|
| 2025-01-15 | 100 | 25 | 3 | 2.970.000 | 25% | 3% |

**Nguồn data:**
- Landing Views: GA4 → Users → by page
- Leads: Facebook Pixel → Lead event hoặc email list count
- Purchases + Revenue: SePay Dashboard export

**Công thức:**
```
CVR Lead = Leads / Landing Views × 100
CVR Purchase = Purchases / Landing Views × 100
AOV = Revenue / Purchases
ROAS = Revenue / Ad Spend
```

---

## Phân tích Funnel Bottleneck

Sau 7–14 ngày có data, phân tích:

### Chẩn đoán theo vị trí drop-off:

**Nếu CTR ads thấp (<1%):**
- Ad creative kém → đổi hình, hook, copy
- Sai audience → xem lại targeting

**Nếu landing page → lead thấp (<10%):**
- Headline không đủ mạnh
- Trang load chậm
- Form quá nhiều trường
- CTA không rõ ràng
- Trust signals thiếu (testimonial, guarantee)

**Nếu lead → purchase thấp (<1%):**
- Email sequence kém → xem `email-automation-builder` của Ace
- Sales page không thuyết phục → xem lại `sales-page-blueprint` của Max
- Giá quá cao so với perceived value
- Thiếu urgency

**Nếu purchase rate tốt nhưng refund cao (>5%):**
- Over-promise trong marketing
- Product quality chưa khớp expectation
- Onboarding kém → khách không dùng được

---

## Báo cáo hàng tuần

Mỗi thứ Hai, Nova xuất báo cáo:

```
=== WEEKLY CONVERSION REPORT ===
Tuần: [DD/MM] – [DD/MM/YYYY]

📊 FUNNEL OVERVIEW
Landing Views:    [X]
Leads:            [X] ([X]% CVR)
Purchases:        [X] ([X]% CVR)
Revenue:          [X] VND

📈 SO VỚI TUẦN TRƯỚC
Views: ↑/↓ [X]%
Leads: ↑/↓ [X]%
Revenue: ↑/↓ [X]%

🔍 ĐIỂM CHÚ Ý
[Quan sát chính 1]
[Quan sát chính 2]

✅ ĐỀ XUẤT TUẦN NÀY
1. [Action item 1]
2. [Action item 2]
```

---

## Output chuẩn

Khi hoàn thành, cung cấp:
1. **Code tracking** sẵn paste vào HTML (Pixel + GA4 + Events)
2. **Google Sheets template** làm dashboard
3. **Benchmark targets** cụ thể cho funnel của anh/chị
4. **Hướng dẫn đọc data** — con số nào quan trọng, bỏ qua cái gì
5. **Bottleneck diagnosis** nếu đã có data
