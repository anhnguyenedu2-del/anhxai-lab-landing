---
name: vercel-deployment
description: Deploy landing page HTML lên Vercel — có link live trong 5 phút, không cần biết code
version: 1.0.0
category: delivery
agent: kai
tags: [vercel, deploy, hosting, landing-page, vietnam]
---

# Vercel Deployment

## Mục tiêu
Hướng dẫn deploy landing page HTML lên Vercel để có link live trong vòng 5 phút — không cần biết code, không mất tiền.

---

## Yêu cầu trước khi bắt đầu

**Phần mềm cần cài:**
- **Node.js** (v18 trở lên) — tải tại nodejs.org
  - Kiểm tra: `node --version`
- **Vercel CLI** — cài sau khi có Node.js:
  ```bash
  npm install -g vercel
  ```
  Kiểm tra: `vercel --version`

**Tài khoản cần có:**
- **Vercel** — đăng ký miễn phí tại vercel.com/signup
  - Free tier: deploy không giới hạn, SSL tự động, 100GB bandwidth/tháng, hỗ trợ tên miền riêng

---

## 3 Phương án deploy

### Phương án 1: Vercel CLI (Khuyến nghị)

Phù hợp khi: deploy nhanh, cập nhật thường xuyên, test nhiều lần.

**Bước thực hiện:**

1. Mở Terminal tại thư mục chứa file HTML
   - Windows: chuột phải vào thư mục → "Open in Terminal"

2. Đăng nhập Vercel (chỉ làm 1 lần):
   ```bash
   vercel login
   ```
   Trình duyệt tự mở → đăng nhập bằng GitHub hoặc email

3. Deploy lên preview để kiểm tra:
   ```bash
   vercel
   ```

4. Deploy lên production (link chính thức):
   ```bash
   vercel --prod
   ```

**Kết quả nhận được:**
```
✅ Production: https://ten-trang-cua-ban.vercel.app [3s]
```

**Trả lời các câu hỏi lần đầu deploy:**
```
Set up and deploy? → Yes
Which scope? → Chọn tài khoản của anh/chị
Link to existing project? → No
Project name? → đặt tên (ví dụ: khoa-hoc-chup-anh)
Directory? → ./
Framework Preset? → Other
Want to override settings? → No
```

---

### Phương án 2: Kéo thả (Dành cho người không quen terminal)

Phù hợp khi: deploy 1 lần, không cập nhật thường xuyên.

1. Vào vercel.com/new
2. Kéo thư mục dự án vào ô upload
3. Chờ upload xong → bấm "Deploy"
4. Lấy link live

**Hạn chế:** Mỗi lần cập nhật phải upload lại thủ công.

---

### Phương án 3: Kết nối GitHub (Tự động deploy)

Phù hợp khi: dự án lâu dài, có team, muốn auto-deploy mỗi khi push code.

1. Đưa code lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial deploy"
   git remote add origin https://github.com/username/ten-repo.git
   git push -u origin main
   ```

2. Vào vercel.com/new → "Import Git Repository" → chọn repo

3. Cấu hình:
   - Framework Preset: **Other**
   - Build Command: (để trống)
   - Output Directory: `.`

4. Bấm "Deploy"

**Lợi ích:** Mỗi lần `git push` → Vercel tự động deploy lại.

---

## Cấu trúc thư mục chuẩn

```
ten-landing-page/
├── index.html          ← Trang chính (BẮT BUỘC đặt tên này)
├── thank-you.html      ← Trang cảm ơn sau mua (nếu có)
├── privacy.html        ← Chính sách bảo mật (nếu có)
└── vercel.json         ← Cấu hình nâng cao (tuỳ chọn)
```

**Lưu ý quan trọng:**
- File trang chính PHẢI tên là `index.html` (không phải `Index.html` hay `trang-chu.html`)
- Tên file dùng chữ thường, dấu gạch ngang, không dấu cách

---

## vercel.json — File cấu hình (tuỳ chọn)

Tạo file `vercel.json` trong thư mục gốc nếu cần:

**Cấu hình cơ bản (thêm bảo mật):**
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

**Thêm redirect:**
```json
{
  "redirects": [
    { "source": "/mua", "destination": "/thank-you", "permanent": false }
  ]
}
```

---

## Gắn tên miền riêng

Nếu anh/chị có domain riêng (ví dụ: khoahoc.com):

1. Vào Vercel Dashboard → chọn project → Settings → Domains
2. Nhập tên miền → bấm Add
3. Vercel hiển thị DNS records cần thêm:

| Loại | Tên | Giá trị |
|------|-----|---------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

4. Vào nhà cung cấp domain (Tenten, Mắt Bão, Namecheap...) → thêm các record trên
5. Chờ 5 phút – 4 tiếng để DNS cập nhật
6. Vercel tự cấp SSL (ổ khoá xanh)

---

## Xử lý lỗi thường gặp

**Lỗi "404 Not Found"**
- Nguyên nhân: File trang chính không tên `index.html`
- Sửa: Đổi tên file thành đúng `index.html`

**Lỗi "Build Failed"**
- Nguyên nhân: Vercel đang tìm build command
- Sửa: Vào Project Settings → Build Command để trống, Output Directory đặt `.`

**Hình ảnh không hiển thị**
- Nguyên nhân: Đường dẫn tuyệt đối (C:\Users\...)
- Sửa: Dùng đường dẫn tương đối:
  ```html
  <!-- Sai -->
  <img src="C:\project\anh.jpg">
  <!-- Đúng -->
  <img src="./anh.jpg">
  ```

**DNS không cập nhật**
- Chờ tối đa 48 giờ
- Kiểm tra tại: dnschecker.org

---

## Checklist trước khi live

**Trước khi deploy:**
- [ ] File chính tên đúng `index.html`
- [ ] Tất cả đường dẫn ảnh/CSS/JS dùng dạng tương đối
- [ ] Không có đường dẫn `localhost` trong code
- [ ] Ảnh đã nén dưới 500KB/ảnh
- [ ] Nút thanh toán SePay đã có link đúng

**Sau khi deploy:**
- [ ] Mở link trên điện thoại — giao diện hiển thị đúng
- [ ] Bấm thử nút mua — chuyển đến trang thanh toán
- [ ] Ảnh và font hiển thị đầy đủ
- [ ] Ổ khoá SSL màu xanh (HTTPS)

---

## Lệnh nhanh

```bash
vercel login          # Đăng nhập (1 lần duy nhất)
vercel                # Deploy bản preview để test
vercel --prod         # Deploy bản chính thức
vercel list           # Xem danh sách các lần deploy
vercel logs           # Xem log nếu có lỗi
vercel --version      # Kiểm tra phiên bản CLI
```
