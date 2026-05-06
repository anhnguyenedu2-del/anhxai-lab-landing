---
name: delivery-setup-guide
description: Thiết lập quy trình giao hàng tự động — từ khi nhận tiền đến khi khách có sản phẩm, không cần thao tác thủ công
version: 1.0.0
category: delivery
agent: kai
tags: [delivery, automation, digital-product, course, telegram, skool, vietnam]
---

# Delivery Setup Guide

Skill thiết lập hệ thống giao hàng tự động cho sản phẩm số. Khi khách thanh toán xong, họ nhận được sản phẩm / link truy cập ngay lập tức — không cần anh/chị can thiệp thủ công.

## Khi nào dùng

- Bán sản phẩm số: khóa học, ebook, template, phần mềm
- Muốn giao hàng 24/7 kể cả khi ngủ
- Cần scale lên nhiều đơn mà không cần nhân sự thêm
- Kết hợp với `notification-setup-guide` (alert) và `payment-setup-guide` (thanh toán)

---

## Các mô hình giao hàng phổ biến

### Mô hình 1 — Link Google Drive / Dropbox

Đơn giản nhất, phù hợp khi bắt đầu:

**Cách setup:**
1. Upload tài liệu lên Google Drive
2. Tạo link chia sẻ → "Anyone with the link can view"
3. Khi có đơn → copy link gửi thủ công (hoặc webhook tự động gửi)

**Ưu điểm:** Không cần setup gì thêm
**Nhược điểm:** Link có thể bị leak, không kiểm soát được ai xem

---

### Mô hình 2 — Telegram Bot Giao hàng (Khuyến nghị)

Webhook SePay → Telegram Bot → Gửi file/link cho khách tự động.

**Cách hoạt động:**
```
Khách thanh toán SePay
        ↓
Webhook nhận transaction
        ↓
Bot kiểm tra: amount và content khớp không?
        ↓ Có
Bot gửi tin nhắn Telegram cho khách:
- Welcome message
- Link tài liệu / file PDF
- Hướng dẫn bắt đầu
- Link group hỗ trợ
```

**Code webhook với auto-delivery:**

```javascript
// api/webhook.js (mở rộng từ notification-setup-guide)
const PRODUCTS = {
  "KHOAHOC001": {
    amount: 990000,
    name: "Khóa học TikTok Cơ bản",
    deliveryMessage: `
🎉 Chào mừng bạn đến với Khóa học TikTok Cơ bản!

📚 Tài liệu của bạn:
→ Link truy cập: [LINK_KHOA_HOC]
→ Mật khẩu: [PASSWORD]

📱 Tham gia group hỗ trợ:
→ Zalo group: [LINK_ZALO]
→ Telegram group: [LINK_TELEGRAM]

📋 Bắt đầu từ đâu:
1. Click link trên, đăng nhập
2. Xem video giới thiệu trước (5 phút)
3. Làm bài tập Module 1

Cần hỗ trợ: nhắn Zalo [SỐ_ZALO] nhé! 
    `
  },
  "EBOOK001": {
    amount: 299000,
    name: "Ebook Bán Hàng TikTok",
    deliveryMessage: `...`
  }
};

export default async function handler(req, res) {
  const { amount, content, status } = req.body;

  if (status !== "success") return res.status(200).json({ ok: true });

  // Tìm sản phẩm khớp với content
  const product = PRODUCTS[content];

  if (product && amount >= product.amount) {
    // Gửi thông báo cho chủ shop
    await sendTelegram(OWNER_CHAT_ID, `🎉 Đơn mới: ${product.name} — ${amount} VND`);

    // Gửi tài liệu cho khách (cần biết Telegram ID của khách)
    // Xem mô hình 3 bên dưới để lấy Telegram ID khách
  }

  return res.status(200).json({ ok: true });
}
```

---

### Mô hình 3 — Redirect sau thanh toán → Bot giao hàng

Giải quyết vấn đề Bot không biết Telegram ID của khách bằng cách redirect sau khi SePay xác nhận:

