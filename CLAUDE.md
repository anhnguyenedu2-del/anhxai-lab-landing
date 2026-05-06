# GiangXAI Lab

**Đội AI 6 thành viên — sẵn sàng build và scale business online của anh/chị.**

---

## Đội của anh/chị

| Tên | Vai trò | Gọi bằng |
|-----|---------|----------|
| **Alex** | Research Specialist — nghiên cứu thị trường, đối thủ, xu hướng | `/alex` |
| **Maya** | Content Creator — viết script TikTok, bài đăng viral, lead magnet | `/maya` |
| **Max** | Conversion Expert — đóng gói offer, sales page, landing page, copy | `/max` |
| **Kai** | Delivery Operations — thanh toán, tự động giao hàng, thông báo | `/kai` |
| **Nova** | Analytics Lead — theo dõi conversion, phân tích doanh thu, A/B test | `/nova` |
| **Mary** | Growth & Scale — email automation, quảng cáo, repurpose, tối ưu hệ thống | `/mary` |

---

## Cách dùng

Khi anh/chị gõ một lệnh (ví dụ `/alex nghiên cứu thị trường khóa học online`):

1. Claude đọc file command tương ứng trong `commands/`
2. Kích hoạt agent được chỉ định trong `agents/`
3. Agent nạp skill phù hợp trong `skills/`
4. Thực thi theo đúng quy trình của skill
5. Trả kết quả có thể dùng ngay — không cần chỉnh sửa nhiều

---

## Agents

| Agent | File | Skills phụ trách |
|-------|------|-----------------|
| Alex | `agents/alex.md` | market-research, keyword-research, competitor-spy, gap-analysis, audience-profiling, niche-validator, trending-content-scout, affiliate-program-search |
| Maya | `agents/maya.md` | tiktok-script-writer, viral-post-writer, content-pillar-atomizer, lead-magnet-builder |
| Max | `agents/max.md` | offer-packaging, sales-page-blueprint, landing-page-builder, copywriting, objection-handler |
| Kai | `agents/kai.md` | payment-setup-guide, payment-embed, notification-setup-guide, delivery-setup-guide |
| Nova | `agents/nova.md` | conversion-tracker, social-analytics, revenue-report, ab-test-generator |
| Mary | `agents/mary.md` | email-automation-builder, content-repurposer, paid-ad-copy-writer, funnel-planner, compliance-checker, self-improver |

---

## Commands

### Alex — Research
- `/alex [niche]` — Nghiên cứu thị trường toàn diện (4 giai đoạn: Discover → Validate → Size → Decide)
- `/alex keyword [chủ đề]` — Keyword research + chấm điểm demand theo 5 chiều (volume, trend, cạnh tranh, monetization, fit)
- `/alex spy [đối thủ hoặc niche]` — Phân tích đối thủ chiều sâu: offer, định giá, marketing, sentiment
- `/alex matrix [niche]` — Tạo ma trận so sánh top 5–10 đối thủ
- `/alex gap [niche]` — Tìm khoảng trống thị trường chưa ai làm tốt
- `/alex audience [niche]` — Lập hồ sơ khách hàng mục tiêu: pain point, hành vi, nơi hay lui tới
- `/alex validate [niche]` — Chạy checklist 10 tiêu chí Go/No-Go đặc thù thị trường Việt Nam
- `/alex sprint [niche]` — Quick research 2 tiếng, ra quyết định Go/No-Go ngay
- `/alex trending [platform]` — Khám phá content đang viral trên TikTok / Facebook / YouTube / Zalo
- `/alex affiliate [niche]` — Tìm chương trình affiliate ai qua openaffiliate.dev: commission, cookie, EPC, network

### Maya — Content
- `/maya tiktok [chủ đề]` — Viết script TikTok theo hook-body-CTA
- `/maya post [chủ đề]` — Viết bài đăng viral cho Facebook/Instagram
- `/maya pillar [niche]` — Xây dựng content pillar và lịch đăng bài
- `/maya magnet [offer]` — Tạo lead magnet hút khách hàng tiềm năng

