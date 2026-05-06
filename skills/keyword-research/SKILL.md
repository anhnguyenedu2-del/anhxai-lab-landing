---
name: keyword-research
description: Tìm và chấm điểm từ khóa theo 5 chiều — volume, trend, cạnh tranh, monetization, fit — ra quyết định có số liệu. Vietnam-first, hỗ trợ global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [keyword, seo, demand, content, vietnam, global]
---

# Keyword Research

Skill nghiên cứu từ khóa và đo lường nhu cầu thị trường. Chạy khi anh/chị cần biết người ta đang tìm kiếm gì, bao nhiêu người tìm, và từ khóa nào đáng đầu tư nhất.

---

## Input Schema

```
niche:      string    # Chủ đề / ngành hàng cần research (bắt buộc)
market:     string    # --vn | --global | --us | --sg | ... (mặc định: --vn)
platform:   string    # Nơi dùng keyword: SEO / TikTok / YouTube / Ads (mặc định: tất cả)
goal:       string    # "content" | "ads" | "seo" | "validation" (mặc định: content)
seed:       string[]  # Từ khóa gốc nếu đã có sẵn (tuỳ chọn)
```

Nếu thiếu thông tin → hỏi tối đa 2 câu, sau đó thực thi với default.

---

## Chọn thị trường

| Flag | Google Trends | Keyword Planner | Marketplace | Tiền tệ |
|---|---|---|---|---|
| `--vn` | `geo=VN` | Region: Vietnam | Shopee, Tiki | VND |
| `--global` | Không giới hạn | Worldwide | Amazon, Gumroad | USD |
| `--us` | `geo=US` | Region: United States | Amazon US | USD |
| `--sg` | `geo=SG` | Region: Singapore | Lazada SG | SGD |

---

## Khi nào dùng

- Trước khi Maya viết content — cần biết từ khóa nào đáng nhắm
- Trước khi chạy ads — cần biết CPC và mức cạnh tranh
- Xác nhận nhu cầu thị trường trước khi build offer
- Kết hợp với `market-research` để có bức tranh toàn diện

---

## Live Research Protocol

**Quan trọng:** Chạy search queries thực tế — không đoán volume, không dùng kiến thức cũ.

### Search queries (thị trường VN)
```
"[niche] là gì"                           → volume tìm kiếm cơ bản
"[niche] site:shopee.vn"                  → marketplace demand
"cách [niche] hiệu quả"                   → how-to intent
"[niche] tốt nhất cho người mới"          → beginner demand
"[niche] giá bao nhiêu"                   → purchase intent
"[niche] khóa học"                        → education demand
```

### Search queries (thị trường Global)
```
"[niche] tutorial site:youtube.com"       → education demand
"best [niche] tools 2025"                 → comparison intent
"[niche] for beginners"                   → beginner demand
"[niche] price how much"                  → purchase intent
"[niche] reddit"                          → community discussion
"[niche] amazon bestseller"               → marketplace demand
```

### Web Fetch khi cần sâu hơn
- Fetch autocomplete từ Google, YouTube, TikTok search bar
- Fetch trang đối thủ → đọc H1, H2, meta title để lấy từ khóa họ nhắm
- Fetch Shopee / Amazon category page → tên sản phẩm bán chạy = từ khóa mua hàng

---

## Quy trình 5 giai đoạn

### Giai đoạn 1 — Seed Keywords (Từ khóa hạt nhân)

Mục tiêu: Tìm 20–30 từ khóa gốc để bắt đầu.

**Phương pháp 1 — Brain dump:**
- Từ khóa vấn đề: "cách kiếm tiền online", "làm sao để..."
- Từ khóa giải pháp: "khóa học X", "phần mềm Y"
- Từ khóa so sánh: "X vs Y", "tốt nhất"
- Từ khóa mua hàng: "mua X ở đâu", "giá X"

**Phương pháp 2 — Autocomplete:**
- Google: gõ từ khóa hạt nhân, xem gợi ý tự động (A–Z)
- YouTube: tương tự với video
- TikTok: search hashtag và xem "related"
- Shopee: xem gợi ý trong ô tìm kiếm

