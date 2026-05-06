---
name: landing-page-builder
description: Build landing page HTML hoàn chỉnh từ template — customize theo offer, deploy lên Vercel trong vài phút
version: 1.0.0
category: conversion
agent: max
tags: [landing-page, html, vercel, deploy, vietnam]
---

# Landing Page Builder

Skill build landing page HTML có thể deploy ngay. Max lấy template từ `templates/`, customize theo offer của anh/chị, xuất file HTML sẵn sàng đưa lên Vercel.

## Khi nào dùng

- Cần landing page nhanh cho offer / sản phẩm mới
- Muốn test offer trước khi đầu tư vào design chuyên nghiệp
- Cần trang thu thập lead (opt-in page)
- Cần trang sales đơn giản với SePay integration

---

## Templates có sẵn

`templates/` chứa 10 template HTML sẵn dùng:

| # | Template | Dùng cho |
|---|---|---|
| 01 | Lead capture | Thu thập email, Zalo |
| 02 | Sales page đơn giản | Sản phẩm số, khóa học |
| 03 | Webinar registration | Đăng ký workshop / webinar |
| 04 | Product launch countdown | Launch có countdown timer |
| 05 | Thank you page | Sau khi đăng ký / mua |
| 06 | VSL page | Video sales letter |
| 07 | Affiliate review | Review + link affiliate |
| 08 | Service / Coaching | Dịch vụ, coaching |
| 09 | Free challenge | 5-day / 7-day challenge |
| 10 | Upsell / OTO | One-time offer sau khi mua |

---

## Quy trình Build

### Bước 1 — Chọn template phù hợp

Dựa trên mục tiêu:
- Thu thập lead → Template 01
- Bán sản phẩm → Template 02 hoặc 06
- Sự kiện → Template 03 hoặc 04
- Sau khi mua → Template 05

### Bước 2 — Customize nội dung

**Thông tin cần có từ anh/chị (lấy từ `offer-packaging` và `sales-page-blueprint`):**
```
Brand name: ___
Màu brand chính: ___ (hex code hoặc mô tả)
Headline: ___
Subheadline: ___
Bullet points lợi ích: (3–5 bullet)
Giá: ___ VND
SePay payment link: ___
Zalo / Telegram liên hệ: ___
Hình ảnh: ___ (URL hoặc mô tả)
```

**Các element thường customize:**
- Colors: thay hex code trong CSS variables
- Fonts: Google Fonts Vietnamese (Roboto, Be Vietnam Pro, Montserrat)
- Images: placeholder → link ảnh thật
- Copy: headline, bullets, CTA text
- Form action: webhook URL hoặc email service

### Bước 3 — Tích hợp SePay

**Pattern chuẩn: Modal 3 bước (dùng cho landing page GiangxAI Lab)**

Thay vì link thẳng ra SePay, dùng modal nội trang để giữ user và collect thông tin:

```
Bước 1 — Form thông tin: Họ tên · SĐT · Email
Bước 2 — QR thanh toán: VietQR tự động + thông tin chuyển khoản + polling SePay
Bước 3 — Thành công: Hướng dẫn bước tiếp theo
```

**QR VietQR (tự generate theo số tiền):**
```
https://img.vietqr.io/image/[BANK_CODE]-[ACCOUNT]-compact2.png
  ?amount=[AMOUNT]
  &addInfo=[NỘI_DUNG_CK]
  &accountName=[TÊN_TK]
```

**Nội dung chuyển khoản (mã đơn):**
```js
// Format: [PREFIX] [InitialTên] [SĐT]
// Ví dụ: GXL N 0912345678
const content = 'GXL ' + name.charAt(0).toUpperCase() + ' ' + phone;
```

**Polling SePay để xác nhận tự động:**
- Gọi `/api/check-payment` mỗi 18 giây
- Match theo `transaction_content.includes(content)`
- Timeout sau 15 phút → hướng dẫn xác nhận thủ công qua Zalo

### Bước 4 — Tích hợp Tracking (tùy chọn)

**Facebook Pixel:**
```html
<!-- Facebook Pixel Code -->
<script>
!function(f,b,e,v,n,t,s){...}
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
```

