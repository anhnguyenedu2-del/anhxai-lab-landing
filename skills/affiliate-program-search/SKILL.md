---
name: affiliate-program-search
description: Tìm và đánh giá chương trình affiliate phù hợp qua openaffiliate.dev và Web Search — commission, cookie, EPC, network. Vietnam-first, hỗ trợ global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [affiliate, openaffiliate, commission, monetization, ai-tools, vietnam, global]
---

# Affiliate Program Search

Skill tìm kiếm và đánh giá chương trình affiliate. Nguồn tìm kiếm chính: `openaffiliate.dev` + Web Search. Tập trung AI tools và sản phẩm số — hỗ trợ cả thị trường VN lẫn global.

---

## Input Schema

```
niche:      string    # Niche / category muốn tìm affiliate (bắt buộc)
market:     string    # --vn | --global | --us | ... (mặc định: --vn)
goal:       string    # "recurring" (ưu tiên commission đều hàng tháng) | "high-ticket" | "beginner" (mặc định: recurring)
avoid:      string[]  # Tool / brand muốn loại trừ (tuỳ chọn)
min_commission: number # Commission tối thiểu % (mặc định: 20)
```

Nếu thiếu → hỏi tối đa 2 câu, sau đó thực thi với default.

---

## Chọn thị trường

| Flag | Payment method ưu tiên | Currency | Nguồn tìm kiếm thêm |
|---|---|---|---|
| `--vn` | Wise, PayPal (chuyển về VN), USDT | USD (nhận về), VND (tiêu) | Tìm thêm affiliate program cho người VN cụ thể |
| `--global` | PayPal, Stripe, Wire transfer | USD | openaffiliate.dev + Impact + PartnerStack |
| `--us` | Check, ACH, PayPal | USD | ShareASale, CJ Affiliate |

> Lưu ý thị trường VN: Payout threshold không nên quá $100 (khó nhận tiền cho người mới). Ưu tiên Wise / PayPal vì dễ chuyển về VN nhất.

---

## Khi nào dùng

- Khi muốn kiếm hoa hồng giới thiệu AI tools / sản phẩm số
- Trước khi quyết định promote sản phẩm nào trong content
- Khi cần so sánh chương trình affiliate trong cùng ngành
- Kết hợp với Maya (content review) và Mary (email sequence giới thiệu)

---

## Live Research Protocol

**Quan trọng:** Luôn verify thông tin trực tiếp từ trang chính thức — số liệu affiliate thay đổi thường xuyên.

### Search queries chạy ngay
```
"[niche] affiliate program 2025"                     → tìm chương trình mới
"[tool name] affiliate commission rate"              → verify thông tin cụ thể
"best [niche] affiliate programs recurring"          → filter recurring
"[niche] affiliate program Vietnam friendly"         → check payment VN
"[tool name] partner program signup"                 → link đăng ký trực tiếp
```

### Web Fetch khi cần sâu hơn
- Fetch `openaffiliate.dev` → search theo category / keyword
- Fetch trang `/affiliate` hoặc `/partners` trên website tool → terms, commission, cookie
- Fetch `partnerstack.com` / `impact.com` / `shareasale.com` → network lớn
- Fetch review affiliate forum (AffiliateFix, Warrior Forum) → ai đã promote chưa, kết quả thế nào

---

## Quy trình 4 bước

### Bước 1 — Tìm kiếm trên openaffiliate.dev

**Truy cập:** `https://openaffiliate.dev/`

**Cách tìm:**
- Search theo category: AI Writing, AI Image, AI Video, Productivity, Marketing...
- Search theo tên tool: Claude, ChatGPT, Midjourney, Jasper...
- Filter theo commission type: recurring / one-time / tiered
- Filter theo commission rate: từ X% trở lên

**Thu thập thông tin cơ bản cho mỗi chương trình:**
```
Tên chương trình:  ___
Website:           ___
Category:          ___
Commission rate:   ___% (recurring hay one-time?)
Cookie duration:   ___ ngày
Payout threshold:  ___ USD
Payment method:    PayPal / Wise / Bank transfer
Network:           Direct / ShareASale / Impact / PartnerStack
```

