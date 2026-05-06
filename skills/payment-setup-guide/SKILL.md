---
name: payment-setup-guide
description: Hướng dẫn setup SePay nhận thanh toán online — từ đăng ký đến nhận tiền thực tế
version: 1.0.0
category: delivery
agent: kai
tags: [payment, sepay, banking, vietnam, setup]
---

# Payment Setup Guide

Skill hướng dẫn thiết lập hệ thống nhận thanh toán qua SePay. Sau khi chạy skill này, anh/chị có thể nhận tiền tự động qua chuyển khoản ngân hàng và theo dõi đơn hàng theo thời gian thực.

## Khi nào dùng

- Lần đầu setup nhận thanh toán cho sản phẩm / dịch vụ số
- Muốn tự động hóa xác nhận đơn hàng (không cần check thủ công)
- Cần tích hợp thanh toán vào landing page (kết hợp `payment-embed`)
- Kết hợp với `notification-setup-guide` để nhận alert Telegram khi có đơn

---

## Tại sao SePay?

- **Miễn phí** tài khoản cơ bản — không cần phí cổng
- **Tự động nhận dạng** chuyển khoản theo nội dung (không cần check tay)
- **API đơn giản** — tích hợp được vào website, Zalo, Telegram Bot
- **Hỗ trợ** đa ngân hàng: Vietcombank, MB Bank, Techcombank, BIDV...
- **Dashboard** theo dõi giao dịch theo thời gian thực

---

## Quy trình Setup (Lần đầu)

### Bước 1 — Đăng ký tài khoản SePay

1. Vào `sepay.vn` → Click "Đăng ký miễn phí"
2. Điền thông tin: Email, Mật khẩu, Số điện thoại
3. Xác minh email → Đăng nhập

---

### Bước 2 — Kết nối tài khoản ngân hàng

**Chuẩn bị trước:**
- Tài khoản ngân hàng cá nhân hoặc doanh nghiệp đang hoạt động
- Ứng dụng Mobile Banking của ngân hàng đó

**Trong SePay Dashboard:**
1. Vào **Cài đặt** → **Tài khoản ngân hàng** → **Thêm tài khoản**
2. Chọn ngân hàng từ danh sách
3. Nhập số tài khoản + tên chủ tài khoản
4. Xác minh: SePay gửi 1 giao dịch nhỏ (1.000–2.000 VND) vào tài khoản
5. Nhập số tiền nhận được để xác nhận

**Ngân hàng hỗ trợ tốt nhất (2025):**
- MB Bank — kết nối nhanh, ổn định nhất
- Vietcombank — phổ biến, nhiều khách dùng
- Techcombank — tốt cho business
- VPBank — tốt cho cá nhân

---

### ⚠️ Lưu ý quan trọng — Tài khoản ảo (VA)

Một số ngân hàng (MSB, MB Bank, VPBank...) khi kết nối API Banking với SePay sẽ **tạo ra Tài khoản ảo (VA)** thay vì dùng số tài khoản thật.

**Cách kiểm tra:**
1. Vào SePay Dashboard → bấm vào tài khoản ngân hàng vừa kết nối
2. Nếu thấy mục **"Tài khoản ảo (VA)"** có số VA → **phải dùng số VA này** cho QR code và hiển thị cho khách
3. Số tài khoản thật chỉ dùng để nhận tiền thật sự — SePay không monitor được số thật

**Ví dụ MSB:**
- Số thật: `1014101987` → SePay hiện N/A, không nhận giao dịch
- Số VA: `96886693009463` → SePay monitor được, giao dịch hiện ngay

**Trong code payment-embed:**
```javascript
const BANK_ACC = '[SỐ VA LẤY TỪ SEPAY DASHBOARD]'; // Không phải số TK thật
```

**Authorization header đúng cho SePay API (endpoint `my.sepay.vn/userapi/`):**
```
Authorization: Bearer [API_KEY]   ✅ Đúng — đã test thực tế
Authorization: Apikey [API_KEY]   ❌ Sai — SePay trả về 401 empty body
```

---

### Bước 3 — Lấy thông tin tích hợp

Sau khi kết nối ngân hàng thành công:

1. Vào **API & Webhook** trong Dashboard
2. Tạo API Key mới → Copy và lưu an toàn
3. Ghi lại:
   - **API Key**: dùng để gọi API SePay
   - **Merchant ID**: định danh cửa hàng
   - **Bank Account ID**: ID tài khoản ngân hàng đã kết nối

---

### Bước 4 — Tạo link thanh toán

