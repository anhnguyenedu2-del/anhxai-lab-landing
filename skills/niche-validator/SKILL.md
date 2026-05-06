---
name: niche-validator
description: Checklist 10 tiêu chí Đáng làm / Bỏ qua — cho điểm và ra quyết định có căn cứ. Vietnam-first, có điều chỉnh cho thị trường global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [validation, niche, go-nogo, checklist, vietnam, global]
---

# Niche Validator

Skill chạy checklist xác nhận niche. Dùng khi đã có 1–3 niche tiềm năng và cần quyết định nhanh: Đáng làm / Bỏ qua, dựa trên tiêu chí thực tế có số liệu.

---

## Input Schema

```
niche:      string    # Niche cần validate (bắt buộc)
market:     string    # --vn | --global | --us | ... (mặc định: --vn)
context:    string    # Thông tin thêm: đã có gì rồi, ngân sách, timeline (tuỳ chọn)
compare:    string[]  # Danh sách niche muốn so sánh song song (tuỳ chọn, tối đa 3)
```

---

## Chọn thị trường

Tiêu chí 1–4 có điều chỉnh theo thị trường:
- `--vn`: dùng Shopee, Facebook Group VN, YouTube VN, vozforums
- `--global`: dùng Amazon, Reddit, Quora, Udemy worldwide, Google Trends worldwide
- `--us` / `--sg` / `--th`: điều chỉnh marketplace + community tương ứng

---

## Khi nào dùng

- Sau `market-research` hoặc `keyword-research` — có niche, cần xác nhận
- Trước khi đầu tư thời gian build sản phẩm / content
- Khi có nhiều niche cạnh nhau, cần chọn 1
- `/alex validate [niche]` — chạy nhanh trong 30–60 phút

---

## Live Research Protocol

**Quan trọng:** Mỗi tiêu chí phải có bằng chứng thực tế — không tự đánh giá theo cảm tính.

### Search queries chạy trước khi chấm điểm
```
"[niche] Vietnam 2024 2025 thống kê"                 → Tiêu chí 1 (cầu)
"[niche] mua ngay site:shopee.vn"                    → Tiêu chí 2, 5 (trả tiền, e-commerce)
"[niche] group Facebook thành viên"                   → Tiêu chí 1, 6 (cầu, cộng đồng)
"[niche] Facebook ads library đang chạy"             → Tiêu chí 2 (sẵn sàng trả tiền)
"[niche] đối thủ Việt Nam bao nhiêu"                 → Tiêu chí 3 (cạnh tranh)
"[niche] affiliate program"                          → Tiêu chí 7 (monetization)
"[niche] Google Trends Vietnam 5 năm"                → Tiêu chí 9 (xu hướng)
```

---

## Checklist 10 tiêu chí

Mỗi tiêu chí chấm điểm **0 / 5 / 10**:
- **0** — Không đạt / red flag rõ ràng
- **5** — Đạt một phần / cần thêm bằng chứng
- **10** — Đạt tốt / có bằng chứng rõ ràng

---

### Tiêu chí 1 — Tín hiệu cầu thực tế (10 điểm)
**Câu hỏi:** Có bằng chứng người đang tìm kiếm / hỏi về niche này không?

- [ ] Volume tìm kiếm Google > 500 lượt/tháng tại thị trường target
- [ ] Có ít nhất 1 group Facebook / community liên quan > 1.000 thành viên
- [ ] Có video YouTube về topic này > 10.000 view
- [ ] TikTok hashtag liên quan > 1 triệu video (VN) / 10 triệu (global)

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có ô nào.

---

### Tiêu chí 2 — Sẵn sàng trả tiền (10 điểm)
**Câu hỏi:** Có bằng chứng người đang thực sự chi tiền?

- [ ] Có sản phẩm / dịch vụ đang bán với giá > 200.000 VND (hoặc > $10 USD)
- [ ] Marketplace (Shopee/Amazon) có sản phẩm liên quan với review thực tế
- [ ] Có khóa học / coaching đang bán và có học viên thực
- [ ] Facebook Ad Library thấy ads đang chạy (bỏ tiền ads = có lợi nhuận)

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có.

---

### Tiêu chí 3 — Mức độ cạnh tranh (10 điểm)
**Câu hỏi:** Cạnh tranh có ở mức "vừa đủ" không? (3–15 đối thủ là sweet spot)

- [ ] Có 3–15 đối thủ đang hoạt động
- [ ] Đối thủ lớn nhất chưa chiếm > 70% thị phần
- [ ] Ít nhất 1 đối thủ có điểm yếu rõ ràng (từ review / sentiment)

**Red flags:**
- <3 đối thủ: thị trường chưa sẵn sàng
- >20 đối thủ lớn: rất khó vào nếu không có lợi thế mạnh

**Điểm:** 10 nếu ≥2 ô + không có red flag, 5 nếu 1 ô, 0 nếu có red flag.

