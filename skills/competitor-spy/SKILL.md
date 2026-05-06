---
name: competitor-spy
description: Phân tích đối thủ chiều sâu — offer, định giá, marketing, sentiment — để tìm vị trí khác biệt. Vietnam-first, hỗ trợ global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [competitor, intelligence, analysis, positioning, vietnam, global]
---

# Competitor Spy

Skill tình báo cạnh tranh toàn diện. Chạy khi anh/chị cần hiểu đối thủ đang làm gì, làm tốt gì, làm kém gì — để tìm ra vị trí khác biệt chưa ai chiếm.

---

## Input Schema

```
target:     string    # Tên đối thủ cụ thể HOẶC niche (bắt buộc)
mode:       string    # "deep" (1 đối thủ chi tiết) | "matrix" (so sánh 5–10 đối thủ)
market:     string    # --vn | --global | --us | --sg | ... (mặc định: --vn)
focus:      string[]  # Chiều muốn phân tích sâu hơn: pricing / content / funnel / sentiment
```

Nếu thiếu → hỏi tối đa 2 câu, sau đó thực thi ngay.

---

## Chọn thị trường

| Flag | Tìm đối thủ ở đâu | Review sentiment | Tiền tệ |
|---|---|---|---|
| `--vn` | Google `site:*.vn`, Facebook, Shopee | vozforums, Facebook Group, Shopee review | VND |
| `--global` | Google không giới hạn, Product Hunt, G2 | Reddit, Trustpilot, G2, Capterra | USD |
| `--us` | Google, Amazon, Crunchbase | Reddit, Trustpilot, BBB | USD |

---

## Khi nào dùng

- Trước khi build offer để tránh copy y chang đối thủ
- Khi tìm khoảng trống thị trường (`gap-analysis` chạy sau)
- Khi cần benchmark giá, tính năng, chất lượng service
- Định kỳ mỗi quý để cập nhật thị trường

---

## Live Research Protocol

**Quan trọng:** Fetch thực tế, không đoán dựa trên kiến thức cũ.

### Search queries tìm đối thủ (thị trường VN)
```
"[keyword] khóa học site:*.vn"              → đối thủ giáo dục
"[keyword] mua ngay site:*.vn"              → đối thủ bán hàng
"[keyword] Facebook page Vietnam"           → đối thủ social
"[niche] top [năm hiện tại] Vietnam"        → tổng quan thị trường
"[keyword] ads site:facebook.com/ads/library" → đối thủ đang chạy ads
```

### Search queries tìm đối thủ (thị trường Global)
```
"best [niche] tools [năm hiện tại]"         → review sites
"[niche] alternatives reddit"              → community so sánh
"[niche] site:producthunt.com"             → SaaS / digital products
"[keyword] competitors g2.com"             → B2B tools
"[niche] affiliate program"               → ai đang promote = có sản phẩm tốt
```

### Web Fetch khi cần sâu hơn
- Fetch sales page / pricing page đối thủ → giá thực tế, gói, upsell
- Fetch Facebook Ad Library → creative đang chạy, messaging
- Fetch Google/Shopee reviews → sentiment khách hàng
- Fetch SimilarWeb → ước tính traffic và nguồn traffic

---

## Quy trình 5 giai đoạn

### Giai đoạn 1 — Scout (Tìm đối thủ)

Mục tiêu: Lập danh sách 10–20 đối thủ, phân loại theo tier.

**Phân loại 3 tier:**
- **Tier 1** — Đối thủ trực tiếp: cùng sản phẩm, cùng khách hàng mục tiêu (3–5 người)
- **Tier 2** — Đối thủ gián tiếp: giải pháp thay thế khác (5–10 người)
- **Tier 3** — Đối thủ khát vọng: thương hiệu lớn hơn để học hỏi (2–3 người)

**Output giai đoạn 1:** Danh sách đối thủ phân tier, kèm link và mô tả ngắn.

---

### Giai đoạn 2 — Map (Lập bản đồ cạnh tranh)

Mục tiêu: Xem toàn bộ thị trường trên 1 bản đồ 2 chiều.

**Chọn 2 trục phù hợp niche, ví dụ:**
- Trục X: Giá thấp ↔ Giá cao
- Trục Y: Cơ bản ↔ Chuyên sâu