**Link thanh toán cơ bản:**
```
https://sepay.vn/thanh-toan/[MERCHANT_ID]?amount=[AMOUNT]&content=[NOI_DUNG]
```

**Ví dụ:**
```
https://sepay.vn/thanh-toan/12345?amount=990000&content=KHOAHOC001
```

**Tham số:**
| Param | Bắt buộc | Mô tả |
|---|---|---|
| `amount` | Có | Số tiền (VND, không có dấu chấm phẩy) |
| `content` | Có | Nội dung chuyển khoản (dùng để nhận dạng đơn) |
| `return_url` | Không | URL redirect sau khi thanh toán |

**Nội dung chuyển khoản (content):**
- Phải unique cho mỗi đơn hàng
- Dạng: `PRODUCT_CODE + ORDER_ID` — ví dụ: `KH001_2025001`
- Không dấu, không ký tự đặc biệt, ≤ 50 ký tự

---

### Bước 5 — Tạo QR Code thanh toán

**QR Code tĩnh (cố định số tiền):**
Tạo trong Dashboard SePay → **QR Code** → Nhập số tiền → Download PNG

**QR Code động (VietQR — khuyến nghị):**
```
https://img.vietqr.io/image/[BANK_CODE]-[BANK_ACC]-compact2.png
  ?amount=[AMOUNT]
  &addInfo=[NOI_DUNG]
  &accountName=[TEN_CHU_TK]
```
Ví dụ: `https://img.vietqr.io/image/[BANK_CODE]-[BANK_ACC]-compact2.png?amount=990000&addInfo=GXL%20G%200912345678&accountName=NGUYEN%20VAN%20A`

---

### Bước 6 — Setup Webhook (Quan trọng!)

Webhook giúp SePay tự động thông báo khi có giao dịch mới.

1. Vào **API & Webhook** → **Webhook**
2. Nhập URL webhook của bạn (ví dụ: endpoint trên Vercel của bạn)
3. Chọn sự kiện: `transaction.created`
4. Save → Test webhook

**Payload webhook SePay gửi:**
```json
{
  "id": "txn_123",
  "amount": 990000,
  "content": "KH001_2025001",
  "bank_account_id": "acc_456",
  "created_at": "2025-01-15T10:30:00Z",
  "status": "success"
}
```

---

## Quy trình hoạt động sau khi setup

```
Khách chuyển khoản
       ↓
SePay nhận dạng giao dịch (theo nội dung)
       ↓
SePay gọi webhook của bạn
       ↓
Webhook xử lý: gửi Telegram alert + cấp quyền truy cập
       ↓
Khách nhận link / tài liệu tự động
```

---

## Checklist xác nhận setup thành công

- [ ] Đăng ký tài khoản SePay xong
- [ ] Kết nối ít nhất 1 tài khoản ngân hàng và xác minh
- [ ] Có API Key — test bằng curl với header `Bearer` trước khi tích hợp
- [ ] Test link/QR thanh toán: hiển thị đúng số tiền
- [ ] Test chuyển 10.000 VND → SePay nhận, API polling trả `found: true`
- [ ] `since` timestamp hoạt động — không match giao dịch cũ
- [ ] Email xác nhận gửi đến khách khi `found: true`
- [ ] Google Sheets log thêm dòng mới khi nhập form + update "Đã thanh toán" sau khi xác nhận
- [ ] Webhook SePay → Telegram alert hoạt động (xem `notification-setup-guide`)
- [ ] `SEPAY_API_KEY` và `RESEND_API_KEY` đã set trong Vercel Dashboard + redeploy

---

## Tích hợp API SePay (Polling)

Dùng để kiểm tra giao dịch từ server (Vercel Serverless Function):

```javascript
// ⚠️ ĐÚNG: dùng my.sepay.vn/userapi — không phải api.sepay.vn/v1
const res = await fetch('https://my.sepay.vn/userapi/transactions/list?limit=20', {
  headers: {
    'Authorization': `Bearer ${SEPAY_API_KEY}`,  // ⚠️ phải là "Bearer", không phải "Apikey"
    'Content-Type': 'application/json'
  }
});
```

**Lọc giao dịch theo thời gian (tránh match nhầm đơn cũ):**
```javascript
// Truyền timestamp lúc tạo đơn từ client
const since = parseInt(req.query.since || '0', 10);

const match = (data.transactions || []).find(tx => {
  const contentOk = tx.transaction_content.replace(/\s+/g,'').toUpperCase().includes(content);
  if (!contentOk) return false;
  if (!since) return true;
  // SePay trả transaction_date theo giờ VN: "2026-04-24 18:43:16"
  const txMs = new Date(tx.transaction_date.replace(' ', 'T') + '+07:00').getTime();
  return txMs >= since;
});
```