---

### Tiêu chí 4 — Phù hợp thị trường target (10 điểm)
**Câu hỏi:** Niche này có content, cộng đồng, giải pháp bằng ngôn ngữ của thị trường target chưa?

*Thị trường VN:*
- [ ] Có kênh YouTube VN về topic này (không chỉ sub lại từ nước ngoài)
- [ ] Có người Việt đang dạy / bán trong niche này
- [ ] Content tiếng Việt đang được tìm kiếm (keyword VN có volume)
- [ ] Văn hóa, pháp luật VN không tạo rào cản lớn

*Thị trường Global:*
- [ ] Có creator / brand bản địa đang làm về niche này
- [ ] Content ngôn ngữ địa phương đang có demand
- [ ] Không có rào cản pháp lý / regulatory đặc thù
- [ ] Payment method phổ biến ở thị trường đó được hỗ trợ

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu có red flag.

---

### Tiêu chí 5 — Hoạt động Marketplace (10 điểm)
**Câu hỏi:** Có hoạt động mua bán thực tế trên nền tảng thương mại điện tử không?

*Thị trường VN:*
- [ ] Shopee: >100 sản phẩm liên quan, top seller có >1.000 đánh giá
- [ ] Tiki/Lazada cũng có sản phẩm (không chỉ 1 sàn)

*Thị trường Global:*
- [ ] Amazon BSR có sản phẩm category liên quan với nhiều review
- [ ] Gumroad / Udemy / AppSumo có sản phẩm số đang bán

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có.

---

### Tiêu chí 6 — Cộng đồng đang sinh hoạt (10 điểm)
**Câu hỏi:** Có cộng đồng thực tế đang sinh hoạt quanh niche này không?

- [ ] Ít nhất 2 group Facebook / subreddit / forum liên quan > 5.000 thành viên
- [ ] Tần suất đăng bài > 5 bài/ngày trong ít nhất 1 group
- [ ] Comment trung bình > 10 comment/bài (engagement thật)
- [ ] Có người hỏi về mua / dùng sản phẩm (không chỉ share bài)

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có.

---

### Tiêu chí 7 — Tiềm năng monetization (10 điểm)
**Câu hỏi:** Có nhiều cách kiếm tiền trong niche này không?

- [ ] Có thể bán sản phẩm số (khóa học, template, ebook)
- [ ] Có thể bán dịch vụ (coaching, freelance, tư vấn)
- [ ] Có chương trình affiliate liên quan (openaffiliate.dev)
- [ ] Có thể bán sản phẩm vật lý hoặc dropship

**Điểm:** 10 nếu ≥3 ô, 5 nếu 2 ô, 0 nếu ≤1 ô.

---

### Tiêu chí 8 — Khả năng tiếp cận audience (10 điểm)
**Câu hỏi:** Có thể tiếp cận khách hàng mục tiêu với chi phí hợp lý?

- [ ] Audience hiện diện trên ≥ 2 platform
- [ ] Có thể target bằng FB/TikTok ads với audience rõ ràng
- [ ] Có KOL / influencer niche có thể collab
- [ ] Organic content có thể reach được (không cần toàn bộ là paid)

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có.

---

### Tiêu chí 9 — Tính cấp bách & Xu hướng (10 điểm)
**Câu hỏi:** Vấn đề có cấp bách không? Xu hướng đang tăng hay giảm?

- [ ] Pain point xảy ra ít nhất hàng tuần với khách hàng mục tiêu
- [ ] Không giải quyết được ngay thì có hậu quả rõ ràng
- [ ] Có thể tạo recurring revenue (subscription, refill, upgrade)
- [ ] Google Trends: đang tăng hoặc ổn định trong 2 năm qua

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có.

---

### Tiêu chí 10 — Phù hợp cá nhân (10 điểm)
**Câu hỏi:** Anh/chị có lợi thế, đam mê hoặc độ tin cậy trong niche này không?

- [ ] Có kinh nghiệm thực tế hoặc kết quả trong niche (credibility)
- [ ] Có thể tạo content liên tục ≥ 6 tháng mà không chán
- [ ] Không vi phạm đạo đức cá nhân / giá trị cốt lõi
- [ ] Sẵn sàng học thêm nếu còn thiếu kiến thức

**Điểm:** 10 nếu ≥3 ô, 5 nếu 1–2 ô, 0 nếu không có.

---

## Bảng kết quả

