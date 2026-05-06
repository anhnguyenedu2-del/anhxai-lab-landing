---
name: audience-profiling
description: Lập hồ sơ khách hàng mục tiêu chi tiết — demographics, psychographics, pain points, hành vi mua hàng. Vietnam-first, hỗ trợ global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [audience, persona, customer, research, vietnam, global]
---

# Audience Profiling

Skill lập hồ sơ khách hàng mục tiêu. Chạy khi anh/chị cần hiểu rõ mình đang bán cho ai — để Maya viết đúng content, Max viết đúng copy, Mary target đúng đối tượng.

---

## Input Schema

```
niche:      string    # Niche / sản phẩm cần profile audience (bắt buộc)
market:     string    # --vn | --global | --us | --sg | ... (mặc định: --vn)
platform:   string    # Nơi sẽ tiếp cận họ: TikTok / Facebook / YouTube / Email (tuỳ chọn)
persona_count: number # Số lượng persona cần tạo: 1–3 (mặc định: 2)
depth:      string    # "quick" (1–2 persona cơ bản) | "full" (3 persona đầy đủ, mặc định)
```

Nếu thiếu → hỏi tối đa 2 câu, sau đó thực thi với default.

---

## Chọn thị trường

| Flag | Nguồn demographics | Nguồn sentiment | Tiền tệ thu nhập |
|---|---|---|---|
| `--vn` | Facebook Audience Insights VN, group Facebook VN | vozforums, Shopee review, comment TikTok VN | VND |
| `--global` | Reddit demographics, Quora, SimilarWeb | Reddit, Trustpilot, G2, Quora | USD |
| `--us` | Reddit, US Census proxies, Quora | Reddit, BBB, Trustpilot | USD |
| `--sg` | Reddit r/singapore, Quora | HardwareZone, Reddit | SGD |

---

## Khi nào dùng

- Trước khi viết bất kỳ content hoặc copy nào
- Khi thấy ads chạy không hiệu quả — thường do sai đối tượng
- Khi muốn mở rộng sang phân khúc mới
- Cung cấp input cho Maya và Max

---

## Live Research Protocol

**Quan trọng:** Pain points và quotes phải đến từ dữ liệu thực — không sáng tác.

### Search queries tìm pain points (thị trường VN)
```
"[niche] khó khăn nhất là gì site:facebook.com"     → pain points từ community
"[niche] tôi không biết làm sao site:tiktok.com"    → confusion points
"[niche] mãi không làm được"                         → frustration signals
"[niche] thất vọng review site:shopee.vn"            → purchase regret
"người làm [niche] thu nhập bao nhiêu Vietnam"       → demographics
```

### Search queries tìm pain points (thị trường Global)
```
"[niche] frustrating site:reddit.com"                → emotional pain points
"I wish [niche product] could site:reddit.com"       → feature desires
"[niche] beginners mistakes"                         → newbie pain points
"[niche] vs [alternative] reddit"                    → decision-making insight
"[target persona] problems with [niche]"             → persona-specific pain
```

### Web Fetch khi cần sâu hơn
- Fetch group Facebook lớn → đọc 20–30 bài nhiều comment nhất → trích dẫn thực tế
- Fetch review Shopee / Amazon → đọc review 1–3 sao để lấy quotes chính xác
- Fetch Reddit / Voz thread nhiều upvote nhất → người thực đang nói gì
- Fetch YouTube comment → người xem muốn biết thêm gì?

---

## Quy trình 4 bước

### Bước 1 — Demographics (Nhân khẩu học)

| Thông tin | Chi tiết cần có |
|---|---|
| Độ tuổi | Khoảng chính + khoảng phụ |
| Giới tính | % nam / nữ (ước tính từ nguồn thực tế) |
| Địa lý | Tỉnh thành trọng điểm; thành thị hay nông thôn |
| Thu nhập | Mức thu nhập tháng (VND hoặc USD tùy market) |
| Nghề nghiệp | Top 3–5 nghề phổ biến nhất |
| Trình độ | Học vấn; mức độ hiểu biết về niche |
| Tình trạng | Có ảnh hưởng đến thời gian và priority không? |

