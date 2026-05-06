---
name: gap-analysis
description: Tìm khoảng trống thị trường chưa ai khai thác tốt — 5 loại gap, ưu tiên theo cơ hội thực tế. Vietnam-first, hỗ trợ global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [gap, opportunity, positioning, blue-ocean, vietnam, global]
---

# Gap Analysis

Skill tìm khoảng trống thị trường. Chạy sau `competitor-spy` khi đã biết đối thủ đang làm gì — để tìm đúng chỗ mình nên chen vào.

---

## Input Schema

```
niche:          string    # Niche / ngành hàng (bắt buộc)
market:         string    # --vn | --global | --us | ... (mặc định: --vn)
competitor_data: string   # Output từ competitor-spy nếu đã có (tuỳ chọn — nếu không có thì Alex tự research)
focus:          string[]  # Loại gap muốn ưu tiên: content / offer / audience / experience / platform
```

Nếu không có competitor_data → Alex tự chạy research cơ bản trước khi phân tích gap.

---

## Khi nào dùng

- Sau khi phân tích đối thủ, cần cụ thể hóa cơ hội
- Khi thị trường có vẻ đông nhưng muốn tìm góc chưa ai làm tốt
- Trước khi Max đóng gói offer — cần biết mình khác biệt ở đâu
- Khi cần lý do thuyết phục để khách hàng chọn mình thay vì đối thủ

---

## Live Research Protocol

**Quan trọng:** Mỗi gap phải có bằng chứng thực tế — không phán đoán.

### Search queries tìm gap (thị trường VN)
```
"[niche] không hài lòng site:facebook.com"          → gap từ sentiment
"[niche] muốn có thêm site:vozforums.com"            → gap từ community request
"[niche] tiếng Việt không có"                        → language/localization gap
"[niche] giá rẻ hơn"                                 → price gap
"[niche] người mới bắt đầu chưa có"                 → audience gap (beginner)
```

### Search queries tìm gap (thị trường Global)
```
"[niche] alternatives reddit"                        → người đang tìm thứ tốt hơn
"[niche] missing feature site:reddit.com"            → feature gap
"[niche] too expensive reddit"                       → price gap
"[niche] for [specific persona]"                     → audience gap
"[niche] review 2 stars"                             → experience gap
```

### Web Fetch khi cần sâu hơn
- Fetch AnswerThePublic: câu hỏi chưa ai trả lời tốt trong niche
- Fetch review 1–3 sao của đối thủ: "họ thiếu gì, làm chưa tốt gì"
- Fetch pricing page đối thủ: khoảng giá nào đang bị bỏ trống
- Fetch group Facebook / Reddit thread: request lặp đi lặp lại chưa ai giải quyết

---

## 5 Loại Gap cần tìm

### Gap 1 — Content Gap (Nội dung)
Đối thủ chưa nói về chủ đề gì? Định dạng nào họ bỏ qua?

- Chủ đề nào người dùng đang hỏi mà không ai trả lời tốt?
- Level nào bị bỏ qua? (beginner tuyệt đối vs người đã biết cơ bản)
- Định dạng nào bị thiếu? (short video, case study VN, checklist in được...)
- Ngôn ngữ nào chưa có content đủ chất lượng?

**Cách tìm:** AnswerThePublic, YouTube comment "tôi muốn biết thêm về...", group Facebook câu hỏi lặp lại.

---

### Gap 2 — Offer Gap (Sản phẩm / Gói)
Gói nào đối thủ chưa có hoặc làm chưa tốt?

- Phân khúc giá nào bị bỏ trống?
- Có nhu cầu "done-for-you" mà đối thủ chỉ bán "done-with-you"?
- Có bundle hợp lý mà chưa ai làm? (tool + training + community)
- Phương thức thanh toán nào chưa được hỗ trợ?

**Cách tìm:** Đọc review đối thủ, xem khoảng trống giữa gói Basic và Premium, hỏi thẳng trong group.

---

### Gap 3 — Audience Gap (Đối tượng khách hàng)
Nhóm người nào đang bị bỏ qua?

- Đối thủ đang tập trung vào ai? Ai bị bỏ lại phía sau?
- Có nhóm nghề nghiệp cụ thể chưa có giải pháp riêng?
- Có nhóm tuổi / địa lý / thu nhập bị bỏ qua?
- Người đã mua của đối thủ nhưng thất vọng → họ đang tìm gì tiếp theo?

**Cách tìm:** Demographic của page đối thủ, comment ads đối thủ, group Facebook niche nhỏ hơn.

---

### Gap 4 — Experience Gap (Trải nghiệm)
Trải nghiệm nào tốt hơn đáng kể mà đối thủ chưa cung cấp?

- Tốc độ: onboard mất bao lâu? Mình có thể nhanh hơn?
- Hỗ trợ: họ hỗ trợ qua đâu? Tốc độ? Mình có thể tốt hơn?
- Cộng đồng: có group / peer learning không? Chất lượng?
- Kết quả: họ cam kết gì? Mình có thể cam kết mạnh hơn / rõ hơn?

**Cách tìm:** Review 1–2 sao: "hỗ trợ chậm", "không có ai trả lời", dùng thử sản phẩm đối thủ.

---

### Gap 5 — Platform / Distribution Gap
Kênh phân phối nào đối thủ chưa khai thác?

*Thị trường VN:*
| Gap thường gặp | Ví dụ cơ hội |
|---|---|
| Thanh toán | Chưa hỗ trợ COD / MoMo / ZaloPay / trả góp |
| Ngôn ngữ | Chỉ có tiếng Anh, chưa có bản tiếng Việt thực hành |
| Zalo | Chưa có kênh Zalo OA để chăm sóc khách |
| Trust | Chưa có case study người Việt thực tế |
| Mobile-first | Giao diện chưa tối ưu mobile |

