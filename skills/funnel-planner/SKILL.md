---
name: funnel-planner
description: Lên kế hoạch toàn bộ funnel tăng trưởng — từ traffic lạnh đến khách trung thành, theo giai đoạn
version: 1.0.0
category: growth
agent: ace
tags: [funnel, growth, strategy, planning, vietnam]
---

# Funnel Planner

Skill lên kế hoạch toàn bộ funnel kinh doanh. Ace nhìn tổng thể — từ người lạ chưa biết anh/chị là ai, đến khách hàng trả tiền, đến khách hàng trung thành giới thiệu thêm người khác.

## Khi nào dùng

- Bắt đầu build hệ thống kinh doanh online từ đầu
- Funnel hiện tại không rõ ràng, muốn map lại
- Muốn tìm điểm tắc nghẽn và mở rộng đúng chỗ
- Trước khi phân bổ ngân sách marketing

---

## 5 Giai đoạn Funnel

### Giai đoạn 1 — ATTRACT (Thu hút người lạ)

**Mục tiêu:** Người chưa biết mình → Biết mình tồn tại

**Kênh và chiến thuật:**

| Kênh | Organic | Paid |
|---|---|---|
| TikTok | Video trending, hashtag | TikTok Ads |
| Facebook | Group, page, share | Facebook Ads |
| YouTube | Video SEO, tutorial | YouTube Ads |
| Google | SEO, content | Google Ads |
| Referral | Affiliate, KOL, word-of-mouth | - |

**Metric đo lường:** Reach, Impressions, New followers

**Bottleneck thường gặp:**
- Content không rõ cho ai → xem lại `audience-profiling` (Alex)
- Không có enough traffic → tăng content frequency hoặc chạy ads

---

### Giai đoạn 2 — CAPTURE (Bắt giữ thông tin liên hệ)

**Mục tiêu:** Người biết mình → Để lại contact (email/Zalo/SDT)

**Cơ chế:**
- Lead magnet + Opt-in page (Maya + Max)
- Zalo OA: "Kết bạn OA để nhận [X]"
- Telegram Bot: "Nhắn Bot để nhận [X]"
- Comment trigger: "Comment '[keyword]' để nhận"

**Metric đo lường:** Opt-in rate, Lead cost (CAL — Cost per Lead)

**Benchmark VN:**
- Email opt-in rate: 20–40% (traffic ấm), 5–15% (cold ads)
- Zalo follow rate: 30–50% khi có incentive rõ ràng
- Cost per Lead Facebook Ads: 10.000–50.000 VND (tùy niche)

**Bottleneck thường gặp:**
- Landing page chuyển đổi thấp → xem `ab-test-generator` (Nova)
- Lead magnet không đủ hấp dẫn → xem `lead-magnet-builder` (Maya)

---

### Giai đoạn 3 — NURTURE (Nuôi dưỡng mối quan hệ)

**Mục tiêu:** Người biết mình → Trust mình → Muốn mua

**Cơ chế:**
- Email sequence 5–7 email (Ace: `email-automation-builder`)
- Content định kỳ: dạy học, case study, behind-the-scenes
- Zalo/Telegram: daily tip, insight
- Webinar / livestream miễn phí

**Thời gian nurture điển hình:**
- Sản phẩm <500K VND: 3–7 ngày
- Sản phẩm 500K–5 triệu: 7–21 ngày
- Sản phẩm >5 triệu: 21–60 ngày

**Metric đo lường:** Email open rate, Click rate, Engagement rate trong group

**Bottleneck thường gặp:**
- Email không được mở (open rate <20%) → test subject lines
- Không có trust → cần thêm social proof, behind-the-scenes

---

### Giai đoạn 4 — CONVERT (Chuyển đổi thành khách hàng)

**Mục tiêu:** Người trust → Trả tiền

**Cơ chế:**
- Sales page + SePay (Max + Kai)
- Webinar với offer cuối buổi
- DM / Zalo chốt sale 1-1
- Flash sale / Limited offer
- Email sequence sale (email 4–5 trong welcome sequence)

**Metric đo lường:** Conversion rate, Revenue, AOV

**Bottleneck thường gặp:**
- Giá quá cao so với trust → cần nurture lâu hơn hoặc có offer thấp hơn để vào
- Objection chưa được xử lý → thêm FAQ, guarantee
- Không có urgency → tạo limited offer thật

---

### Giai đoạn 5 — RETAIN & REFER (Giữ chân + Giới thiệu)

**Mục tiêu:** Khách hàng → Mua thêm + Giới thiệu người khác

**Cơ chế:**
- Post-purchase sequence (Kai: `delivery-setup-guide`)
- Upsell / Cross-sell sau khi mua
- Loyalty program: giảm giá khi mua lần 2
- Referral program: hoa hồng khi giới thiệu bạn bè
- Community: group Zalo / Telegram cho alumni

**Metric đo lường:** Repeat purchase rate, LTV, NPS (Net Promoter Score), Referral rate

**Benchmark:**
- Repeat purchase rate tốt: >20%
- LTV/CAC >3x

---

## Funnel Map Template

```
TRAFFIC SOURCES
├── Organic: TikTok [X/ngày] + Facebook [X/ngày] + YouTube [X/tuần]
└── Paid: Facebook Ads [X VND/ngày] + TikTok Ads [X VND/ngày]
          ↓
    LANDING PAGE (Opt-in)
    CVR Target: 20%+
    Tool: Vercel HTML (Max)
          ↓
    LEAD BASE
    Platform: Brevo email + Zalo OA
    Sequence: 5-email welcome (Ace)
          ↓
    SALES PAGE
    CVR Target: 2–5%
    Tool: Vercel HTML + SePay (Max + Kai)
          ↓
    CUSTOMER BASE
    Delivery: Telegram Bot tự động (Kai)
    Community: Zalo Group
          ↓
    UPSELL / REFERRAL
    Upsell 30 ngày sau khi mua
    Referral: 20% hoa hồng cho khách giới thiệu
```

---

## Phân bổ ngân sách theo giai đoạn

**Giai đoạn Khởi động (0–3 tháng):**
```
Organic content: 90% effort
Paid ads: 10% budget (test nhỏ, học thuật toán)
Focus: Attract + Capture
```

**Giai đoạn Tăng tốc (3–6 tháng):**
```
Organic content: 60% effort
Paid ads: 40% budget (scale winner)
Focus: Convert + Retain
```

**Giai đoạn Scale (6+ tháng):**
```
Paid ads: 60%+ budget (ROAS đã proven)
Organic: Brand building
Focus: Refer + Upsell
```

---

## Output chuẩn

Khi hoàn thành, cung cấp:
1. **Funnel map** — sơ đồ đầy đủ từ traffic đến referral
2. **Bottleneck diagnosis** (nếu đã có funnel) — đang tắc ở đâu
3. **Priority actions** — 3 việc cần làm ngay để cải thiện conversion
4. **KPI dashboard** — metric cần theo dõi mỗi tuần cho từng giai đoạn
5. **90-day roadmap** — kế hoạch chi tiết 3 tháng đầu