---

## Gửi email xác nhận sau thanh toán (Resend)

Tích hợp vào API endpoint check-payment khi `found = true`:

```javascript
// Cần env: RESEND_API_KEY
async function sendConfirmEmail(apiKey, toEmail, toName) {
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'GiangXAI Lab <onboarding@resend.dev>',  // đổi thành domain sau khi verify
      to: [toEmail],
      subject: '🎉 Xác nhận thanh toán — GiangXAI Lab',
      html: `<p>Chào <strong>${toName}</strong>, đội ngũ đã nhận thanh toán...</p>`
    })
  });
}
```

**Verify domain Resend để gửi từ email riêng:**
1. resend.com → Domains → Add Domain
2. Thêm 3 DNS record vào Hostinger/nhà cung cấp: DKIM (TXT), MX, SPF (TXT)
3. ⚠️ Khi điền DKIM vào Hostinger: paste nguyên chuỗi, không có dấu ngoặc kép, không bị cắt
4. Restart verification → chờ 5–30 phút

---

## Lưu lead vào Google Sheets (Apps Script)

Log thông tin khách khi nhập form (pending) và cập nhật khi thanh toán xong (paid):

**⚠️ Dùng GET + query params, KHÔNG dùng POST + JSON body.**
Lý do: Google Apps Script web app redirect qua `script.googleusercontent.com` — POST body bị mất trong redirect. GET với query params không bị ảnh hưởng.

**Apps Script code (dùng `doGet`):**
```javascript
function doGet(e) {
  return handleRequest(e.parameter);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    return handleRequest(data);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function handleRequest(data) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (data.action === 'create') {
      sheet.appendRow([
        Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss'),
        data.name, data.phone, data.email, data.plan, data.amount, data.content, 'Chờ thanh toán'
      ]);
    }
    if (data.action === 'paid') {
      const values = sheet.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (values[i][6] === data.content) {
          sheet.getRange(i + 1, 8).setValue('Đã thanh toán ✅');
          break;
        }
      }
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

**Deploy:** Extensions → Apps Script → Deploy → New Deployment → Web App
- Execute as: **Me** | Who has access: **Anyone**
- Script phải là **container-bound** (tạo từ bên trong Google Sheet, không phải standalone)
- Mỗi lần sửa code → phải tạo **New deployment** mới (không edit deployment cũ)

**Gọi từ frontend (GET + URLSearchParams):**
```javascript
const params = action === 'create'
  ? new URLSearchParams({ action, name, phone, email, plan, amount, content })
  : new URLSearchParams({ action: 'paid', content });
fetch(SHEET_URL + '?' + params.toString(), { mode: 'no-cors' }).catch(() => {});
```

---

## Xử lý sự cố thường gặp

**⚠️ SePay empty body (HTTP 401):**
- Nguyên nhân: sai format Authorization header
- Fix: dùng `Bearer YOUR_KEY` — **không phải** `Apikey YOUR_KEY`
- Kiểm tra: `SEPAY_API_KEY` trong Vercel Dashboard có giá trị thật không (không được để rỗng `""`)
- Sau khi cập nhật env trong Vercel Dashboard → **bắt buộc phải redeploy** mới có hiệu lực

**Giao dịch cũ bị match nhầm (found=true ngay lập tức):**
- Nguyên nhân: API trả 20 giao dịch gần nhất, có thể trùng nội dung với đơn cũ
- Fix: truyền `since` = timestamp lúc tạo đơn, lọc chỉ lấy giao dịch mới hơn

**Giao dịch không được nhận dạng:**
- Kiểm tra nội dung chuyển khoản có đúng format không?
- Ngân hàng có trong danh sách hỗ trợ không?
- Tài khoản ngân hàng đã verify trong SePay chưa?

**Webhook không nhận được:**
- URL webhook có public/reachable từ internet không?
- Server có đang chạy không?
- Log Vercel/server xem có lỗi gì không?

---

## Output chuẩn

Khi hoàn thành hỗ trợ setup, cung cấp:
1. **Checklist setup** với từng bước đã làm
2. **Link thanh toán mẫu** dành cho offer cụ thể
3. **Webhook endpoint spec** để dev tích hợp
4. **Test transaction** xác nhận hệ thống hoạt động
