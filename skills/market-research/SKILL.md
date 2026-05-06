---
name: market-research
description: Nghiên cứu thị trường toàn diện theo 4 giai đoạn — từ khám phá niche đến quyết định Đáng làm / Bỏ qua có số liệu thực tế. Vietnam-first, hỗ trợ cả thị trường global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [research, market, niche, vietnam, global, validation, flywheel]
---

# Market Research

Skill nghiên cứu thị trường chuyên sâu, **Vietnam-first nhưng không giới hạn**. Chạy khi anh/chị cần hiểu một niche mới trước khi đầu tư thời gian và tiền bạc.

---

## Input Schema

Trước khi chạy, thu thập thông tin sau (hỏi nếu chưa rõ — tối đa 2 câu):

```
niche:      string     # Niche / ngành hàng muốn nghiên cứu (bắt buộc)
market:     string     # --vn | --global | --us | --sg | --th | --sea  (mặc định: --vn)
platform:   string     # Nơi anh/chị sẽ bán / đăng content (TikTok, Facebook, YouTube, Blog...)
goal:       string     # Mục tiêu: "thử nghiệm" | "side income" | "kinh doanh chính"
avoid:      string[]   # Niche hoặc chủ đề muốn loại trừ
```

Nếu user nói "cứ tìm cho tôi" → mặc định: niche AI tools, market --vn, platform TikTok/Facebook, goal side income.

---

## Chọn thị trường

Nhận diện thị trường theo thứ tự ưu tiên:
1. **Flag rõ ràng** — `--vn`, `--global`, `--us`, `--sg`, `--th`, v.v.
2. **Ngôn ngữ tự nhiên** — "thị trường Mỹ", "global", "quốc tế", "Đông Nam Á"
3. **Mặc định** — `--vn` nếu không có chỉ định nào

| Flag | Thị trường | Marketplace chính | Diễn đàn chính | Tiền tệ |
|---|---|---|---|---|
| `--vn` | Việt Nam | Shopee, Tiki | vozforums, Facebook Group VN | VND |
| `--global` | Toàn cầu | Amazon, Gumroad, AppSumo | Reddit, Quora | USD |
| `--us` | Mỹ | Amazon US, Etsy | Reddit, Trustpilot | USD |
| `--sg` | Singapore | Lazada SG, Shopee SG | HardwareZone | SGD |
| `--th` | Thái Lan | Lazada TH, Shopee TH | Pantip | THB |
| `--sea` | Đông Nam Á | Shopee, Lazada đa quốc gia | Facebook Group SEA | USD |

> Nếu flag không có trong bảng, tự suy luận marketplace + diễn đàn phù hợp với quốc gia đó.

---

## Khi nào dùng

- Bắt đầu kinh doanh mới, chưa chọn được niche
- Muốn mở rộng sang ngành hàng / phân khúc khác
- Cần số liệu thực tế để thuyết phục bản thân hoặc đối tác
- Kết hợp với `/alex validate` sau khi có kết quả

---

## Live Research Protocol

**Quan trọng:** Dùng Web Search và Web Fetch để lấy data thực — không đoán, không dùng kiến thức cũ.

### Search queries chạy ngay (thị trường VN)
```
"[niche] thị trường Việt Nam 2024 2025"          → Quy mô, xu hướng
"[niche] khó khăn site:vozforums.com"             → Pain points
"[niche] có ai dùng không site:facebook.com"      → Community validation
"[niche] shopee bán chạy nhất"                    → Marketplace demand
"[niche] khóa học học viên"                       → Education market
"[niche keyword] xu hướng tăng"                   → Trend direction
```

### Search queries chạy ngay (thị trường Global)
```
"[niche] market size 2024 2025"                   → Market sizing
"[niche] problems site:reddit.com"                → Pain points + sentiment
"[niche] frustrated site:quora.com"               → Unmet needs
"[niche] amazon best seller"                      → Marketplace demand
"[niche] course udemy students enrolled"          → Education market
"[niche keyword] google trends rising"            → Trend direction
```

### Web Fetch khi cần sâu hơn
- Fetch trang pricing đối thủ → lấy mức giá thực tế
- Fetch review aggregator (Google Maps, Trustpilot) → sentiment + complaint patterns
- Fetch marketplace listings → volume bán + khoảng giá
- Fetch Facebook Ad Library → có ai chạy ads không, messaging họ dùng gì

---

## Quy trình 4 giai đoạn

### Giai đoạn 1 — Discover (Khám phá)

Mục tiêu: Tìm 10–15 niche tiềm năng, phân theo 3 tier.