*Thị trường Global:*
| Gap thường gặp | Ví dụ cơ hội |
|---|---|
| Platform mới | Đối thủ chưa có trên TikTok / Threads / Substack |
| Marketplace | Chưa bán trên Gumroad / AppSumo / Etsy |
| Language | Chưa có bản địa hoá cho ngôn ngữ X |
| API / Integration | Chưa tích hợp với tools phổ biến |

---

## Quy trình thực thi

### Bước 1 — Thu thập input
- Kết quả từ `competitor-spy` (profile 3–5 đối thủ Tier 1) — nếu có
- Nếu không có → chạy research cơ bản: tìm 3–5 đối thủ chính và đọc review của họ

### Bước 2 — Phân loại gap
Với mỗi điểm yếu tìm được, phân vào 1 trong 5 loại gap trên.

### Bước 3 — Đánh giá gap theo 3 tiêu chí

| Tiêu chí | Câu hỏi | Điểm 1–5 |
|---|---|---|
| **Quy mô** | Có bao nhiêu người bị ảnh hưởng? | |
| **Cấp độ đau** | Họ đang khó chịu đến mức nào? | |
| **Khả năng thực thi** | Mình có thể lấp gap này trong 30 ngày? | |

**Ngưỡng quyết định: Tổng ≥ 10 → ưu tiên cao.**

### Bước 4 — Chọn 1–3 gap để tấn công
- Điểm cao nhất
- Phù hợp với nguồn lực hiện tại
- Có thể truyền thông rõ ràng trong 1 câu

---

## Self-Validation (chạy trước khi trả output)

- [ ] Mỗi gap có ít nhất 1 bằng chứng thực tế (review, comment, số liệu — không phải đoán)
- [ ] Có ít nhất 8 gap cụ thể được liệt kê (không phải chung chung như "support kém hơn")
- [ ] Top 3 priority gap có tổng điểm ≥ 10 và khả năng thực thi trong 30 ngày
- [ ] Positioning statement không giống messaging của bất kỳ đối thủ nào trong danh sách

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Không có output từ competitor-spy | Tự research 3–5 đối thủ cơ bản trước khi chạy gap analysis |
| Tất cả gap đều nhỏ / không đáng kể | Mở rộng sang adjacent niches hoặc xem xét gap ở thị trường global |
| Gap quá lớn (cần nhiều năm để lấp) | Break thành micro-gap có thể thực thi trong 30–90 ngày |
| Không tìm được bằng chứng cho gap | Tiến hành hỏi trực tiếp trong community (poll, survey nhanh) |
| Nhiều gap tương đương điểm | Ưu tiên gap nào anh/chị có lợi thế cá nhân rõ nhất |

---

## Tools

### Built-in
- **Web Search** — tìm review, comment, request từ người dùng thực
- **Web Fetch** — đọc AnswerThePublic, review sites, forum threads

### Tham khảo thủ công
- AnswerThePublic: `answerthepublic.com`
- Facebook Group: search niche + đọc bài nhiều comment
- Google Maps / Shopee / Trustpilot: review 1–3 sao của đối thủ

### Tùy chọn — Apify MCP
- `apify/facebook-posts-scraper` — kéo comment group để tìm request lặp lại

---

## Output chuẩn

**Gap Analysis Report** gồm:

1. **Gap inventory** — Toàn bộ gap tìm được, phân theo 5 loại
2. **Gap scoring table** — Bảng điểm 3 tiêu chí cho từng gap
3. **Top 3 priority gaps** — Gap nên tấn công trước, kèm lý do + bằng chứng
4. **Positioning statement** — Câu định vị dựa trên gap chọn
5. **Recommended Next Step** — skill tiếp theo trong flywheel

---

## Chỉ số thành công

- Xác định được ít nhất 8 gap cụ thể (không phải chung chung)
- Mỗi gap có bằng chứng thực tế (review, comment, số liệu)
- Chọn được 1–3 gap ưu tiên có điểm ≥ 10
- Viết được positioning statement trong 2 câu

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
| `offer-packaging` | Max | S4 | Top 3 gap → đóng gói offer lấp đúng khoảng trống |
| `sales-page-blueprint` | Max | S4 | Positioning statement → cấu trúc sales page |
| `lead-magnet-builder` | Maya | S2 | Content gap → tạo lead magnet đúng nhu cầu |
| `content-pillar-atomizer` | Maya | S2 | Content gap → xây content pillar lấp khoảng trống |
| `copywriting` | Max | S4 | Gap evidence → copy nhấn mạnh điểm khác biệt |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `competitor-spy` | Alex | S1 | Profile đối thủ + sentiment → phân loại gap |
| `market-research` | Alex | S1 | Bức tranh thị trường → xác định loại gap nào phổ biến |
| `revenue-report` | Nova | S6 | Sản phẩm nào đang bán tốt → gap nào đã được lấp vs còn trống |
| `social-analytics` | Nova | S6 | Content nào được engage → content gap nào đang có demand |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Có gap rõ ràng, sẵn sàng build offer | `offer-packaging` | `/max offer [niche]` |
| Gap là content — cần viết content ngay | `tiktok-script-writer` hoặc `viral-post-writer` | `/maya tiktok [chủ đề]` |
| Muốn hiểu audience của gap cụ thể hơn | `audience-profiling` | `/alex audience [niche]` |