---

### Bước 2 — Tìm kiếm bổ sung

Không phải tất cả chương trình đều có trên openaffiliate.dev. Tìm thêm:

- Web Search: `[tên tool] affiliate program`, `[niche] affiliate programs 2025`
- PartnerStack: `partnerstack.com` — nhiều SaaS AI lưu trú ở đây
- Impact: `impact.com` — network lớn cho phần mềm
- ShareASale: `shareasale.com`
- Trang "Affiliate" / "Partner" trực tiếp trên website tool

---

### Bước 3 — Đánh giá chất lượng chương trình

**5 tiêu chí đánh giá (mỗi tiêu chí 0–20 điểm):**

**1. Commission Rate (20 điểm)**
| Loại | Điểm |
|---|---|
| Recurring ≥ 30% | 20 |
| Recurring 20–29% | 15 |
| One-time ≥ 40% | 15 |
| Recurring 10–19% | 10 |
| One-time 20–39% | 8 |
| <10% bất kể loại | 3 |

**2. Cookie Duration (20 điểm)**
| Thời gian | Điểm |
|---|---|
| ≥ 90 ngày | 20 |
| 30–89 ngày | 15 |
| 14–29 ngày | 10 |
| 7–13 ngày | 5 |
| < 7 ngày | 2 |

**3. Chất lượng sản phẩm (20 điểm)**
- [ ] Review tốt (G2, Capterra, Trustpilot ≥ 4.0/5) → 5đ
- [ ] Có người dùng thực tế (VN hoặc global tùy market flag) → 5đ
- [ ] Có bản miễn phí / trial để tự dùng thử → 5đ
- [ ] Vẫn update, công ty đang hoạt động tích cực → 5đ

**4. Conversion tiềm năng (20 điểm)**
- Tool giải quyết pain point rõ ràng của audience target? → 5đ
- Giá hợp lý với thu nhập thị trường target? → 5đ
- Có bản ngôn ngữ địa phương hoặc hỗ trợ ngôn ngữ đó? → 5đ
- Đối thủ đang promote tool này (đã validate)? → 5đ

**5. Hỗ trợ affiliate (20 điểm)**
- [ ] Có dashboard theo dõi click, conversion, hoa hồng → 5đ
- [ ] Có creative assets (banner, email template, copy mẫu) → 5đ
- [ ] Có affiliate manager hỗ trợ → 5đ
- [ ] Thanh toán đúng hạn, có lịch sử tốt → 5đ

**Ngưỡng quyết định:**
- **80–100** → Excellent — ưu tiên promote
- **60–79** → Good — nên thử
- **40–59** → Average — cân nhắc kỹ
- **<40** → Skip — không đáng đầu tư công sức

---

### Bước 4 — Kiểm tra thực tế

**Kiểm tra thương hiệu:**
- Google `[tên tool] scam` hoặc `[tên tool] review negative`
- Affiliate forum: ai đã promote chưa, kết quả thế nào?
- Check Terms: có điều khoản bất hợp lý? (ví dụ: void cookies nếu user clear cache)

**Kiểm tra thanh toán (đặc biệt quan trọng với thị trường VN):**
- Payout threshold có quá cao không? (>$100 với người mới = khó nhận tiền)
- Có hỗ trợ Wise / PayPal không? (dễ chuyển về VN)
- Tần suất thanh toán: hàng tháng / hàng quý?

---

## Self-Validation (chạy trước khi trả output)