Đặt mỗi đối thủ lên bản đồ. Tìm vùng đông đúc (Red Ocean) và vùng trống (Blue Ocean).

**Output giai đoạn 2:** Competitive landscape map + vị trí tiềm năng cho anh/chị.

---

### Giai đoạn 3 — Compare (Phân tích chi tiết)

Mục tiêu: Hiểu sâu 3–5 đối thủ Tier 1 trên 8 chiều.

**8 chiều phân tích:**

1. **Offer & Sản phẩm** — Họ bán gì? Gói nào? USP là gì? Upsell?
2. **Định giá** — Giá niêm yết, discount, payment plan (VND/USD tùy thị trường)
3. **Target audience** — Họ đang nói với ai? Ngôn ngữ, tone, ví dụ dùng
4. **Messaging & Positioning** — Tagline chính, benefit nhấn mạnh, sợ hãi/khát vọng khai thác
5. **Marketing channels** — Kênh nào? Loại content nào? Có chạy ads?
6. **Sales process** — Funnel: lead → sale diễn ra thế nào? Free content / webinar / DM?
7. **Customer experience** — Hỗ trợ qua đâu? Có community? Onboarding?
8. **Social proof** — Bao nhiêu testimonial? Số follower, học viên, đơn hàng? Rating?

**Output giai đoạn 3:** Profile chi tiết mỗi đối thủ Tier 1 trên 8 chiều.

---

### Giai đoạn 4 — SWOT & Sentiment

Mục tiêu: Tìm điểm yếu thực sự qua mắt khách hàng của đối thủ.

**SWOT nhanh cho mỗi đối thủ:**
- S: họ làm tốt gì?
- W: họ yếu ở đâu?
- O: đâu là cơ hội mình có thể vào?
- T: nếu họ cải thiện điểm yếu thì sao?

**Phân tích sentiment — đọc review thực tế:**
- Facebook page: comment bài đăng gần nhất
- Google Maps / Google Business: review 1–3 sao
- Shopee / Tiki / Amazon: review tiêu cực
- Group Facebook / Reddit: ai phàn nàn về đối thủ này?

**Output giai đoạn 4:** SWOT table + top 5 pain point của khách hàng đối thủ.

---

### Giai đoạn 5 — Position (Định vị)

Mục tiêu: Xác định vị trí khác biệt dựa trên dữ liệu thực tế.

**5 loại differentiation gap:**
1. Feature gap — tính năng / nội dung họ chưa có
2. Price gap — phân khúc giá chưa ai phục vụ tốt
3. Audience gap — nhóm khách hàng họ bỏ qua
4. Experience gap — trải nghiệm tốt hơn có thể cung cấp
5. Delivery gap — cách giao hàng / hỗ trợ khác biệt

**Positioning statement:**
```
Cho [target audience],
[Tên thương hiệu] là [category]
cung cấp [key benefit],
khác với [đối thủ] ở chỗ [differentiator].
```

**Output giai đoạn 5:** Positioning statement + 3–5 điểm khác biệt dùng được ngay trong copy.

---

## Self-Validation (chạy trước khi trả output)

- [ ] Phân tích được ít nhất 3 đối thủ Tier 1 đủ 8 chiều
- [ ] Sentiment data lấy từ review thực tế (không phải đoán)
- [ ] Competitive landscape map có ít nhất 1 vùng trống rõ ràng
- [ ] Positioning statement đã được kiểm tra: không giống y chang đối thủ nào trong danh sách

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Không tìm được đối thủ (<3) | Mở rộng sang Tier 2 (giải pháp thay thế), hoặc tìm ở thị trường global tương tự |
| Đối thủ quá nhiều (>20) | Focus vào top 5 Tier 1 có doanh thu ước tính cao nhất, note rõ "thị trường đông" |
| Không có review / sentiment data | Dùng comment Facebook + YouTube như nguồn thay thế |
| Đối thủ không công khai giá | Fetch pricing page, nếu không có → note "giá ẩn = yêu cầu liên hệ = thường B2B / cao cấp" |
| Niche quá mới, đối thủ nước ngoài là chính | Phân tích đối thủ nước ngoài và note "anh/chị có thể là người đầu tiên làm tại VN" |

