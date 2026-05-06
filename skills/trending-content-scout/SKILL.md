---
name: trending-content-scout
description: Khám phá content đang viral trên TikTok, Facebook, YouTube, Zalo — phân tích hook, format, và cơ hội bắt sóng ngay. Vietnam-first, hỗ trợ global.
version: 2.0.0
category: research
agent: alex
stage: S1-Research
tags: [trending, viral, content, tiktok, facebook, youtube, zalo, global]
---

# Trending Content Scout

Skill khám phá và phân tích content đang viral. Cung cấp insight để Maya viết đúng format, đúng hook, đúng thời điểm — thay vì đoán mò.

---

## Input Schema

```
niche:      string    # Chủ đề / ngành cần scout trending (bắt buộc)
platform:   string    # TikTok | Facebook | YouTube | Instagram | Zalo | all (mặc định: TikTok + Facebook)
market:     string    # --vn | --global | --us | ... (mặc định: --vn)
timeframe:  string    # "7d" | "30d" | "90d" (mặc định: 30d)
goal:       string    # "script" (để Maya viết) | "calendar" (lên lịch) | "insight" (phân tích thuần) (mặc định: insight)
```

Nếu thiếu → hỏi tối đa 2 câu, sau đó thực thi ngay.

---

## Chọn thị trường

| Flag | TikTok | Facebook | YouTube | Forum |
|---|---|---|---|---|
| `--vn` | TikTok VN Discover, hashtag tiếng Việt | Group Facebook VN, Reels | YouTube VN Trending `?gl=VN` | Voz, Facebook Group |
| `--global` | TikTok Creative Center, global hashtag | Facebook Global trends | YouTube Trending worldwide | Reddit, Quora |
| `--us` | TikTok US Creative Center | Facebook US | YouTube US `?gl=US` | Reddit |

---

## Khi nào dùng

- Trước khi Maya bắt đầu lên kế hoạch content
- Khi muốn biết chủ đề nào đang hot để tạo content kịp thời
- Khi content cũ không còn hiệu quả, cần làm mới approach
- Kết hợp với `/maya pillar` để xây content calendar dựa trên trend thực tế

---

## Live Research Protocol

**Quan trọng:** Phân tích content thực tế — không đoán trend dựa trên kiến thức cũ.

### Search queries tìm trending content (thị trường VN)
```
"[niche] viral tiktok tuần này"                      → TikTok trending
"[niche] bài đăng nhiều share nhất tháng này"        → Facebook trending
"[niche] youtube trending vietnam 2025"               → YouTube trending
"[hashtag niche] tiktok triệu view"                  → viral videos
"[niche] meme đang hot"                              → viral format
```

### Search queries tìm trending content (thị trường Global)
```
"[niche] tiktok viral this week"                     → global TikTok
"[niche] reddit trending"                            → community trending
"[niche] youtube most viewed this month"             → YouTube global
"[niche] viral twitter X"                            → Twitter / X trends
"[niche] trending hashtag instagram"                 → Instagram trends
```

### Web Fetch khi cần sâu hơn
- Fetch TikTok Creative Center: top ads + organic trends theo category
- Fetch YouTube Trending page theo geo
- Fetch group Facebook lớn nhất: sort bài theo "Most Recent" → xem bài nào spike comments
- Fetch Reddit subreddit: sort by "Hot" → identify viral posts

---

## Quy trình theo từng platform

### TikTok

**Tìm trending:**
- Search hashtag niche: xem video nhiều like/comment nhất trong 7–30 ngày
- Trang "Khám phá" (Discover): trending hashtag theo region
- TikTok Creative Center: top ads inspiration theo category
- Xem video đối thủ: sort by "Most viewed"

**Phân tích 1 video viral:**
- **Hook (3 giây đầu):** Mở bằng câu gì? Hành động gì? Cảm xúc gì?
- **Cấu trúc:** Bao nhiêu "điểm chuyển"? Pace nhanh hay chậm?
- **CTA:** Gọi hành động gì ở cuối? Comment nhiều không?
- **Sound:** Nhạc trending hay tiếng nói? Nhạc gì?
- **Text overlay:** Chữ xuất hiện lúc nào, nói gì?

**Chỉ số ghi lại:**
```
Hook: [3 giây đầu làm gì]
Format: [Talking head / voiceover / text-only / POV / story]
Độ dài: [X giây]
Views / Likes / Comments / Shares: [số liệu]
Like rate: [likes/views × 100%]
Insight: [Tại sao video này viral?]
```

---

### Facebook