- [ ] Mỗi chương trình được recommend có thông tin verify từ trang chính thức (không chỉ từ openaffiliate.dev)
- [ ] Payout threshold và payment method đã được kiểm tra phù hợp với thị trường target
- [ ] Top 3 recommendation không có red flag từ scam check
- [ ] Affiliate stack gợi ý không có 2 tool cạnh tranh trực tiếp nhau (tránh conflict of interest với audience)

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Không tìm được chương trình affiliate cho niche | Gợi ý "direct brand deals" thay thế hoặc tìm niche liền kề có affiliate |
| Commission quá thấp (<10%) cho tất cả chương trình | Note rõ, gợi ý kết hợp nhiều chương trình thành "affiliate stack" để bù |
| Payout threshold quá cao ($500+) | Cảnh báo rõ, ưu tiên tìm chương trình khác có threshold thấp hơn |
| Tool không còn có affiliate program | Verify lại trên trang chính thức, nếu đúng → loại ra, tìm thay thế |
| Conversion rate thực tế quá thấp (<0.5%) | Flag rõ, note "cần volume traffic lớn để có thu nhập đáng kể" |

---

## Output chuẩn

**Affiliate Program Report** gồm:

1. **Danh sách chương trình tìm được** — tất cả option với thông tin cơ bản
2. **Bảng điểm** — so sánh theo 5 tiêu chí
3. **Top 3 khuyến nghị** — kèm lý do cụ thể và link đăng ký
4. **Affiliate stack gợi ý** — portfolio 3–5 chương trình bổ sung nhau
5. **Kế hoạch content để promote** — brief sang Maya / Mary
6. **Recommended Next Step** — skill tiếp theo trong flywheel

---

## Ví dụ thực tế — AI Tools affiliate phổ biến

| Tool | Commission | Cookie | Ghi chú |
|---|---|---|---|
| Jasper AI | 30% recurring | 30 ngày | AI writing |
| Writesonic | 30% recurring | 30 ngày | AI writing |
| Canva | Up to $36/sale | 30 ngày | Thiết kế |
| Notion | 50% first year | 90 ngày | Productivity |
| ClickUp | 20% recurring | 90 ngày | Project management |

> Số liệu thay đổi theo thời gian. Luôn verify lại trên openaffiliate.dev hoặc trang chính thức trước khi promote.

---

## Chỉ số thành công

- Tìm được ít nhất 10 chương trình liên quan đến niche
- Chấm điểm đầy đủ cho top 5 chương trình
- Xác định được ít nhất 3 chương trình điểm ≥ 60 để recommend
- Có kế hoạch cụ thể để promote ít nhất 1 chương trình

---

## Flywheel Connections

```
S1 Research (Alex) → S2 Content (Maya) → S4 Conversion (Max) → S5 Delivery (Kai)
                                                                        ↓
S8 Meta (Mary) ←── S7 Automation (Mary) ←── S6 Analytics (Nova) ←────────
```

### Feeds Into

| Skill | Agent | Giai đoạn | Dữ liệu truyền đi |
|---|---|---|---|
| `tiktok-script-writer` | Maya | S2 | Top affiliate program → viết review / tutorial content |
| `viral-post-writer` | Maya | S2 | Tool features + benefits → bài đăng giới thiệu |
| `lead-magnet-builder` | Maya | S2 | Tool use cases → tạo lead magnet hướng dẫn dùng tool |
| `email-automation-builder` | Mary | S7 | Affiliate stack → email sequence nurture + promote |
| `paid-ad-copy-writer` | Mary | S7 | Tool benefits → copy ads promote affiliate |
| `landing-page-builder` | Max | S4 | Top recommendation → landing page review / comparison |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `market-research` | Alex | S1 | Niche validated → tìm affiliate trong đúng niche |
| `niche-validator` | Alex | S1 | Tiêu chí 7 (monetization) → danh sách affiliate candidates |
| `audience-profiling` | Alex | S1 | Audience profile → filter affiliate phù hợp với audience |
| `revenue-report` | Nova | S6 | Affiliate nào đang convert tốt nhất → ưu tiên promote |
| `conversion-tracker` | Nova | S6 | Click-to-conversion rate thực tế → calibrate scoring |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Có affiliate, muốn viết content promote ngay | `tiktok-script-writer` | `/maya tiktok [tool]` |
| Có affiliate stack, muốn xây email sequence | `email-automation-builder` | `/mary email [sequence]` |
| Có affiliate, muốn build landing page so sánh | `landing-page-builder` | `/max landing [offer]` |
| Muốn track performance affiliate | `conversion-tracker` | `/nova track [funnel]` |