**Phương pháp 3 — Đối thủ:**
- Xem title, meta description, H1 của top 5 trang web đối thủ
- Dùng Web Fetch để đọc nội dung trang

**Output giai đoạn 1:** Danh sách 20–30 seed keywords theo nhóm chủ đề.

---

### Giai đoạn 2 — Google Trends Analysis (Phân tích xu hướng)

Mục tiêu: Loại bỏ từ khóa đang giảm, giữ lại từ khóa đang tăng.

- Trend 5 năm: đang tăng / ổn định / giảm?
- Tính mùa vụ: có spike theo tháng nào không?
- So sánh 3–5 biến thể từ khóa cùng lúc
- Set đúng geo theo market flag (VN / US / Worldwide...)

**Đọc kết quả:**
- Tăng liên tục → ưu tiên cao
- Ổn định → an toàn, cạnh tranh ổn định
- Đang giảm → cảnh báo, kiểm tra thêm
- Spike theo mùa → cơ hội nhưng phải plan trước 2–3 tháng

**Output giai đoạn 2:** Mỗi từ khóa được tag: Tăng / Ổn định / Giảm / Mùa vụ.

---

### Giai đoạn 3 — Keyword Planner Deep-Dive

Mục tiêu: Có số liệu volume, CPC, mức cạnh tranh cụ thể.

| Chỉ số | Ý nghĩa | Mức tốt |
|---|---|---|
| Volume/tháng | Số lượt tìm kiếm | >500 cho niche nhỏ, >5.000 cho niche lớn |
| Cạnh tranh | Low / Medium / High | Low–Medium = dễ vào |
| CPC gợi ý | Giá thầu ads | CPC cao = người sẵn chi tiền |

**Nhóm từ khóa:**
- **Head terms** (1–2 từ): volume cao, cạnh tranh cao, khó rank
- **Middle tail** (3–4 từ): cân bằng volume và cạnh tranh
- **Long tail** (5+ từ): volume thấp, cạnh tranh thấp, intent rõ

**Output giai đoạn 3:** Bảng từ khóa với volume, CPC, mức cạnh tranh.

---

### Giai đoạn 4 — Marketplace Signal Analysis

Mục tiêu: Xác nhận cầu ngoài Google — người thực sự đang mua gì.

*Thị trường VN:*
- Shopee / Tiki: gõ từ khóa, lọc "Bán chạy nhất", đếm review × giá = ước tính doanh thu
- YouTube VN: video về topic có bao nhiêu view? Có quảng cáo không?
- Facebook Groups: bao nhiêu thành viên? Tần suất đăng bài / tuần?

*Thị trường Global:*
- Amazon BSR: rank trong category, số review
- Gumroad / Udemy: số lượt mua / học viên
- Reddit: thread nào nhiều upvote, người đang tìm gì?

**Output giai đoạn 4:** Bằng chứng marketplace xác nhận cầu thực.

---

### Giai đoạn 5 — Demand Scoring Matrix (Chấm điểm)

Mục tiêu: Xếp hạng từ khóa theo thang điểm 0–100.

**5 chiều chấm điểm (mỗi chiều 0–20):**

| Chiều | Mô tả | 0–6 | 7–13 | 14–20 |
|---|---|---|---|---|
| **Volume** | Lượt tìm kiếm/tháng | <200 | 200–2.000 | >2.000 |
| **Trend** | Hướng xu hướng | Giảm | Ổn định | Tăng |
| **Cạnh tranh** | Mức độ đông đúc | Rất cao | Trung bình | Thấp |
| **Monetization** | Khả năng kiếm tiền | Khó | Trung bình | Rõ ràng |
| **Fit** | Phù hợp với anh/chị | Thấp | Trung bình | Cao |

**Ngưỡng quyết định:**
- **80–100** → Từ khóa vàng — ưu tiên tuyệt đối
- **60–79** → Tốt — đưa vào kế hoạch
- **40–59** → Rủi ro — cần nghiên cứu thêm
- **<40** → Bỏ qua

**Output giai đoạn 5:** Bảng xếp hạng từ khóa theo điểm, kèm khuyến nghị sử dụng.

---

## Self-Validation (chạy trước khi trả output)

Tự kiểm tra 4 điểm — nếu fail thì sửa trước, không báo user:

- [ ] Volume được lấy từ công cụ thực (Keyword Planner / search thực tế), không ước đoán
- [ ] Mỗi từ khóa vàng (≥80 điểm) có ít nhất 2 nguồn xác nhận cầu (Google + marketplace)
- [ ] Trend direction dựa trên Google Trends thực tế, không phán đoán
- [ ] Có ít nhất 5 từ khóa điểm ≥60 trước khi trả về kết quả

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Niche quá rộng (ví dụ: "kinh doanh") | Hỏi anh/chị muốn focus mảng nào, hoặc tự chia thành 5–8 sub-niche và research từng cái |
| Không tìm được volume (niche quá mới) | Dùng related keywords có volume, note rõ "niche còn sơ khai — volume ước tính" |
| CPC = $0 / không có ads | Không có nghĩa là không có cầu — kiểm tra marketplace và organic traffic thay thế |
| Tất cả từ khóa cạnh tranh cao | Tập trung vào long-tail (5+ từ) và micro-niche combinations |
| Từ khóa chỉ có tiếng Anh, không có VN | Research cả 2 ngôn ngữ, note rõ "thị trường VN đang dùng tiếng Anh cho niche này" |

---

## Tools

### Built-in
- **Web Search** — tìm autocomplete, xem SERP, đọc đối thủ
- **Web Fetch** — crawl trang đối thủ lấy từ khóa

### Tham khảo thủ công
- Google Trends VN: `trends.google.com/trends/?geo=VN` (hoặc bỏ geo cho global)
- Keyword Planner: `ads.google.com/home/tools/keyword-planner`
- AnswerThePublic: `answerthepublic.com`
- Shopee / Tiki (VN) / Amazon (Global): gợi ý tìm kiếm + bestseller

### Tùy chọn — Apify MCP
- Scrape autocomplete suggestions hàng loạt khi cần >100 từ khóa

---

## Output chuẩn

**Keyword Research Report** gồm:

1. **Từ khóa vàng** (điểm 80+): danh sách ưu tiên, kèm volume + CPC
2. **Nhóm chủ đề** (topic clusters): gom từ khóa thành 3–5 nhóm
3. **Lịch sử dụng gợi ý**: từ khóa nào dùng cho ads, content, SEO
4. **Red flags**: từ khóa nên tránh và lý do
5. **Recommended Next Step** — skill tiếp theo trong flywheel (xem bên dưới)

---

## Chỉ số thành công

- Tìm được ít nhất 5 từ khóa điểm ≥ 60
- Xác định được ít nhất 1 topic cluster rõ ràng
- Có volume + CPC cụ thể cho top 10 từ khóa
- Marketplace signals xác nhận cầu thực (không chỉ dựa Google)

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
| `tiktok-script-writer` | Maya | S2 | Từ khóa vàng → viết script đúng search term |
| `viral-post-writer` | Maya | S2 | Topic clusters → bài đăng đúng nhu cầu |
| `content-pillar-atomizer` | Maya | S2 | Topic clusters → xây content pillar |
| `copywriting` | Max | S4 | Từ khóa purchase intent → headline, CTA |
| `sales-page-blueprint` | Max | S4 | Pain point keywords → cấu trúc sales page |
| `paid-ad-copy-writer` | Mary | S7 | Từ khóa CPC cao → copy ads |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `market-research` | Alex | S1 | Niche đã validate → làm seed keywords |
| `niche-validator` | Alex | S1 | Niche shortlist → research keyword cho từng cái |
| `revenue-report` | Nova | S6 | Từ khóa nào dẫn đến conversion thực → re-prioritize |
| `social-analytics` | Nova | S6 | Từ khóa nào đang drive traffic thực → tinh chỉnh |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Có từ khóa, cần viết content ngay | `tiktok-script-writer` | `/maya tiktok [chủ đề]` |
| Có từ khóa, cần xây kế hoạch content | `content-pillar-atomizer` | `/maya pillar [niche]` |
| Có từ khóa, cần build offer | `offer-packaging` | `/max offer [niche]` |
| Cần hiểu đối thủ đang dùng từ khóa nào | `competitor-spy` | `/alex spy [đối thủ]` |