```
Tiêu chí                              Bằng chứng          Điểm
──────────────────────────────────────────────────────────────
1. Tín hiệu cầu thực tế              [nguồn cụ thể]       ___
2. Sẵn sàng trả tiền                 [nguồn cụ thể]       ___
3. Mức độ cạnh tranh                 [nguồn cụ thể]       ___
4. Phù hợp thị trường target         [nguồn cụ thể]       ___
5. Hoạt động Marketplace             [nguồn cụ thể]       ___
6. Cộng đồng đang sinh hoạt          [nguồn cụ thể]       ___
7. Tiềm năng monetization            [nguồn cụ thể]       ___
8. Khả năng tiếp cận audience        [nguồn cụ thể]       ___
9. Tính cấp bách & Xu hướng          [nguồn cụ thể]       ___
10. Phù hợp cá nhân                  [tự đánh giá]        ___
──────────────────────────────────────────────────────────────
TỔNG                                                       ___ / 100
```

## Ngưỡng quyết định

| Tổng điểm | Kết luận | Hành động |
|---|---|---|
| **80–100** | Đáng làm — Strong Go | Triển khai ngay |
| **60–79** | Đáng thử — Cautious Go | Vào thị trường nhưng test nhỏ trước |
| **40–59** | Rủi ro — Cần thêm data | Nghiên cứu thêm hoặc pivot sang niche gần |
| **<40** | Bỏ qua | Dừng lại — tìm niche khác |

---

## Red Flags Tuyệt Đối (No-Go dù điểm cao)

- Niche liên quan đến lĩnh vực pháp lý nhạy cảm (thuốc, tài chính không phép...)
- Audience chưa có thói quen mua online — phải educate thị trường từ đầu
- Cạnh tranh với thương hiệu quốc gia có ngân sách lớn
- Xu hướng đang giảm liên tục > 2 năm

---

## Self-Validation (chạy trước khi trả output)

- [ ] Mỗi tiêu chí có ít nhất 1 bằng chứng thực tế được ghi vào cột "Bằng chứng"
- [ ] Không có tiêu chí nào được đánh điểm dựa trên giả định hoặc kiến thức cũ
- [ ] Red flags tuyệt đối đã được kiểm tra trước khi kết luận Go
- [ ] Điểm tiêu chí 10 (Phù hợp cá nhân) được anh/chị tự đánh giá — không phải Alex đoán

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Niche quá mới, thiếu data nhiều tiêu chí | Ghi rõ "chưa đủ data" thay vì đánh 0, note rủi ro cao hơn bình thường |
| Data quá cũ (>2 năm) | Cảnh báo "data cũ — cần verify lại" và tìm nguồn tươi hơn |
| User chọn niche có red flag nhưng muốn tiếp tục | Trình bày rủi ro cụ thể, hỏi anh/chị có kế hoạch mitigation không |
| So sánh 3 niche cùng lúc | Tạo bảng 3 cột song song, highlight niche có tổng điểm cao nhất |
| Điểm tiêu chí 3 và 4 mâu thuẫn nhau | Ưu tiên data từ nguồn thực tế hơn, ghi chú sự mâu thuẫn trong report |

---

## Output chuẩn

**Validation Report** gồm:

1. Bảng điểm 10 tiêu chí với bằng chứng cụ thể từng tiêu chí
2. Kết luận Đáng làm / Đáng thử / Bỏ qua + mức độ tin cậy
3. Top 3 rủi ro cần theo dõi nếu Go
4. **Recommended Next Step** — skill tiếp theo trong flywheel

---

## Chỉ số thành công

- Mỗi tiêu chí có bằng chứng cụ thể (không có ô nào để trống không giải thích)
- Kết luận rõ ràng với tổng điểm và ngưỡng
- Nếu Go: có ít nhất 3 bước cụ thể để bắt đầu ngay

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
| `market-research` | Alex | S1 | Niche đã qua sơ lọc → nghiên cứu sâu 4 giai đoạn |
| `keyword-research` | Alex | S1 | Niche validated → tìm keyword cụ thể |
| `audience-profiling` | Alex | S1 | Niche xác nhận → profile audience chi tiết |
| `competitor-spy` | Alex | S1 | Niche xác nhận → spy đối thủ cụ thể |
| `offer-packaging` | Max | S4 | Niche Go + điểm mạnh → đóng gói offer |
| `affiliate-program-search` | Alex | S1 | Niche validated → tìm affiliate phù hợp |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `market-research` | Alex | S1 | Shortlist niche từ research → validate từng cái |
| `keyword-research` | Alex | S1 | Demand signals từ keyword → điền vào tiêu chí 1, 2 |
| `competitor-spy` | Alex | S1 | Competition data → điền vào tiêu chí 3 |
| `revenue-report` | Nova | S6 | Revenue thực tế → calibrate ngưỡng scoring |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Niche Go — cần nghiên cứu sâu hơn | `market-research` | `/alex [niche]` |
| Niche Go — muốn hiểu audience | `audience-profiling` | `/alex audience [niche]` |
| Niche Go — muốn bắt đầu ngay với offer | `offer-packaging` | `/max offer [niche]` |
| Niche Bỏ qua — cần tìm niche khác | `market-research` | `/alex sprint [niche mới]` |
