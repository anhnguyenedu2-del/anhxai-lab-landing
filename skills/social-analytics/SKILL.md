---
name: social-analytics
description: Phân tích hiệu suất kênh mạng xã hội — đọc metrics đúng, tìm content đang hoạt động tốt, đề xuất tối ưu
version: 1.0.0
category: analytics
agent: nova
tags: [analytics, social-media, tiktok, facebook, instagram, youtube, vietnam]
---

# Social Analytics

Skill phân tích hiệu suất các kênh mạng xã hội. Nova đọc data anh/chị cung cấp (paste thủ công hoặc qua Apify), tìm pattern, và đề xuất hành động cụ thể.

## Khi nào dùng

- Muốn biết content nào đang hoạt động tốt để nhân rộng
- Thấy reach / engagement đang giảm, cần tìm nguyên nhân
- Cần báo cáo hiệu suất định kỳ (hàng tuần / tháng)
- Trước khi Maya lên kế hoạch content tháng tiếp theo

---

## Cách cung cấp data cho Nova

### Phương thức 1 — Paste thủ công (Không cần setup)

Anh/chị copy số liệu từ trang analytics của platform và paste vào chat:

**TikTok:** Creator Studio → Analytics → dán bảng số liệu
**Facebook:** Meta Business Suite → Insights → Export hoặc screenshot
**Instagram:** Professional Dashboard → Insights → screenshot
**YouTube:** YouTube Studio → Analytics → dán bảng số liệu

### Phương thức 2 — Apify REST API (Tự động, đã cấu hình)

Token lưu tại `.env.local` → `APIFY_TOKEN`

Nova gọi Apify REST API trực tiếp qua curl — không cần MCP plugin:

| Platform | Actor ID | Input field |
|----------|----------|-------------|
| Facebook | `apify~facebook-posts-scraper` | `startUrls[].url` = URL fanpage |
| YouTube | `streamers~youtube-scraper` | `startUrls[].url` = URL kênh |
| TikTok | `clockworks~free-tiktok-scraper` | `profiles[]` = username |
| Instagram | `apify~instagram-post-scraper` | `directUrls[]` = URL profile |

**Flow chuẩn:**
1. POST `/v2/acts/{actor}/runs?token=$APIFY_TOKEN` với input JSON
2. Poll GET `/v2/acts/{actor}/runs/{runId}` đến khi `status = SUCCEEDED`
3. GET `/v2/datasets/{datasetId}/items?token=$APIFY_TOKEN` lấy kết quả

---

## Metrics quan trọng theo platform

### TikTok Analytics

**Metrics cần track:**

| Metric | Ý nghĩa | Benchmark tốt |
|---|---|---|
| Video Views | Tổng lượt xem | - |
| Watch Time % | % video được xem hết | >50% = tốt |
| Like Rate | Likes / Views | >3% tốt |
| Comment Rate | Comments / Views | >0.5% tốt |
| Share Rate | Shares / Views | >1% tốt |
| Follower từ video | New follows / Views | >0.3% tốt |
| Profile Views | Từ video → Profile | >2% tốt |

**Phân tích TikTok:**
1. **Top 5 video** — views, like rate, watch time cao nhất → Cái gì chung?
2. **Bottom 5 video** — views thấp, watch time thấp → Cái gì khác?
3. **Audience retention curve** — drop-off ở giây thứ mấy?
4. **Traffic source** — For You page vs Following vs Search?
5. **Follower demographics** — Tuổi, giới tính, tỉnh thành khớp persona chưa?

---

### Facebook Analytics

**Metrics cần track:**

| Metric | Ý nghĩa | Benchmark tốt |
|---|---|---|
| Organic Reach | Bao nhiêu người thấy bài | Reach / Fans: 2–5% |
| Engagement Rate | (Reactions + Comments + Shares) / Reach | >2% |
| Link Clicks | Click link trong bài | >1% reach |
| Page Likes (net) | Tăng/giảm trong kỳ | Dương |
| Video Views 3s | Video được xem ≥3s | >50% impressions |
| Stories Views | - | - |