**Luồng đúng:**
```
Khách xem landing page → bấm MUA
        ↓
Landing page hiển thị QR SePay + mã đơn (VD: DH001)
        ↓
Khách quét QR, chuyển khoản đúng số tiền + nội dung "DH001"
        ↓
SePay webhook báo về server: xác nhận thành công
        ↓
Server redirect khách sang Bot:
https://t.me/GiangXAI_Bot?start=DH001
        ↓
Khách bấm Start → Bot lưu Telegram ID + mã DH001
        ↓
Bot giao hàng ngay lập tức
```

**Code Bot handler:**
```javascript
import { Bot } from "grammy";

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

bot.command("start", async (ctx) => {
  const orderCode = ctx.match; // DH001
  const telegramId = ctx.from.id;

  // Kiểm tra đơn đã được SePay xác nhận chưa
  const isPaid = await checkPayment(orderCode);

  if (isPaid) {
    // Giao hàng ngay
    await ctx.reply(`🎉 Xác nhận thanh toán thành công!

🔗 Link tham gia cộng đồng: [COMMUNITY_LINK]
📋 Hướng dẫn bắt đầu: [GUIDE_LINK]

Cần hỗ trợ: nhắn trực tiếp tại đây nhé!`);

    // Thông báo chủ shop
    await sendTelegram(OWNER_CHAT_ID, `💰 Đơn ${orderCode} đã giao thành công → @${ctx.from.username}`);
  } else {
    await ctx.reply(`Mình chưa nhận được xác nhận thanh toán cho đơn ${orderCode}.
Vui lòng chờ 1–2 phút hoặc liên hệ hỗ trợ nếu đã chuyển khoản.`);
  }
});
```

---

### Mô hình 4 — Group Cộng đồng (Telegram Group / Zalo Group)

Phù hợp khi bán cộng đồng, khóa học, hoặc mentorship:

**Luồng hoạt động:**
```
Khách thanh toán SePay
        ↓
Webhook xác nhận
        ↓
Telegram Bot gửi link tham gia group cho khách
(Telegram Group hoặc Zalo Group)
        ↓
Đồng thời thông báo cho chủ shop để approve nếu cần
```

**Cách setup:**
1. Tạo Telegram Group hoặc Zalo Group cho cộng đồng
2. Tạo invite link (Telegram: Group Settings → Invite Link; Zalo: Chia sẻ nhóm)
3. Lưu link vào biến `COMMUNITY_LINK` trong code webhook
4. Khi webhook nhận đơn thành công → Bot tự động gửi link cho khách

**Ưu điểm:** Đơn giản, không cần tài khoản platform phức tạp, người Việt quen dùng
**Nhược điểm:** Telegram Group nên dùng invite link có giới hạn lần dùng để tránh leak

---

## Nội dung Welcome Message chuẩn

Khi giao hàng tự động, message đầu tiên phải bao gồm:

```
🎉 [Tên khách], cảm ơn bạn đã tin tưởng [Tên thương hiệu]!

📦 ĐƠN HÀNG CỦA BẠN:
[Tên sản phẩm] — [Giá] VND ✅ ĐÃ XÁC NHẬN

🔗 LINK TRUY CẬP:
[Link / File / Hướng dẫn cụ thể]

📋 BẮT ĐẦU TỪ ĐÂY:
1. [Bước 1]
2. [Bước 2]
3. [Bước 3]

👥 CỘNG ĐỒNG HỖ TRỢ:
[Link group Zalo / Telegram]

📱 CẦN HỖ TRỢ:
→ Zalo: [SỐ] (phản hồi trong 2 giờ)
→ Email: [EMAIL]

Chúc bạn học tốt! 🚀
```

---

## Checklist Delivery System

- [ ] Sản phẩm đã upload đúng nơi và link hoạt động
- [ ] Welcome message đã viết đầy đủ thông tin
- [ ] Test flow: thanh toán test → nhận tài liệu → link hoạt động
- [ ] Có plan backup nếu hệ thống lỗi (gửi tay trong 30 phút)
- [ ] Kết nối với `notification-setup-guide` để chủ shop biết có đơn
- [ ] Group hỗ trợ đã sẵn sàng và có người moderator

---

## Output chuẩn

Khi hoàn thành hỗ trợ setup, cung cấp:
1. **Mô hình delivery** phù hợp với sản phẩm và level kỹ thuật
2. **Code hoặc hướng dẫn no-code** tương ứng
3. **Welcome message** sẵn sàng dùng
4. **Test checklist** để xác nhận hệ thống hoạt động end-to-end