**Cách thu thập:**
- Facebook Audience Insights, group Facebook: xem profile người hay đăng bài
- Web Search: `[niche] người Việt độ tuổi thống kê`
- Reddit / Quora: xem profile người comment trong subreddit liên quan

---

### Bước 2 — Psychographics (Tâm lý học)

**Mục tiêu & Khát vọng:**
- Họ muốn đạt được gì trong 12 tháng tới?
- Thành công trông như thế nào với họ?
- Họ so sánh bản thân với ai? Muốn trở thành ai?

**Nỗi sợ & Rào cản:**
- Điều gì khiến họ chần chừ không hành động?
- Rào cản lớn nhất (tiền / thời gian / kỹ năng / tin tưởng)?

**Pain Points — 3 cấp độ:**
- **Surface pain** — Triệu chứng bề mặt: "tôi không có thời gian"
- **Deep pain** — Nguyên nhân thực: "tôi không biết ưu tiên gì"
- **Identity pain** — Đau ở cốt lõi: "tôi sợ mình không đủ giỏi"

**Cách thu thập:** Comment Facebook / TikTok, review Shopee/Tiki, forum / Voz / Reddit, khảo sát nhanh (Google Form, Zalo poll).

---

### Bước 3 — Behavior (Hành vi)

**Hành vi online:**
- Nền tảng hay dùng nhất
- Thời điểm online nhiều nhất
- Loại content tiêu thụ: video ngắn / video dài / bài viết / podcast
- Cách tìm kiếm thông tin: Google / hỏi bạn bè / xem KOL

**Hành vi mua hàng:**
- Mua kênh nào; quyết định mua trong bao lâu?
- Cần bao nhiêu lần "chạm" trước khi mua? (thường 5–12 lần)
- Dễ bị ảnh hưởng bởi: review người quen / KOL / con số / deadline

**Rào cản mua đặc thù (thị trường VN):**
- Ngại chuyển khoản không thấy mặt người bán → cần social proof mạnh
- So sánh giá nhiều nơi → cần anchor giá + bonus
- Hỏi ý kiến người thân trước → cần script cho lúc khách "về hỏi vợ/chồng"
- Sợ mua xong không dùng được → cần guarantee / trial

---

### Bước 4 — Persona (Tổng hợp thành nhân vật)

Tạo 2–3 persona đại diện, mỗi persona gồm:

```
Tên: [Tên thật, không phải "Khách hàng A"]
Tuổi: [X tuổi]
Nghề: [Cụ thể]
Thu nhập: [X VND/tháng hoặc USD/năm]
Sống ở: [Thành phố / Quốc gia]
Tình trạng: [Độc thân / Có gia đình / Có con nhỏ]

Một ngày của họ:
[Mô tả 3–4 câu về ngày điển hình]

Họ muốn:
- [Mục tiêu 1]
- [Mục tiêu 2]

Họ sợ:
- [Nỗi sợ 1]
- [Nỗi sợ 2]

Câu họ hay nói:
"[Quote thực tế, lấy từ comment / review / forum — ghi nguồn]"

Lý do họ mua: [1–2 câu]
Lý do họ không mua: [1–2 câu]
Kênh để tiếp cận: [Platform + loại content phù hợp]
```

---

## Self-Validation (chạy trước khi trả output)

- [ ] Ít nhất 2 persona đầy đủ với quote thực tế (có ghi nguồn: từ comment/review nào)
- [ ] Top 10 pain points đến từ dữ liệu thực (ghi rõ nguồn: Facebook group / Shopee review / Reddit)
- [ ] Demographics có ít nhất 2 nguồn xác nhận (không phải 1 nguồn duy nhất)
- [ ] "Ngôn ngữ của họ" — dùng được thẳng vào headline / copy mà không cần chỉnh

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Audience quá rộng (ví dụ: "tất cả mọi người") | Hỏi anh/chị muốn bắt đầu với phân khúc nào, hoặc tạo 3 persona riêng biệt cho từng nhóm |
| Không tìm được data VN cụ thể | Dùng data global → điều chỉnh income (VN trung bình 10–15% income của US) và ghi chú |
| Niche quá mới, chưa có community | Phân tích audience của adjacent niche gần nhất và note "dự đoán dựa trên niche tương tự" |
| Persona trùng nhau (không đủ khác biệt) | Chọn trục differentiation rõ hơn: mức độ kinh nghiệm / mục tiêu / ngân sách |
| Demographics quá chung chung | Đào sâu 1 chiều cụ thể: nghề nghiệp → phân tích theo nghề; tuổi → phân tích theo giai đoạn sống |