**Tìm trending:**
- Group lớn trong niche: bài nào > 100 comment trong 48 giờ
- Page đối thủ: bài được share nhiều nhất tháng này
- Facebook Ad Library: ads đang chạy lâu = profitable
- Reels: lọc theo "Phổ biến nhất" trong search

**Phân tích bài viral:**
- **Format:** Bài viết dài / ngắn / ảnh / video / carousel / reels
- **Hook đầu tiên:** 2 dòng đầu là gì? (Facebook cắt sau 2 dòng)
- **Cấu trúc:** Kể chuyện / List / How-to / Controversy / Question
- **Engagement breakdown:** Like vs Comment vs Share — loại nào cao nhất?
- **Thời điểm đăng:** Giờ nào, ngày nào trong tuần?

**Pattern phổ biến trên Facebook VN:**
- "Bạn có biết..." → câu hỏi tạo tò mò
- "3 năm trước tôi..." → câu chuyện cá nhân
- "Đừng làm X nếu bạn muốn Y" → reverse psychology
- "Ai đang làm [nghề/việc] thì phải đọc bài này" → tag audience

---

### YouTube

**Tìm trending:**
- YouTube Trending VN: `youtube.com/feed/trending?gl=VN`
- Search topic + lọc "Tháng này", sort "Lượt xem"
- Kênh đối thủ: video nào có view cao bất thường so với trung bình kênh

**Phân tích video viral:**
- **Thumbnail:** Màu nền, biểu cảm khuôn mặt, chữ to / nhỏ
- **Title:** Có số không? Có "bí mật", "sự thật", "không ai nói cho bạn biết"?
- **Hook 30 giây đầu:** Họ promise gì? Tạo tension như thế nào?
- **Comments:** Viewer hỏi gì nhiều nhất? → Nhu cầu content tiếp theo

---

### Zalo

**Tìm trending:**
- Zalo Official Account của thương hiệu trong niche
- Zalo Group lớn: đọc bài được reaction nhiều
- Zalo News: tin tức trending trong ngành

**Đặc điểm content Zalo:**
- Tone thân mật, gần như nhắn tin cho bạn bè
- Ảnh chụp màn hình thực tế được chia sẻ nhiều
- Content hữu ích > content giải trí

---

## Phân tích Pattern — "Viral Formula"

Sau khi thu thập 10–20 content viral, tìm pattern chung:

### Pattern về Hook (đếm tần suất xuất hiện)
```
[ ] Câu hỏi gây tò mò: "Tại sao [điều bất ngờ]?"
[ ] Số liệu gây sốc: "X% người không biết điều này"
[ ] Story mở đầu: "3 tháng trước tôi..."
[ ] Controversy: "Đây là điều không ai dám nói thật"
[ ] Trực tiếp vào pain: "Nếu bạn đang [pain point], đọc ngay"
```

### Pattern về Format (đếm format nào xuất hiện nhiều nhất)
- Talking head (nói thẳng vào camera)
- Voiceover + text + B-roll
- Screen recording + commentary
- Before/After
- Tutorial / How-to step by step

### Pattern về Chủ đề (nhóm theo bucket)
- [Chủ đề 1]: X video/bài viral, view/reach trung bình Y, engagement rate Z%
- [Chủ đề 2]: ...

---

## Scoring Viral Potential

Đánh giá mỗi trend / format theo 3 chiều (mỗi chiều 1–5):

| Chiều | Câu hỏi | 1–2 | 3 | 4–5 |
|---|---|---|---|---|
| **Demand** | Bao nhiêu người đang tìm topic này? | <10 video / bài | 10–50 | 50+ với view cao |
| **Replicability** | Anh/chị có thể làm format này không? | Cần thiết bị / kỹ năng đặc biệt | Cần luyện tập | Làm được ngay |
| **Differentiation** | Có thể làm góc độ khác chưa ai làm? | Đã bão hoà | Có thể thêm góc nhỏ | Còn góc rõ ràng |

**Ngưỡng:** Tổng ≥ 10 → Nên bắt sóng ngay / 7–9 → Xem xét / <7 → Chờ hoặc bỏ qua.

---

## Self-Validation (chạy trước khi trả output)

- [ ] Phân tích được ít nhất 10 content viral thực tế (không phải đoán hoặc nhớ lại)
- [ ] Mỗi hook pattern có ≥ 3 ví dụ thực tế để xác nhận pattern, không phải 1 ví dụ
- [ ] Format recommendations dựa trên data engagement thực, không phải preference cá nhân
- [ ] Viral formula có thể áp dụng ngay mà không cần thiết bị / skill đặc biệt

---

## Error Handling