**Google Analytics:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
```

### Bước 5 — Deploy lên Vercel

**Cách 1 — Vercel CLI (nhanh nhất):**
```bash
npm i -g vercel
cd [thư-mục-landing-page]
vercel
# Làm theo hướng dẫn → có URL ngay
```

**Cách 2 — Vercel Dashboard:**
1. Vào `vercel.com` → New Project
2. Upload folder hoặc kết nối GitHub
3. Deploy → có URL dạng `your-project.vercel.app`

**Custom domain (tùy chọn):**
- Vercel → Settings → Domains → Add domain
- Cập nhật DNS tại nhà cung cấp tên miền

---

## Cấu trúc HTML chuẩn

Mỗi landing page gồm:

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <!-- Meta, title, fonts, CSS -->
  <!-- Facebook Pixel (nếu có) -->
  <!-- Google Analytics (nếu có) -->
</head>
<body>
  <!-- HERO SECTION -->
  <section class="hero">
    <h1>[HEADLINE]</h1>
    <p>[SUBHEADLINE]</p>
    <a href="#pricing" class="cta-btn">[CTA TEXT]</a>
  </section>

  <!-- PROBLEM / BENEFITS -->
  <section class="benefits">...</section>

  <!-- SOCIAL PROOF -->
  <section class="testimonials">...</section>

  <!-- PRICING + SEPAY -->
  <section id="pricing" class="pricing">
    <div class="price-card">
      <h3>[GIÁ] VND</h3>
      <a href="[SEPAY_LINK]">Mua ngay</a>
    </div>
  </section>

  <!-- FAQ -->
  <section class="faq">...</section>

  <!-- FOOTER -->
  <footer>...</footer>
</body>
</html>
```

---

## Quy tắc bắt buộc khi build

**1. Tiếng Việt toàn bộ nội dung hiển thị**
- Không dùng: research, content, landing page, scale, build, badge, handle, agency, brainstorm
- Dùng: nghiên cứu, nội dung, trang đích, mở rộng, xây dựng, huy hiệu, quản lý, dịch vụ, họp ý tưởng
- Giữ nguyên tên thương hiệu: Skool, Vercel, SePay, TikTok, Facebook, Zalo

**2. Onboarding Skool là thủ công**
- Không viết "nhận link Skool ngay" hay "truy cập tự động sau thanh toán"
- Viết đúng: "GiangxAI sẽ thêm bạn vào Skool trong 24 giờ sau khi xác nhận"
- Lý do: Skool không có API invite — phải add tay theo email

**3. Hiển thị giá prepay**
- Lead bằng tổng tiền: "4.794.000đ" → phụ đề "chỉ 799.000đ/tháng"
- Không lead bằng đơn giá tháng nếu thực tế charge một lần — gây mất trust khi modal hiện số thật

**4. Email template — không dùng flexbox**
- Email client không support `display:flex`
- Căn giữa dùng: `text-align:center` + `line-height:[height]px`
- Luôn đặt `color:#fff` cho text trên nền màu — không để mặc định

**5. Không dùng money-back guarantee cho sản phẩm số / AI agent**
- Người dùng có thể copy toàn bộ nội dung rồi hoàn tiền
- Thay bằng: cam kết hỗ trợ, Q&A session, done-with-you

---

## Checklist trước khi publish

- [ ] Mở trên mobile — kiểm tra hiển thị (70%+ traffic VN từ mobile)
- [ ] Thử click nút thanh toán — modal mở, QR hiện đúng số tiền không?
- [ ] Kiểm tra tốc độ load: GTmetrix hoặc PageSpeed Insights ≥ 80 điểm
- [ ] Meta title và description đã điền chưa?
- [ ] Có link liên hệ Zalo không?
- [ ] Form test gửi dữ liệu thành công chưa?
- [ ] Countdown timer (nếu có) đếm đúng múi giờ GMT+7 chưa?
- [ ] Sau deadline, Early Bird card tự ẩn và grid về 2 cột chưa?
- [ ] URL Vercel đã chia sẻ được chưa?

---

## Output chuẩn

Khi hoàn thành, xuất:

1. **File HTML hoàn chỉnh** — có thể mở thẳng trên browser
2. **Hướng dẫn deploy** — từng bước lên Vercel
3. **Checklist QA** — những gì cần kiểm tra trước khi chạy traffic
4. **Ghi chú chỉnh sửa** — những chỗ cần update sau này (ảnh, testimonial, giá)