---

## Tools

### Built-in
- **Web Search** — tìm thông tin nhân khẩu học, hành vi người dùng
- **Web Fetch** — đọc comment, review, thread forum để lấy quotes thực tế

### Tham khảo thủ công
- Facebook Audience Insights: `facebook.com/business/insights/tools/audience`
- Zalo Official Account Insights
- Google Analytics (nếu có website)
- Survey: Google Form, Typeform (miễn phí)

### Tùy chọn — Apify MCP
- `apify/facebook-posts-scraper` — kéo comment bài đăng group để phân tích ngôn ngữ thực

---

## Output chuẩn

**Audience Profile Report** gồm:

1. **Demographics summary** — bảng tổng hợp nhân khẩu học có nguồn
2. **Top 10 pain points** — xếp theo mức độ đau, có quote thực tế + nguồn
3. **2–3 persona cards** — mỗi persona đầy đủ theo template
4. **"Ngôn ngữ của họ"** — 10–15 cụm từ thực tế dùng thẳng vào copy
5. **Channel map** — nền tảng nào, giờ nào, loại content nào
6. **Recommended Next Step** — skill tiếp theo trong flywheel

---

## Chỉ số thành công

- Có ít nhất 2 persona đầy đủ, mỗi cái có tên thật và quote thực tế có nguồn
- Top 10 pain points đến từ dữ liệu thực (không phải đoán)
- Xác định được ít nhất 3 kênh cụ thể để tiếp cận
- "Ngôn ngữ của họ" có thể dùng thẳng vào headline / copy mà không cần chỉnh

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
| `tiktok-script-writer` | Maya | S2 | Persona + pain points → viết hook đúng audience |
| `viral-post-writer` | Maya | S2 | "Ngôn ngữ của họ" → viết bài đúng tone |
| `lead-magnet-builder` | Maya | S2 | Pain points sâu nhất → tạo lead magnet đúng nhu cầu |
| `content-pillar-atomizer` | Maya | S2 | Channel map → phân phối content đúng platform |
| `copywriting` | Max | S4 | Identity pain + trigger mua → viết copy chuyển đổi cao |
| `sales-page-blueprint` | Max | S4 | Persona + objections → cấu trúc sales page |
| `objection-handler` | Max | S4 | Rào cản mua hàng → xử lý objection cụ thể |
| `email-automation-builder` | Mary | S7 | Persona + hành vi → phân khúc email sequence |
| `paid-ad-copy-writer` | Mary | S7 | Demographics + pain points → target ads chính xác |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `market-research` | Alex | S1 | Persona sơ bộ → phân tích sâu hơn |
| `niche-validator` | Alex | S1 | Niche đã chọn → profile đúng audience mục tiêu |
| `social-analytics` | Nova | S6 | Demographic thực từ analytics → cập nhật persona |
| `conversion-tracker` | Nova | S6 | Persona nào convert tốt nhất → focus research |
| `self-improver` | Mary | S8 | Feedback từ campaign → refine persona |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Có audience rõ, sẵn sàng làm content | `tiktok-script-writer` | `/maya tiktok [chủ đề]` |
| Có audience, cần build offer đúng persona | `offer-packaging` | `/max offer [niche]` |
| Có audience, cần viết sales copy | `copywriting` | `/max copy [mục tiêu]` |
| Muốn tìm khoảng trống audience chưa được phục vụ | `gap-analysis` | `/alex gap [niche]` |
