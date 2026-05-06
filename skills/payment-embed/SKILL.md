---
name: payment-embed
description: Nhúng nút thanh toán SePay và QR code vào landing page / website — code sẵn dùng
version: 1.0.0
category: delivery
agent: kai
tags: [payment, embed, html, sepay, qr, vietnam]
---

# Payment Embed

Skill tạo code nhúng thanh toán SePay vào bất kỳ trang web nào. Output là HTML/CSS/JS sẵn sàng paste vào landing page của Max.

## Khi nào dùng

- Sau khi setup SePay xong (từ `payment-setup-guide`)
- Khi Max đã build landing page cần thêm nút thanh toán
- Khi muốn hiện QR code trực tiếp trên trang (không redirect)
- Khi cần nhiều gói giá trên cùng 1 trang

---

## Các dạng Embed

### Dạng 1 — Nút thanh toán (Button)

Đơn giản nhất, redirect sang trang SePay:

```html
<!-- Nút thanh toán cơ bản -->
<a href="https://sepay.vn/thanh-toan/[MERCHANT_ID]?amount=[AMOUNT]&content=[CONTENT]"
   class="sepay-btn"
   target="_blank"
   rel="noopener">
  💳 Đăng ký ngay — [PRICE] VND
</a>

<style>
.sepay-btn {
  display: inline-block;
  background: #e44d26;        /* Màu brand của anh/chị */
  color: white;
  padding: 16px 32px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.sepay-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.3);
}
</style>
```

---

### Dạng 2 — QR Code hiển thị trực tiếp

Hiện QR code ngay trên trang — khách quét không cần rời trang:

```html
<!-- Khu vực QR Code thanh toán -->
<div class="payment-qr-section">
  <h3>Quét QR để thanh toán</h3>

  <!-- QR tĩnh từ SePay Dashboard (download PNG) -->
  <img src="[ĐƯỜNG DẪN QR CODE PNG]"
       alt="QR thanh toán SePay"
       width="220"
       height="220"
       style="border: 3px solid #e44d26; border-radius: 12px; padding: 8px;">

  <div class="payment-info">
    <p><strong>Ngân hàng:</strong> [Tên ngân hàng]</p>
    <p><strong>Số tài khoản:</strong> [Số TK]</p>
    <p><strong>Chủ tài khoản:</strong> [Tên]</p>
    <p><strong>Số tiền:</strong> <span style="color:#e44d26; font-weight:700">[AMOUNT] VND</span></p>
    <p><strong>Nội dung CK:</strong> <code>[ORDER_CONTENT]</code></p>
  </div>

  <p class="payment-note">⚠️ Nhập đúng nội dung chuyển khoản để hệ thống tự động xác nhận</p>
</div>

<style>
.payment-qr-section {
  text-align: center;
  padding: 32px;
  background: #f9f9f9;
  border-radius: 16px;
  max-width: 400px;
  margin: 0 auto;
}
.payment-info {
  text-align: left;
  margin-top: 16px;
  background: white;
  padding: 16px;
  border-radius: 8px;
}
.payment-info p { margin: 8px 0; }
.payment-note {
  font-size: 13px;
  color: #888;
  margin-top: 12px;
}
</style>
```

---

### Dạng 3 — Pricing Cards với nhiều gói

Nhiều gói giá trên cùng 1 trang, mỗi gói link SePay riêng:

```html
<div class="pricing-grid">

  <!-- Gói Cơ bản -->
  <div class="price-card">
    <div class="badge">Cơ bản</div>
    <div class="price">1.490.000 <span>VND</span></div>
    <ul class="features">
      <li>✓ [Feature 1]</li>
      <li>✓ [Feature 2]</li>
      <li>✗ [Feature không có]</li>
    </ul>
    <a href="https://sepay.vn/thanh-toan/[MERCHANT_ID]?amount=1490000&content=BASIC_[ORDER_ID]"
       class="btn-secondary" target="_blank">
      Chọn gói này
    </a>
  </div>

  <!-- Gói Nâng cao (recommended) -->
  <div class="price-card featured">
    <div class="badge popular">⭐ Phổ biến nhất</div>
    <div class="price">2.990.000 <span>VND</span></div>
    <ul class="features">
      <li>✓ [Feature 1]</li>
      <li>✓ [Feature 2]</li>
      <li>✓ [Feature 3]</li>
      <li>✓ [Bonus]</li>
    </ul>
    <a href="https://sepay.vn/thanh-toan/[MERCHANT_ID]?amount=2990000&content=PRO_[ORDER_ID]"
       class="btn-primary" target="_blank">
      Đăng ký ngay
    </a>
  </div>

  <!-- Gói VIP -->
  <div class="price-card">
    <div class="badge">VIP</div>
    <div class="price">5.990.000 <span>VND</span></div>
    <ul class="features">
      <li>✓ Tất cả gói Pro</li>
      <li>✓ 1:1 Coaching</li>
      <li>✓ [Exclusive bonus]</li>
    </ul>
    <a href="https://sepay.vn/thanh-toan/[MERCHANT_ID]?amount=5990000&content=VIP_[ORDER_ID]"
       class="btn-secondary" target="_blank">
      Chọn gói này
    </a>
  </div>

</div>

<style>
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  padding: 32px 0;
}
.price-card {
  border: 2px solid #e0e0e0;
  border-radius: 16px;
  padding: 32px 24px;
  text-align: center;
  transition: transform 0.2s;
}
.price-card.featured {
  border-color: #e44d26;
  transform: scale(1.05);
  box-shadow: 0 8px 24px rgba(228, 77, 38, 0.2);
}
.price-card .price {
  font-size: 32px;
  font-weight: 900;
  color: #1a1a1a;
  margin: 16px 0;
}
.price-card .price span { font-size: 16px; color: #888; }
.price-card .features { list-style: none; text-align: left; padding: 0; margin: 16px 0; }
.price-card .features li { padding: 6px 0; }
.btn-primary {
  display: block;
  background: #e44d26;
  color: white;
  padding: 14px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 700;
  margin-top: 16px;
}
.btn-secondary {
  display: block;
  background: transparent;
  color: #e44d26;
  border: 2px solid #e44d26;
  padding: 12px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 700;
  margin-top: 16px;
}
</style>
```

---

### Dạng 4 — Countdown Timer + Urgent Offer

Tạo urgency với đồng hồ đếm ngược:

```html
<div class="urgent-offer">
  <p class="offer-label">⚡ Ưu đãi đặc biệt — kết thúc sau:</p>
  <div class="countdown" id="countdown">
    <div class="time-block"><span id="hours">00</span><small>Giờ</small></div>
    <div class="time-block"><span id="minutes">00</span><small>Phút</small></div>
    <div class="time-block"><span id="seconds">00</span><small>Giây</small></div>
  </div>
  <a href="[SEPAY_LINK]" class="btn-primary urgent" target="_blank">
    Đăng ký ngay — [PRICE] VND
  </a>
</div>

<script>
// Set deadline (ISO format)
const deadline = new Date("[YYYY-MM-DDTHH:MM:SS]").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = deadline - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML = "<p>Ưu đãi đã kết thúc</p>";
    return;
  }

  const hours = Math.floor(distance / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();
</script>
```

---

## Placeholder cần thay thế

Khi dùng code trên, thay các placeholder sau:

| Placeholder | Thay bằng |
|---|---|
| `[MERCHANT_ID]` | Merchant ID từ SePay Dashboard |
| `[AMOUNT]` | Số tiền VND (không dấu phẩy) |
| `[CONTENT]` | Nội dung chuyển khoản unique |
| `[PRICE]` | Số tiền định dạng đẹp (1.490.000) |
| `[ORDER_ID]` | ID đơn hàng (có thể dùng timestamp) |
| `[SEPAY_LINK]` | Link đầy đủ từ SePay |
| `#e44d26` | Màu brand của anh/chị |

---

## Output chuẩn

Khi hoàn thành, cung cấp:
1. **Code HTML/CSS/JS** sẵn dùng cho dạng embed được chọn
2. **Hướng dẫn paste** vào đâu trong file HTML của Max
3. **Checklist test** — kiểm tra nút hoạt động trước khi publish