**Phân tích Facebook:**
1. **Top posts by reach** — loại nội dung nào reach organic cao nhất?
2. **Top posts by engagement** — chủ đề nào tạo reaction/comment nhiều nhất?
3. **Best posting times** — giờ nào, ngày nào có engagement tốt nhất?
4. **Audience demographics** — khớp với target persona chưa?
5. **Reach decline?** — nếu giảm: thuật toán thay đổi hay content quality giảm?

---

### Instagram Analytics

**Metrics cần track:**

| Metric | Ý nghĩa | Benchmark tốt |
|---|---|---|
| Reach | Người dùng unique thấy content | - |
| Impressions | Tổng lượt xem (1 người xem nhiều lần) | - |
| Engagement Rate | (Likes + Comments + Saves) / Reach | >3% |
| Saves | Quan trọng nhất — báo hiệu giá trị cao | >0.5% reach |
| Story Views | - | >10% Followers |
| Profile Visits | Từ post → Profile | >2% reach |
| Link in Bio Clicks | - | >1% profile visits |

**Metric đặc biệt của Instagram: SAVES**
- Save nhiều = nội dung có giá trị thực dụng (checklist, tips, how-to)
- Thuật toán ưu tiên bài được save nhiều

---

### YouTube Analytics

**Metrics cần track:**

| Metric | Ý nghĩa | Benchmark tốt |
|---|---|---|
| Views | - | - |
| Watch Time (giờ) | Tổng giờ xem | Quan trọng nhất |
| Average View Duration | Xem được bao nhiêu % | >40% |
| CTR (Thumbnail) | Impression → Click | >4% |
| Subscribers gained | - | Dương |
| Revenue (nếu có) | - | - |

**Phân tích YouTube:**
1. **Video nào giữ người xem lâu nhất** (watch time %)? → Nhân rộng format
2. **Thumbnail CTR** — dưới 4%? → Cần thay thumbnail
3. **Traffic sources** — Search vs Suggested vs External?
4. **Retention curve** — Drop-off mạnh ở phút nào?
5. **Best performing topics** — Series hay standalone?

---

## Phân tích Pattern (Cross-platform)

Sau khi có data của tất cả platform, Nova tìm:

### Content Pattern
- Format nào (video / text / ảnh / carousel) hoạt động tốt nhất?
- Độ dài tối ưu (video bao nhiêu giây / bài viết bao nhiêu từ)?
- Chủ đề nào consistently perform tốt?
- Hook type nào có watch time cao nhất?

### Timing Pattern
- Ngày trong tuần nào engagement tốt nhất?
- Giờ đăng nào reach organic cao nhất?
- Tần suất đăng tối ưu (nhiều hơn có làm giảm quality không)?

### Audience Pattern
- Ai đang engage nhiều nhất? Có khớp target persona không?
- Platform nào có audience chất lượng hơn (convert tốt hơn)?

---

## Báo cáo hàng tháng

Nova xuất vào đầu tháng:

```
=== MONTHLY SOCIAL REPORT ===
Tháng: [MM/YYYY]

📊 TỔNG QUAN
| Platform | Followers | Reach | Eng Rate | Top Post |
|----------|-----------|-------|----------|---------|
| TikTok   | X (+Y%)   | X     | X%       | [Link]  |
| Facebook | X (+Y%)   | X     | X%       | [Link]  |
| Instagram| X (+Y%)   | X     | X%       | [Link]  |
| YouTube  | X (+Y%)   | X giờ | X%       | [Link]  |

🏆 TOP 3 CONTENT THÁNG NÀY
1. [Video/Bài] — [Metric nổi bật]
2. ...
3. ...

🔍 INSIGHTS CHÍNH
[Observation 1: pattern tìm được]
[Observation 2]

📉 CẦN CẢI THIỆN
[Điểm yếu 1 + đề xuất cụ thể]

✅ KẾ HOẠCH THÁNG TỚI
[Dựa trên data, đề xuất cho Maya 3 action cụ thể]
```

---

## Output chuẩn

Khi hoàn thành phân tích, cung cấp:
1. **Báo cáo metrics** theo format trên
2. **Top 3 insights** — phát hiện quan trọng nhất từ data
3. **3 action items** — việc cụ thể cần làm tuần tới
4. **Hand-off sang Maya** — brief để điều chỉnh content strategy