**Tier A — Trending (cầu cao, đang tăng nhanh)**
Tìm niche có momentum: AI tools, health tech, fintech, remote work, creator economy, edtech VN.
Dấu hiệu: search tăng >30% YoY, nhiều video viral trong 6 tháng gần nhất.

**Tier B — Evergreen (cầu ổn định, đã có người mua)**
Niche luôn có cầu: tài chính cá nhân, học ngoại ngữ, sức khỏe & fitness, marketing online, phần mềm kinh doanh.

**Tier C — Micro-niche (hẹp, ít cạnh tranh, intent cao)**
Kết hợp vertical + persona: "AI tools cho kế toán", "Tiếng Anh cho kỹ sư IT", "Dropship mỹ phẩm cho bà mẹ bỉm sữa".
Dùng `web_search "[vertical] [persona] khóa học"` để khám phá.

**Bước 1.1 — Lập danh sách pain point**

*Thị trường VN:*
- `[niche] khó khăn site:vozforums.com`
- `[niche] có ai dùng không site:facebook.com`
- Review 1–2 sao trên Shopee / Tiki / Google Maps

*Thị trường Global:*
- `[niche] problems site:reddit.com`
- `[niche] frustrated site:quora.com`
- `[niche] reviews site:trustpilot.com`

*Chung:*
- Lướt group Facebook lớn liên quan (>10K thành viên), đọc các bài than phiền / hỏi han

**Bước 1.2 — Theo dõi xu hướng**
- Google Trends: so sánh 5 năm, xem tính mùa vụ — set `geo=VN` cho VN, bỏ geo filter nếu global
- TikTok: search hashtag liên quan, lọc theo "Trending"
- YouTube: xem video nào 1M+ view trong 6 tháng gần nhất

**Bước 1.3 — Marketplace signals**

*Thị trường VN:*
- Shopee: tìm category, lọc "Bán chạy nhất", xem BSR top 20
- Tiki: xem sách / khóa học bán chạy để đo nhu cầu học

*Thị trường Global:*
- Amazon Best Sellers: xem BSR top 20 theo category
- Gumroad / AppSumo: sản phẩm số đang bán chạy
- Product Hunt: sản phẩm được upvote nhiều

*Chung:*
- Udemy: course nào nhiều học viên + rating cao (có filter theo ngôn ngữ / quốc gia)

**Output giai đoạn 1:** Danh sách 10–15 niche, gắn tier A/B/C, kèm mô tả ngắn và nguồn.

---

### Giai đoạn 2 — Validate (Xác nhận)

Mục tiêu: Loại bớt còn 3–5 niche đáng tiếp tục.

**Bước 2.1 — Kiểm tra cầu thực tế**
- Google Keyword Planner: volume tìm kiếm, CPC, mức cạnh tranh quảng cáo — chọn đúng quốc gia target
- Facebook Ad Library: có ai đang chạy ads trong niche này không?
- Số lượng group Facebook + thành viên + tần suất đăng bài

**Bước 2.2 — Kiểm tra khả năng trả tiền**
- Sản phẩm tương tự giá bao nhiêu? (VND nếu VN / USD nếu global)
- Có khóa học / dịch vụ / sản phẩm số đang bán không?
- Khách hàng có thói quen mua online chưa?

**Bước 2.3 — Sơ bộ cạnh tranh**
- Thị trường VN: Google `[keyword] site:*.vn` — bao nhiêu kết quả?
- Thị trường Global: Google `[keyword]`, xem top 10 kết quả
- 3–10 đối thủ = sweet spot; <3 quá sớm; >20 quá đông

**Output giai đoạn 2:** 3–5 niche được xác nhận có cầu thực, kèm điểm sơ bộ và tier.

---

### Giai đoạn 3 — Size (Định lượng)

Mục tiêu: Ước lượng quy mô thị trường và tiềm năng doanh thu.

**TAM / SAM / SOM (đơn giản hóa):**
- **TAM** — Tổng nhu cầu: tổng lượt tìm kiếm/tháng × tỷ lệ chuyển đổi ngành (1–3%)
- **SAM** — Phân khúc anh/chị phục vụ được: lọc theo địa lý, giá, platform
- **SOM** — Phần thực tế có thể chiếm trong 12 tháng: thường 1–5% SAM khi mới vào

**Ước tính doanh thu:**
```
Doanh thu tháng = Lượt tìm kiếm × CR% × Giá trung bình

Ví dụ VN:     5.000 lượt/tháng × 2% × 500.000 VND  = 50.000.000 VND/tháng (TAM)
Ví dụ Global: 50.000 lượt/tháng × 1% × $49 USD      = $24.500 USD/tháng (TAM)
```
Dùng VND cho thị trường Việt Nam, USD cho thị trường nước ngoài — ghi rõ đơn vị trong report.