---

## Tools

### Built-in
- **Web Search** — tìm thông tin công khai về đối thủ
- **Web Fetch** — đọc sales page, pricing, review của đối thủ

### Tham khảo thủ công
- Facebook Ad Library: `facebook.com/ads/library`
- SimilarWeb: `similarweb.com` — ước tính traffic
- G2 / Capterra / Trustpilot: review sản phẩm B2B
- Shopee / Tiki (VN) / Amazon (Global): review sản phẩm

### Apify REST API — Spy social đối thủ tự động

Token đã cấu hình tại `.env.local` → `APIFY_TOKEN`.

| Mục tiêu | Actor | Input |
|---|---|---|
| Kéo toàn bộ bài đăng fanpage đối thủ | `apify~facebook-posts-scraper` | `startUrls[].url` = URL fanpage |
| Phân tích TikTok đối thủ | `clockworks~free-tiktok-scraper` | `profiles[]` = username TikTok |
| Phân tích kênh YouTube đối thủ | `streamers~youtube-scraper` | `startUrls[].url` = URL kênh |
| Scrape Instagram đối thủ | `apify~instagram-post-scraper` | `directUrls[]` = URL profile |

**Khi nào trigger Apify trong competitor-spy:**
- Giai đoạn 3 (Compare): cần xem toàn bộ content mix của đối thủ (loại bài, chủ đề, engagement)
- Giai đoạn 4 (SWOT & Sentiment): cần đọc comment thực tế → lấy từ posts của đối thủ

**Flow chuẩn:**
1. POST `/v2/acts/{actor}/runs?token=$APIFY_TOKEN` + `{"startUrls":[{"url":"URL"}],"resultsLimit":20}`
2. Poll đến `SUCCEEDED`
3. GET dataset → phân tích top/bottom posts, engagement pattern, chủ đề hay dùng

---

## Output chuẩn

**Competitor Intelligence Brief** gồm:

1. **Competitive landscape map** — bản đồ 2 chiều, xác định vùng trống
2. **Top 3 đối thủ Tier 1** — profile đầy đủ 8 chiều
3. **Competitive matrix** — bảng so sánh ngang tất cả đối thủ
4. **SWOT summary** — điểm mạnh/yếu nổi bật nhất
5. **Top 5 pain point của khách hàng đối thủ** — từ review thực tế
6. **Positioning recommendation** — vị trí khác biệt được đề xuất
7. **Recommended Next Step** — skill tiếp theo trong flywheel

---

## Chỉ số thành công

- Phân tích được ít nhất 3 đối thủ Tier 1 đủ 8 chiều
- Xác định được ít nhất 1 vùng trống trên competitive landscape map
- Có ít nhất 5 pain point thực tế từ review khách hàng đối thủ
- Viết được positioning statement hoàn chỉnh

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
| `gap-analysis` | Alex | S1 | Profile đối thủ → tìm khoảng trống cụ thể |
| `offer-packaging` | Max | S4 | Điểm yếu đối thủ + positioning → đóng gói offer khác biệt |
| `copywriting` | Max | S4 | Messaging đối thủ → viết copy đánh đúng điểm khác biệt |
| `sales-page-blueprint` | Max | S4 | SWOT + pain point → cấu trúc sales page |
| `objection-handler` | Max | S4 | Pain point khách hàng đối thủ → xử lý objection |
| `paid-ad-copy-writer` | Mary | S7 | Ad copy đối thủ → viết bản tốt hơn |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `market-research` | Alex | S1 | Danh sách đối thủ sơ bộ → phân tích sâu hơn |
| `niche-validator` | Alex | S1 | Niche đã validate → focus spy đúng đối thủ |
| `revenue-report` | Nova | S6 | Revenue data → cập nhật benchmark giá đối thủ |
| `self-improver` | Mary | S8 | Đề xuất tối ưu → cải tiến framework phân tích |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Muốn tìm khoảng trống cụ thể để vào | `gap-analysis` | `/alex gap [niche]` |
| Sẵn sàng đóng gói offer ngay | `offer-packaging` | `/max offer [niche]` |
| Cần hiểu khách hàng mục tiêu sâu hơn | `audience-profiling` | `/alex audience [niche]` |
