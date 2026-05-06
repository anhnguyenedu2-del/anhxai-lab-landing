---
name: notification-setup-guide
description: Cài thông báo Telegram tự động khi có đơn hàng mới qua SePay — không cần check thủ công
version: 1.0.0
category: delivery
agent: kai
tags: [telegram, notification, bot, automation, sepay, vietnam]
---

# Notification Setup Guide

Skill thiết lập hệ thống thông báo tự động qua Telegram Bot. Khi có khách chuyển khoản thành công qua SePay, anh/chị nhận alert Telegram ngay lập tức — không cần check app ngân hàng liên tục.

## Khi nào dùng

- Sau khi setup SePay xong
- Muốn biết ngay khi có đơn hàng mới (kể cả đang ngủ)
- Cần log tự động tất cả giao dịch vào 1 chỗ
- Kết hợp với `delivery-setup-guide` để tự động giao hàng sau khi nhận tiền

---

## Kiến trúc hệ thống

```
Khách chuyển khoản
      ↓
SePay xác nhận giao dịch
      ↓
SePay gọi Webhook (URL của bạn)
      ↓
Webhook server xử lý
      ↓
Gửi message Telegram Bot → Điện thoại anh/chị
```

---

## Bước 1 — Tạo Telegram Bot

1. Mở Telegram → Tìm `@BotFather`
2. Gõ `/newbot`
3. Đặt tên bot: ví dụ `GiangXAI Orders Bot`
4. Đặt username: ví dụ `giangxai_orders_bot` (phải kết thúc bằng `bot`)
5. BotFather trả về **Bot Token** — lưu lại ngay

**Lấy Chat ID của mình:**
1. Tìm `@userinfobot` trên Telegram
2. Gõ `/start` → Bot trả về ID của anh/chị
3. Lưu lại **Chat ID** (dạng số: 123456789)

---

## Bước 2 — Tạo Webhook Handler

Webhook là endpoint nhận thông báo từ SePay và gửi message Telegram.

**Vercel Serverless Function:**

Tạo file `api/webhook.js` trong project Vercel:

```javascript
const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function sendTelegram(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message,
      parse_mode: "HTML"
    })
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { amount, content, status, created_at } = req.body;

    // Chỉ xử lý giao dịch thành công
    if (status !== "success") {
      return res.status(200).json({ ok: true });
    }

    // Format số tiền
    const formattedAmount = new Intl.NumberFormat("vi-VN").format(amount);
    const time = new Date(created_at).toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh"
    });

    // Message Telegram
    const message = `
🎉 <b>ĐƠN HÀNG MỚI!</b>

💰 <b>Số tiền:</b> ${formattedAmount} VND
📋 <b>Nội dung:</b> ${content}
🕐 <b>Thời gian:</b> ${time}

✅ Hãy xác nhận và giao hàng cho khách nhé!
    `.trim();

    await sendTelegram(message);

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
```

**Biến môi trường cần set trong Vercel:**
```
TELEGRAM_BOT_TOKEN = [Bot Token từ BotFather]
TELEGRAM_CHAT_ID = [Chat ID của anh/chị]
```

**Cách set:** Vercel Dashboard → Project → Settings → Environment Variables

---


---

## Bước 3 — Đăng ký Webhook với SePay

Sau khi deploy webhook handler:

1. Vào SePay Dashboard → **API & Webhook**
2. **Webhook URL**: nhập URL endpoint của bạn
   - Vercel: `https://your-project.vercel.app/api/webhook`
   - Make.com: URL được tạo tự động
3. **Events**: chọn `transaction.created`
4. Click **Test Webhook** → SePay gửi payload mẫu
5. Kiểm tra Telegram: có nhận message không?

---

## Bước 4 — Test toàn bộ hệ thống

**Test transaction thật:**
1. Chuyển khoản 1.000 VND vào tài khoản đã kết nối SePay
2. Nội dung: `TEST001`
3. Chờ 5–30 giây
4. Kiểm tra: SePay dashboard có nhận không? Telegram có message không?

---

## Nâng cao — Alert nhiều kênh

**Thêm thông báo cho nhân viên:**
```javascript
// Gửi cho nhiều Chat ID
const TEAM_CHAT_IDS = [
  process.env.TELEGRAM_CHAT_ID,        // Chủ shop
  process.env.TELEGRAM_STAFF_CHAT_ID   // Nhân viên xử lý đơn
];

for (const chatId of TEAM_CHAT_IDS) {
  await sendTelegramTo(chatId, message);
}
```

**Ghi log vào Google Sheets:**
- Dùng Google Sheets API hoặc Make.com
- Mỗi giao dịch = 1 dòng mới trong sheet
- Dễ báo cáo cuối tháng

**Thêm nút hành động trong Telegram:**
```javascript
// Inline keyboard buttons
body: JSON.stringify({
  chat_id: CHAT_ID,
  text: message,
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [[
      { text: "✅ Đã giao hàng", callback_data: `delivered_${content}` },
      { text: "👀 Xem chi tiết", url: `https://sepay.vn/dashboard` }
    ]]
  }
})
```

---

## Checklist hoàn thành

- [ ] Tạo Telegram Bot và có Bot Token
- [ ] Lấy được Chat ID của mình
- [ ] Deploy webhook handler thành công
- [ ] Set Environment Variables trong Vercel
- [ ] Đăng ký webhook URL với SePay
- [ ] Test webhook: SePay gửi → nhận message Telegram
- [ ] Test transaction thật: chuyển 1.000 VND → nhận alert

---

## Output chuẩn

Khi hoàn thành hỗ trợ setup, cung cấp:
1. **Code webhook hoàn chỉnh** sẵn sàng deploy
2. **Hướng dẫn từng bước** với screenshot text
3. **Checklist test** để xác nhận hệ thống hoạt động
4. **Troubleshooting guide** cho các lỗi thường gặp