**Output giai đoạn 3:** Market sizing report — TAM/SAM/SOM kèm giả định rõ ràng.

---

### Giai đoạn 4 — Decide (Quyết định)

Mục tiêu: Chọn 1 niche để triển khai, hoặc từ chối với lý do cụ thể.

**Bảng chấm điểm đa tiêu chí (mỗi tiêu chí 0–10):**

| Tiêu chí | Trọng số | Niche A | Niche B | Niche C |
|---|---|---|---|---|
| Quy mô cầu | 25% | | | |
| Xu hướng tăng trưởng | 20% | | | |
| Mức cạnh tranh (thấp = tốt) | 20% | | | |
| Tiềm năng monetization | 20% | | | |
| Phù hợp với anh/chị | 15% | | | |
| **Tổng** | 100% | | | |

Ngưỡng quyết định: **≥7.0 = Đáng làm** / **5.0–6.9 = Đáng thử** / **<5.0 = Bỏ qua**

**Đánh giá rủi ro:**
- Thị trường có phụ thuộc vào mùa vụ không?
- Có rào cản pháp lý, giấy phép không?
- Platform có thể thay đổi thuật toán ảnh hưởng không?

**Output giai đoạn 4:** Quyết định Đáng làm / Đáng thử / Bỏ qua + chiến lược vào thị trường nếu Go.

---

## Self-Validation (chạy trước khi trả output)

Trước khi trình bày kết quả, tự kiểm tra 4 điểm sau. Nếu điểm nào fail → sửa output trước, không báo cho user:

- [ ] Cầu thực được xác nhận từ ít nhất 3 nguồn độc lập
- [ ] Niche được chọn có ít nhất 3–5 đối thủ đang kiếm được tiền (too few = thị trường chưa có)
- [ ] Điểm cạnh tranh phản ánh đúng phân tích SERP / marketplace thực tế
- [ ] TAM/SAM/SOM có con số cụ thể, không để "tiềm năng cao" mà không có số

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Niche quá rộng (ví dụ: "sức khỏe") | Chia thành 5–8 micro-niche, score từng cái, present dưới dạng lưới |
| Niche quá hẹp (ví dụ: "yoga cho người thuận tay trái") | Mở rộng 1 chiều và present spectrum các lựa chọn |
| Không tìm được đối thủ (<3) | Vẫn present niche nhưng flag rõ "thị trường còn rất sơ khai — rủi ro cao" |
| Niche bão hòa (>20 đối thủ mạnh) | Không từ chối thẳng — tìm góc micro-niche ít cạnh tranh hơn bên trong |
| Không có số liệu VN (niche mới hoàn toàn) | Dùng số liệu global rồi ước tính tỷ lệ thâm nhập VN ~10–15% so với global |
| User chọn niche anh/chị đã biết có vấn đề | Trình bày rủi ro trước, sau đó hỏi anh/chị có muốn tiếp tục không |

---

## Tools

### Built-in (luôn dùng)
- **Web Search** — tìm số liệu thị trường, xu hướng, đối thủ
- **Web Fetch** — đọc nội dung trang đối thủ, marketplace, diễn đàn

### Tham khảo thủ công
- Google Trends VN: `trends.google.com/trends/?geo=VN`
- Google Trends Global: `trends.google.com/trends/` (bỏ geo filter)
- Google Keyword Planner: `ads.google.com/home/tools/keyword-planner`
- Facebook Ad Library: `facebook.com/ads/library`
- Shopee / Tiki: tìm theo category, lọc bán chạy (thị trường VN)
- Amazon Best Sellers: `amazon.com/best-sellers` (thị trường global)
- Gumroad Discover: `discover.gumroad.com` (sản phẩm số global)
- AnswerThePublic: `answerthepublic.com`

### Tùy chọn — Apify MCP
Dùng khi cần scrape số lượng lớn (>50 sản phẩm/bài đăng):
- `apify/facebook-posts-scraper` — bài đăng group Facebook
- `clockworks/free-tiktok-scraper` — video TikTok theo hashtag

---

## Tài liệu tham khảo

- [Market Analysis Framework](./references/market-analysis-framework.md) — PESTEL, Five Forces, TAM/SAM/SOM chi tiết
- [Niche Validation Checklist](./references/niche-validation-checklist.md) — 10 tiêu chí + scoring VN
- [Keyword Demand Guide](./references/keyword-demand-guide.md) — 5 bước keyword research chuyên sâu