| Tình huống | Cách xử lý |
|---|---|
| Niche quá hẹp, không tìm được content viral | Mở rộng sang adjacent niche, ghi chú "scout từ niche tương tự" |
| Trend đã qua 30 ngày không còn hot | Tìm trend mới hơn, ghi chú "window đã đóng — focus vào evergreen format thay vì trend cụ thể" |
| Platform không quen (ví dụ: Zalo) | Focus vào platform anh/chị đã có audience, gợi ý mở rộng sau |
| Tất cả trending đều cần thiết bị / kỹ năng cao | Tìm format low-production tương đương đang trending (ví dụ: text-only, screen recording) |
| Trend VN và Global hoàn toàn khác nhau | Trình bày cả 2, để anh/chị chọn theo thị trường mục tiêu |

---

## Apify REST API — Khi cần data thực tế khối lượng lớn

Token đã cấu hình tại `.env.local` → `APIFY_TOKEN`. Dùng khi Web Search không đủ chiều sâu hoặc cần ≥20 items để xác nhận pattern.

| Mục tiêu | Actor | Input chính |
|---|---|---|
| TikTok — video viral theo hashtag/account | `clockworks~free-tiktok-scraper` | `hashtags[]` hoặc `profiles[]` |
| Facebook — bài đăng page/group | `apify~facebook-posts-scraper` | `startUrls[].url` = URL page |
| YouTube — video theo kênh | `streamers~youtube-scraper` | `startUrls[].url` = URL kênh |
| Instagram — reels/posts theo hashtag | `apify~instagram-post-scraper` | `directUrls[]` hoặc `hashtags[]` |

**Flow chuẩn (giống Nova):**
1. POST `/v2/acts/{actor}/runs?token=$APIFY_TOKEN` + input JSON
2. Poll đến `status = SUCCEEDED`
3. GET `/v2/datasets/{datasetId}/items` → phân tích pattern

**Ngưỡng dùng Apify:**
- < 20 items cần → dùng Web Search + Web Fetch thay thế (nhanh hơn, tiết kiệm credit)
- ≥ 20 items hoặc cần so sánh nhiều tài khoản → dùng Apify

---

## Output chuẩn

**Trending Content Report** gồm:

1. **Top 10 content viral** — mô tả + chỉ số + insight tại sao viral
2. **Viral formula** — hook pattern + format pattern phổ biến nhất (có số lượng ví dụ)
3. **Top 5 chủ đề đang hot** — kèm engagement data và lý do hot
4. **Scoring table** — đánh giá từng trend theo 3 chiều Demand / Replicability / Differentiation
5. **Content calendar gợi ý** — 2 tuần tới nên đăng gì, theo format nào, platform nào
6. **Recommended Next Step** — skill tiếp theo trong flywheel

---

## Chỉ số thành công

- Phân tích được ít nhất 10 content viral thực tế
- Xác định được ≥ 3 hook pattern có thể dùng lại ngay
- Xác định được ≥ 2 format đang hoạt động tốt trong niche
- Có ít nhất 5 chủ đề cụ thể với bằng chứng engagement thực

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
| `tiktok-script-writer` | Maya | S2 | Hook pattern + format trending → viết script bắt đúng sóng |
| `viral-post-writer` | Maya | S2 | Facebook viral patterns → viết bài đúng format |
| `content-pillar-atomizer` | Maya | S2 | Top 5 chủ đề hot → xây content calendar |
| `lead-magnet-builder` | Maya | S2 | Content gap từ trending → tạo lead magnet đúng nhu cầu |
| `paid-ad-copy-writer` | Mary | S7 | Hook viral → viết ad copy theo pattern đang hoạt động |

### Fed By

| Skill | Agent | Giai đoạn | Dữ liệu nhận về |
|---|---|---|---|
| `market-research` | Alex | S1 | Niche validated → scout trend trong đúng niche |
| `audience-profiling` | Alex | S1 | Platform + behavior của audience → scout đúng nền tảng |
| `social-analytics` | Nova | S6 | Content nào của anh/chị đang perform tốt → so sánh với trend |
| `self-improver` | Mary | S8 | Đề xuất tối ưu → cải tiến cách phân tích trend |

### Recommended Next Skill

| Tình huống | Skill tiếp theo | Lệnh |
|---|---|---|
| Có trend rõ, muốn viết TikTok script ngay | `tiktok-script-writer` | `/maya tiktok [chủ đề]` |
| Có trend rõ, muốn viết bài Facebook | `viral-post-writer` | `/maya post [chủ đề]` |
| Có nhiều trend, muốn xây cả kế hoạch | `content-pillar-atomizer` | `/maya pillar [niche]` |
