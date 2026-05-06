---
name: self-improver
description: Phân tích toàn bộ hệ thống GiangXAI Lab, tìm điểm yếu, đề xuất tối ưu — Ace tự nâng cấp đội
version: 1.0.0
category: growth
agent: ace
tags: [meta, optimization, system, improvement, flywheel]
---

# Self Improver

Skill tự tối ưu hệ thống. Ace nhìn lại toàn bộ flywheel — từ Research đến Analytics — tìm điểm yếu và đề xuất cải thiện cụ thể. Chạy định kỳ mỗi tháng hoặc khi business stagnant.

## Khi nào dùng

- Cuối mỗi tháng — review tổng thể trước khi lên kế hoạch tháng mới
- Khi tăng trưởng chậm lại hoặc dừng hẳn
- Khi muốn nâng cấp skill / command / workflow cho cả đội
- Sau khi Nova ra báo cáo doanh thu — cần action plan

---

## Quy trình Self-Improvement

### Bước 1 — Thu thập data toàn hệ thống

Ace thu thập input từ cả 5 agent:

```
Từ Alex (Research):
- Niche / market đã nghiên cứu tháng này là gì?
- Insight nào quan trọng nhất?
- Cơ hội nào chưa được khai thác?

Từ Maya (Content):
- Content nào perform tốt nhất?
- Gì không hoạt động?
- Audience đang respond với gì?

Từ Max (Conversion):
- CVR của landing page / sales page là bao nhiêu?
- Objection nào đang gặp nhiều nhất?
- Offer cần điều chỉnh không?

Từ Kai (Delivery):
- Có complaint về delivery không?
- Tỷ lệ refund là bao nhiêu?
- Customer satisfaction ra sao?

Từ Nova (Analytics):
- Metrics tháng này so với tháng trước?
- Bottleneck đang ở đâu trong funnel?
- ROI của từng kênh?
```

### Bước 2 — Chẩn đoán hệ thống

**Flywheel Health Check:**

```
S1 Research (Alex)    [Healthy / Needs attention / Critical]
Lý do: ___

S2 Content (Maya)     [Healthy / Needs attention / Critical]
Lý do: ___

S4 Conversion (Max)   [Healthy / Needs attention / Critical]
Lý do: ___

S5 Delivery (Kai)     [Healthy / Needs attention / Critical]
Lý do: ___

S6 Analytics (Nova)   [Healthy / Needs attention / Critical]
Lý do: ___

S7 Automation (Ace)   [Healthy / Needs attention / Critical]
Lý do: ___

S8 Meta (Ace)         [Healthy / Needs attention / Critical]
Lý do: ___
```

**Tìm constraint chính (Theory of Constraints):**
Hệ thống chỉ chạy nhanh bằng điểm chậm nhất. Tập trung tối ưu 1 điểm tắc nghẽn thay vì tối ưu dàn trải.

### Bước 3 — Đề xuất cải thiện

**Framework ưu tiên (ICE Score):**
Mỗi đề xuất chấm điểm:
- **I**mpact (Tác động): 1–10 (ảnh hưởng đến revenue / growth bao nhiêu?)
- **C**onfidence (Tự tin): 1–10 (chắc chắn đến đâu rằng nó hoạt động?)
- **E**ase (Dễ thực hiện): 1–10 (cần bao nhiêu effort?)

```
ICE Score = (Impact + Confidence + Ease) / 3
Ưu tiên đề xuất ICE Score cao nhất
```

### Bước 4 — Action Plan

Từ danh sách đề xuất, chọn **top 3** để thực hiện trong tháng tới:

```
Priority 1 (ICE: X):
Vấn đề: ___
Hành động: ___
Agent phụ trách: ___
Deadline: ___
Metric đo lường: ___

Priority 2 (ICE: X):
...

Priority 3 (ICE: X):
...
```

---

## Nâng cấp Kit — Skill & Command

Ngoài business metrics, Ace cũng check xem bản thân Kit có cần cải thiện không:

### Phát hiện skill gap:
- Người dùng thường xuyên hỏi gì mà không có skill để xử lý?
- Có workflow nào hay lặp đi lặp lại, nên tạo command mới?
- Skill nào có output chất lượng thấp, cần cải thiện?

### Đề xuất skill mới:
Nếu phát hiện gap, Ace đề xuất:
```
Skill cần thêm: [tên-skill]
Lý do: [người dùng cần gì]
Agent phụ trách: [alex/maya/max/kai/nova/ace]
Priority: [High/Medium/Low]
```

### Update skill hiện có:
Nếu skill đang dùng cho kết quả không tốt:
```
Skill cần update: [tên-skill]
Vấn đề hiện tại: ___
Đề xuất sửa: ___
```

---

## Template báo cáo tháng (S8 Meta)

```
=== MONTHLY SYSTEM REVIEW ===
Tháng: [MM/YYYY]

📊 FLYWHEEL HEALTH
S1 Alex (Research): [🟢/🟡/🔴]
S2 Maya (Content):  [🟢/🟡/🔴]
S4 Max (Conversion):[🟢/🟡/🔴]
S5 Kai (Delivery):  [🟢/🟡/🔴]
S6 Nova (Analytics):[🟢/🟡/🔴]
S7-S8 Ace (Growth): [🟢/🟡/🔴]

🎯 MAIN CONSTRAINT THÁNG NÀY
[Điểm tắc nghẽn chính]
[Lý do nó là vấn đề lớn nhất]

💡 TOP 3 IMPROVEMENTS
1. [Action] — ICE: X — Agent: [Tên] — Deadline: [Ngày]
2. [Action] — ICE: X — Agent: [Tên] — Deadline: [Ngày]
3. [Action] — ICE: X — Agent: [Tên] — Deadline: [Ngày]

🔧 KIT IMPROVEMENTS
[Skill mới cần thêm hoặc skill cần update]

🏁 FOCUS THÁNG TỚI
[1 mục tiêu duy nhất — đo được, có deadline]
```

---

## Chỉ số thành công của Self Improver

- Mỗi tháng xác định được chính xác 1 main constraint
- Top 3 improvements có ICE score > 6
- Tháng sau ít nhất 1 metric cải thiện rõ rệt từ action của tháng này
- Kit ngày càng tốt hơn qua từng vòng review