---

## Best Practices

1. **Triangulate** — Mỗi insight phải có ít nhất 3 nguồn xác nhận
2. **Số liệu tươi** — Ưu tiên data trong 12 tháng gần nhất
3. **Tránh confirmation bias** — Chủ động tìm bằng chứng phản bác niche yêu thích
4. **Đặt deadline** — Mỗi giai đoạn tối đa 2 ngày, tránh phân tích vô tận
5. **Cụ thể hóa số tiền** — Mọi ước tính doanh thu đều ghi con số cụ thể (VND nếu VN, USD nếu global)
6. **Competitor validates demand** — Đối thủ đang kiếm tiền = thị trường có thực, không phải lý do để tránh
7. **Cập nhật định kỳ** — Research sau 3–6 tháng nên chạy lại vì thị trường số thay đổi nhanh

---

## Output chuẩn

Khi hoàn thành, xuất **Market Research Report** gồm:

1. **Tóm tắt điều hành** (½ trang) — kết luận chính và khuyến nghị
2. **Bức tranh thị trường** — quy mô, xu hướng, tốc độ tăng trưởng
3. **Phân khúc khách hàng** — 2–3 persona chính, pain points
4. **Tổng quan cạnh tranh** — top 5 đối thủ, vị trí của họ, tier A/B/C
5. **Phân tích cơ hội** — khoảng trống thị trường
6. **Đánh giá rủi ro** — 3–5 rủi ro chính và cách giảm thiểu
7. **Quyết định Đáng làm / Đáng thử / Bỏ qua** + bước tiếp theo nếu Go
8. **Recommended Next Step** — skill tiếp theo trong flywheel (xem bên dưới)

---

## Chỉ số thành công

- Ít nhất 3 nguồn xác nhận cầu thực tế
- Có số liệu TAM/SAM/SOM cụ thể (VND hoặc USD tùy thị trường target)
- Xác định được ít nhất 1 khoảng trống đối thủ chưa khai thác
- Điểm scoring ≥ 7.0/10 nếu kết luận Đáng làm

---

## Flywheel Connections

```
S1 Research (Alex) → S2 Content (Maya) → S4 Conversion (Max) → S5 Delivery (Kai)
                                                                        ↓
S8 Meta (Mary) ←── S7 Automation (Mary) ←── S6 Analytics (Nova) ←────────
```

### Feeds Into (output của skill này dùng làm input cho)

| Skill | Agent | Giai đoạn | Dữ liệu truyền đi |
|---|---|---|---|
| `keyword-research` | Alex | S1 | Niche đã validate → tìm keyword |
| `competitor-spy` | Alex | S1 | Danh sách đối thủ đã phát hiện → phân tích sâu |
| `gap-analysis` | Alex | S1 | Bức tranh thị trường → tìm khoảng trống |
| `audience-profiling` | Alex | S1 | Niche + persona sơ bộ → lập hồ sơ chi tiết |
| `niche-validator` | Alex | S1 | Niche shortlist → chạy checklist 10 tiêu chí |
| `affiliate-program-search` | Alex | S1 | Niche đã chọn → tìm chương trình affiliate |
| `tiktok-script-writer` | Maya | S2 | Niche + pain points → viết script |
| `viral-post-writer` | Maya | S2 | Niche + insight thị trường → viết bài |
| `content-pillar-atomizer` | Maya | S2 | Niche + audience → xây content pillar |
| `offer-packaging` | Max | S4 | Niche + market sizing + pain points → đóng gói offer |

### Fed By (skill này nhận data từ)

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `revenue-report` | Nova | S6 | Doanh thu thực tế → validate lại TAM/SAM/SOM ước tính |
| `conversion-tracker` | Nova | S6 | Conversion rate thực → calibrate scoring model |
| `social-analytics` | Nova | S6 | Engagement data → xác nhận niche có audience thực |
| `self-improver` | Mary | S8 | Đề xuất tối ưu → nâng cấp quy trình research |

### Recommended Next Skill

Sau khi có kết quả market-research, gợi ý bước tiếp theo dựa vào tình huống:

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Muốn validate kỹ hơn trước khi đầu tư | `niche-validator` | `/alex validate [niche]` |
| Cần hiểu khách hàng sâu hơn | `audience-profiling` | `/alex audience [niche]` |
| Muốn tìm khoảng trống cụ thể | `gap-analysis` | `/alex gap [niche]` |
| Sẵn sàng làm content ngay | `tiktok-script-writer` | `/maya tiktok [niche]` |
| Sẵn sàng làm offer ngay | `offer-packaging` | `/max offer [niche]` |