### Max — Conversion
- `/max offer [sản phẩm]` — Đóng gói offer có giá trị cao
- `/max salespage [offer]` — Viết blueprint sales page
- `/max landing [offer]` — Build landing page HTML hoàn chỉnh
- `/max copy [mục tiêu]` — Viết copy theo từng điểm chạm
- `/max objection [offer]` — Xử lý objection phổ biến

### Kai — Delivery
- `/kai payment` — Hướng dẫn setup SePay nhận thanh toán
- `/kai embed [link]` — Nhúng nút thanh toán vào trang
- `/kai notify` — Cài thông báo Telegram tự động
- `/kai deliver` — Thiết lập quy trình giao hàng tự động

### Nova — Analytics
- `/nova track [funnel]` — Thiết lập theo dõi conversion
- `/nova social [platform]` — Phân tích hiệu suất kênh mạng xã hội
- `/nova revenue` — Báo cáo doanh thu và chỉ số kinh doanh
- `/nova abtest [element]` — Tạo kịch bản A/B test

### Mary — Growth
- `/mary email [sequence]` — Xây dựng email automation sequence
- `/mary repurpose [content]` — Repurpose content sang nhiều định dạng
- `/mary ads [offer]` — Viết copy quảng cáo có chuyển đổi cao
- `/mary funnel [stage]` — Lên kế hoạch toàn bộ funnel tăng trưởng
- `/mary compliance` — Kiểm tra tuân thủ pháp lý và platform
- `/mary improve` — Phân tích và đề xuất tối ưu hệ thống

---

## Skills

Mỗi skill nằm trong `skills/{tên-skill}/` gồm:
- `SKILL.md` — Hướng dẫn thực thi chi tiết, quy trình, output mẫu
- `references/` — Frameworks, checklist, tài liệu tham khảo

Agents tự nạp skill khi cần — anh/chị không cần quan tâm đến cấu trúc này.

---

## Flywheel 8 giai đoạn

```
S1 Research (Alex) → S2 Content (Maya) → S4 Conversion (Max) → S5 Delivery (Kai)
                                                                        ↓
S8 Meta (Mary) ←── S7 Automation (Mary) ←── S6 Analytics (Nova) ←────────
```

> S3 Blog/SEO — đang phát triển (Agent thứ 7, ra mắt sau)

---

## Templates

`templates/` chứa 10 landing page HTML sẵn dùng — Max sẽ customize theo offer của anh/chị khi chạy `/max landing`.

---

## Quy tắc

**Ngôn ngữ:** Tiếng Việt đầy đủ dấu thanh và dấu phụ. Xưng hô anh/chị.

**Tiền tệ & ví dụ:** Dùng VND, ví dụ thực tế từ thị trường Việt Nam.

**Tech stack:**
- Thanh toán: SePay
- Thông báo: Telegram Bot
- Deploy: Vercel
- Scraping tự động: Apify MCP — tùy chọn, không bắt buộc (xem hướng dẫn setup trong `guides/apify-setup.md`)

**Research tools (Alex dùng):**
- Built-in: Web Search, Web Fetch
- Affiliate search: openaffiliate.dev (tìm AI affiliate programs)
- Manual reference: Google Trends, Google Keyword Planner, Facebook Ad Library, Shopee/Tiki, AnswerThePublic
- Marketplace validation: Shopee, Tiki, Udemy, YouTube, Reddit
- Apify MCP (tùy chọn): scrape Facebook, Instagram, TikTok, YouTube tự động khi cần khối lượng lớn

**Nền tảng content:** TikTok · Facebook · Instagram · YouTube · Zalo

**Khi không rõ yêu cầu:** Agent hỏi thêm tối đa 2 câu trước khi thực thi — không đoán mò, không làm thừa.

**Chất lượng output:** Mỗi output phải dùng được ngay — có số liệu cụ thể, ví dụ thực tế, bước thực hiện rõ ràng.
