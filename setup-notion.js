/**
 * AnhxAI Lab — Notion Workspace Auto-Builder
 * Chạy: node setup-notion.js
 * Yêu cầu: npm install @notionhq/client
 */

const { Client } = require("@notionhq/client");

// ============================================================
// ⚙️  CẤU HÌNH — Điền thông tin của anh/chị vào đây
// ============================================================
const NOTION_TOKEN = "secret_XXXX"; // Thay bằng Integration Token
const PARENT_PAGE_ID = "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"; // Thay bằng Page ID của "AnhxAI Lab HQ"
// ============================================================

const notion = new Client({ auth: NOTION_TOKEN });

// Màu icon emoji theo từng section
const SECTIONS = [
  { emoji: "🗺️", title: "Dashboard — Tổng quan" },
  { emoji: "📚", title: "01 — Research & Strategy" },
  { emoji: "✍️", title: "02 — Content Factory" },
  { emoji: "🔗", title: "03 — Affiliate Hub" },
  { emoji: "📧", title: "04 — Lead & CRM" },
  { emoji: "📊", title: "05 — Analytics & Revenue" },
  { emoji: "⚙️", title: "06 — Tech & Operations" },
  { emoji: "📁", title: "07 — Assets Library" },
];

// ============================================================
// Helper: tạo page con
// ============================================================
async function createPage(parentId, emoji, title, children = []) {
  const res = await notion.pages.create({
    parent: { page_id: parentId },
    icon: { type: "emoji", emoji },
    properties: {
      title: { title: [{ text: { content: title } }] },
    },
    children,
  });
  console.log(`  ✅ Tạo trang: ${emoji} ${title}`);
  return res.id;
}

// ============================================================
// Helper: tạo database con
// ============================================================
async function createDatabase(parentId, emoji, title, properties) {
  const res = await notion.databases.create({
    parent: { page_id: parentId },
    icon: { type: "emoji", emoji },
    title: [{ type: "text", text: { content: title } }],
    properties,
  });
  console.log(`  ✅ Tạo database: ${emoji} ${title}`);
  return res.id;
}

// ============================================================
// Helper: block text
// ============================================================
const h2 = (text) => ({
  object: "block",
  type: "heading_2",
  heading_2: { rich_text: [{ type: "text", text: { content: text } }] },
});

const p = (text) => ({
  object: "block",
  type: "paragraph",
  paragraph: { rich_text: [{ type: "text", text: { content: text } }] },
});

const bullet = (text) => ({
  object: "block",
  type: "bulleted_list_item",
  bulleted_list_item: { rich_text: [{ type: "text", text: { content: text } }] },
});

const callout = (text, emoji = "📌") => ({
  object: "block",
  type: "callout",
  callout: {
    icon: { type: "emoji", emoji },
    rich_text: [{ type: "text", text: { content: text } }],
  },
});

const divider = () => ({ object: "block", type: "divider", divider: {} });

// ============================================================
// CÁC DATABASE PROPERTIES
// ============================================================

const contentCalendarProps = {
  "Tiêu đề bài": { title: {} },
  "Nền tảng": {
    multi_select: {
      options: [
        { name: "TikTok", color: "red" },
        { name: "Facebook", color: "blue" },
        { name: "Instagram", color: "pink" },
        { name: "YouTube", color: "red" },
        { name: "Email", color: "green" },
        { name: "Blog", color: "gray" },
      ],
    },
  },
  "Content Pillar": {
    select: {
      options: [
        { name: "Pillar 1 — Review & So sánh", color: "purple" },
        { name: "Pillar 2 — Tutorial & How-to", color: "blue" },
        { name: "Pillar 3 — Câu chuyện thực tế", color: "orange" },
        { name: "Pillar 4 — Tin tức & Xu hướng", color: "red" },
        { name: "Pillar 5 — Góc nhìn & Quan điểm", color: "green" },
      ],
    },
  },
  "Status": {
    select: {
      options: [
        { name: "💡 Idea", color: "gray" },
        { name: "✍️ Script", color: "yellow" },
        { name: "🎬 Quay/Viết", color: "orange" },
        { name: "✂️ Edit", color: "blue" },
        { name: "📅 Scheduled", color: "purple" },
        { name: "✅ Published", color: "green" },
      ],
    },
  },
  "Ngày đăng": { date: {} },
  "Link bài đã đăng": { url: {} },
  "Affiliate link gắn": { url: {} },
  "Ghi chú": { rich_text: {} },
};

const affiliateProgramProps = {
  "Tên Tool": { title: {} },
  "Commission": { rich_text: {} },
  "Cookie Duration": { rich_text: {} },
  "Network": {
    select: {
      options: [
        { name: "Impact", color: "blue" },
        { name: "Partnerstack", color: "green" },
        { name: "Direct", color: "purple" },
        { name: "Shareasale", color: "orange" },
      ],
    },
  },
  "Link Đăng ký": { url: {} },
  "Status": {
    select: {
      options: [
        { name: "📋 Chưa đăng ký", color: "gray" },
        { name: "📨 Đã nộp đơn", color: "yellow" },
        { name: "⏳ Chờ duyệt", color: "orange" },
        { name: "✅ Active", color: "green" },
        { name: "❌ Bị từ chối", color: "red" },
      ],
    },
  },
  "Affiliate Link": { url: {} },
  "Dashboard Link": { url: {} },
  "Payout Minimum": { rich_text: {} },
  "Doanh thu tháng này": { number: { format: "number_with_commas" } },
  "Tổng doanh thu": { number: { format: "number_with_commas" } },
  "Ngày đăng ký": { date: {} },
  "Ngày duyệt": { date: {} },
  "Ghi chú": { rich_text: {} },
};

const leadDatabaseProps = {
  "Tên": { title: {} },
  "Email": { email: {} },
  "Zalo": { phone_number: {} },
  "Nguồn": {
    select: {
      options: [
        { name: "TikTok Form", color: "red" },
        { name: "Landing Page", color: "purple" },
        { name: "Facebook", color: "blue" },
        { name: "Instagram", color: "pink" },
        { name: "Referral", color: "green" },
      ],
    },
  },
  "Email Sequence Status": {
    select: {
      options: [
        { name: "Welcome", color: "blue" },
        { name: "Day 3", color: "yellow" },
        { name: "Day 7", color: "orange" },
        { name: "Day 14", color: "red" },
        { name: "Nurture", color: "green" },
      ],
    },
  },
  "Ngày đăng ký": { date: {} },
  "Đã mua": { checkbox: {} },
  "Ghi chú": { rich_text: {} },
};

const revenueLogProps = {
  "Tool": { title: {} },
  "Ngày": { date: {} },
  "Loại conversion": {
    select: {
      options: [
        { name: "Click", color: "gray" },
        { name: "Trial", color: "yellow" },
        { name: "Paid", color: "green" },
      ],
    },
  },
  "Doanh thu (VND)": { number: { format: "number_with_commas" } },
  "Platform báo cáo": { rich_text: {} },
  "Payout date": { date: {} },
};

const goalTrackerProps = {
  "Mục tiêu": { title: {} },
  "Deadline": { date: {} },
  "KPI": { rich_text: {} },
  "Tiến độ %": { number: { format: "percent" } },
  "Status": {
    select: {
      options: [
        { name: "🔴 Not started", color: "red" },
        { name: "🟡 In Progress", color: "yellow" },
        { name: "🟢 Done", color: "green" },
      ],
    },
  },
  "Ghi chú": { rich_text: {} },
};

const keywordProps = {
  "Từ khóa": { title: {} },
  "Volume (ước tính)": { rich_text: {} },
  "Nền tảng": {
    multi_select: {
      options: [
        { name: "TikTok", color: "red" },
        { name: "YouTube", color: "orange" },
        { name: "Google", color: "blue" },
        { name: "Facebook", color: "purple" },
      ],
    },
  },
  "Độ khó (1–5)": { number: {} },
  "Đã dùng": { checkbox: {} },
};

const ideaBankProps = {
  "Ý tưởng": { title: {} },
  "Loại content": {
    select: {
      options: [
        { name: "TikTok Video", color: "red" },
        { name: "Facebook Post", color: "blue" },
        { name: "Email", color: "green" },
        { name: "YouTube", color: "orange" },
      ],
    },
  },
  "Content Pillar": {
    select: {
      options: [
        { name: "Pillar 1 — Review", color: "purple" },
        { name: "Pillar 2 — Tutorial", color: "blue" },
        { name: "Pillar 3 — Story", color: "orange" },
        { name: "Pillar 4 — News", color: "red" },
        { name: "Pillar 5 — Opinion", color: "green" },
      ],
    },
  },
  "Priority": {
    select: {
      options: [
        { name: "🔥 High", color: "red" },
        { name: "⭐ Medium", color: "yellow" },
        { name: "📌 Low", color: "gray" },
      ],
    },
  },
  "Status": {
    select: {
      options: [
        { name: "Chưa làm", color: "gray" },
        { name: "Đang làm", color: "yellow" },
        { name: "Đã xong", color: "green" },
      ],
    },
  },
};

const sopProps = {
  "Tên quy trình": { title: {} },
  "Mô tả": { rich_text: {} },
  "Category": {
    select: {
      options: [
        { name: "Content", color: "purple" },
        { name: "Affiliate", color: "green" },
        { name: "Tech", color: "blue" },
        { name: "Lead", color: "orange" },
        { name: "Monthly", color: "red" },
      ],
    },
  },
  "Last updated": { date: {} },
};

const abTestProps = {
  "Element test": { title: {} },
  "Version A": { rich_text: {} },
  "Version B": { rich_text: {} },
  "Metric": { rich_text: {} },
  "Kết quả": { rich_text: {} },
  "Winner": {
    select: {
      options: [
        { name: "A", color: "blue" },
        { name: "B", color: "green" },
        { name: "Tie", color: "gray" },
      ],
    },
  },
  "Ngày": { date: {} },
};

// ============================================================
// MAIN — Build toàn bộ workspace
// ============================================================
async function buildWorkspace() {
  console.log("\n🚀 AnhxAI Lab — Notion Workspace Builder\n");
  console.log("========================================");

  // ── 0. Dashboard ──────────────────────────────────────────
  console.log("\n📌 Tạo Dashboard...");
  const dashId = await createPage(PARENT_PAGE_ID, "🗺️", "Dashboard — Tổng quan", [
    callout("Cập nhật KPI hàng tuần — Leads | Revenue | Traffic | Conversion rate", "📌"),
    divider(),
    h2("📊 KPI Tháng này"),
    bullet("👥 Leads mới: ___"),
    bullet("💰 Affiliate Revenue: ___ VND"),
    bullet("📈 Traffic: ___"),
    bullet("🎯 Conversion rate: ___%"),
    divider(),
    h2("📣 Ghi chú nhanh"),
    p("Inbox ý tưởng nhanh — xử lý mỗi sáng thứ Hai"),
  ]);

  // ── 1. Research & Strategy ────────────────────────────────
  console.log("\n📚 Tạo Research & Strategy...");
  const researchId = await createPage(PARENT_PAGE_ID, "📚", "01 — Research & Strategy", [
    h2("Mô tả niche"),
    bullet("Niche: SaaS/AI Tools cho người Việt"),
    bullet("Target: Freelancer, Designer, Content Creator"),
    bullet("Positioning: Review thực tế + Tiếng Việt + Hướng dẫn chi tiết"),
    bullet("Thương hiệu: AnhxAI Lab (@AnhxAILab)"),
    divider(),
    h2("Flywheel"),
    p("Content (Maya) → Lead (Landing page) → Affiliate Revenue → Scale (Ads)"),
  ]);

  await createDatabase(researchId, "🔑", "Keyword Master List", keywordProps);
  await createDatabase(researchId, "🎯", "Competitor Tracker", {
    "Kênh": { title: {} },
    "Nền tảng": { rich_text: {} },
    "Followers": { number: {} },
    "Niche": { rich_text: {} },
    "Strengths": { rich_text: {} },
    "Weaknesses": { rich_text: {} },
    "Học được gì": { rich_text: {} },
  });
  await createDatabase(researchId, "🗂️", "Market Research Archive", {
    "Tên nghiên cứu": { title: {} },
    "Ngày": { date: {} },
    "Loại": {
      select: {
        options: [
          { name: "Keyword", color: "blue" },
          { name: "Competitor Spy", color: "red" },
          { name: "Audience", color: "purple" },
          { name: "Trending", color: "orange" },
          { name: "Validation", color: "green" },
        ],
      },
    },
    "Kết quả chính": { rich_text: {} },
    "Link": { url: {} },
  });

  // ── 2. Content Factory ────────────────────────────────────
  console.log("\n✍️  Tạo Content Factory...");
  const contentId = await createPage(PARENT_PAGE_ID, "✍️", "02 — Content Factory");

  await createDatabase(contentId, "📅", "Content Calendar", contentCalendarProps);
  await createDatabase(contentId, "💡", "Idea Bank", ideaBankProps);
  await createDatabase(contentId, "🎬", "Script Library", {
    "Tiêu đề": { title: {} },
    "Loại": {
      select: {
        options: [
          { name: "TikTok", color: "red" },
          { name: "Facebook Post", color: "blue" },
          { name: "Email", color: "green" },
          { name: "YouTube", color: "orange" },
        ],
      },
    },
    "Hook": { rich_text: {} },
    "CTA": { rich_text: {} },
    "Rating": { number: {} },
    "Ngày dùng": { date: {} },
  });
  await createDatabase(contentId, "♻️", "Repurpose Tracker", {
    "Content gốc": { title: {} },
    "Đã repurpose thành": { rich_text: {} },
    "Ngày": { date: {} },
    "Kết quả": { rich_text: {} },
  });

  // ── 3. Affiliate Hub ──────────────────────────────────────
  console.log("\n🔗 Tạo Affiliate Hub...");
  const affiliateId = await createPage(PARENT_PAGE_ID, "🔗", "03 — Affiliate Hub");

  const programDbId = await createDatabase(affiliateId, "💼", "Program Tracker", affiliateProgramProps);
  await createDatabase(affiliateId, "🔗", "Link Manager", {
    "Tool": { title: {} },
    "Affiliate link gốc": { url: {} },
    "Short link": { url: {} },
    "Dùng trong content nào": { rich_text: {} },
  });
  await createDatabase(affiliateId, "💰", "Revenue Log", revenueLogProps);
  await createDatabase(affiliateId, "📋", "Review Pipeline", {
    "Tool": { title: {} },
    "Đã dùng thử": { checkbox: {} },
    "Rating (1–5)": { number: {} },
    "Bài review": { url: {} },
    "Video": { url: {} },
    "Đã đăng": { checkbox: {} },
    "Affiliate link": { url: {} },
  });

  // Thêm dữ liệu mẫu vào Program Tracker
  console.log("  📥 Nhập dữ liệu affiliate mẫu...");
  const samplePrograms = [
    {
      name: "Beehiiv", commission: "50% recurring — 12 tháng", cookie: "90 ngày",
      network: "Direct", link: "https://www.beehiiv.com/partners", status: "✅ Active",
    },
    {
      name: "Writesonic", commission: "30% recurring", cookie: "60 ngày",
      network: "Partnerstack", link: "https://app.partnerstack.com/application?partner=writesonic", status: "📋 Chưa đăng ký",
    },
    {
      name: "Make.com", commission: "35% recurring — 12 tháng", cookie: "90 ngày",
      network: "Direct", link: "https://www.make.com/en/affiliate-program", status: "📋 Chưa đăng ký",
    },
    {
      name: "SEMrush", commission: "$200 CPA", cookie: "120 ngày",
      network: "Impact", link: "https://www.semrush.com/partner/", status: "📋 Chưa đăng ký",
    },
    {
      name: "Canva", commission: "% per sale", cookie: "30 ngày",
      network: "Impact", link: "https://www.canva.com/affiliates/", status: "📋 Chưa đăng ký",
    },
    {
      name: "Jasper AI", commission: "25% recurring", cookie: "60 ngày",
      network: "Impact", link: "https://www.jasper.ai/affiliates", status: "📋 Chưa đăng ký",
    },
    {
      name: "ChatGPT (OpenAI)", commission: "Không có affiliate", cookie: "—",
      network: "—", link: "", status: "❌ Bị từ chối",
    },
  ];

  for (const prog of samplePrograms) {
    await notion.pages.create({
      parent: { database_id: programDbId },
      icon: { type: "emoji", emoji: "🔗" },
      properties: {
        "Tên Tool": { title: [{ text: { content: prog.name } }] },
        "Commission": { rich_text: [{ text: { content: prog.commission } }] },
        "Cookie Duration": { rich_text: [{ text: { content: prog.cookie } }] },
        "Network": { select: { name: prog.network === "—" ? "Direct" : prog.network } },
        ...(prog.link && { "Link Đăng ký": { url: prog.link } }),
        "Status": { select: { name: prog.status } },
        "Ghi chú": { rich_text: [{ text: { content: "" } }] },
      },
    });
    console.log(`    ➕ ${prog.name}`);
  }

  // ── 4. Lead & CRM ─────────────────────────────────────────
  console.log("\n📧 Tạo Lead & CRM...");
  const leadId = await createPage(PARENT_PAGE_ID, "📧", "04 — Lead & CRM", [
    callout("Sync tự động từ n8n webhook → Notion qua Make.com hoặc Zapier", "⚙️"),
  ]);

  await createDatabase(leadId, "👥", "Lead Database", leadDatabaseProps);
  await createDatabase(leadId, "📬", "Email Sequence Tracker", {
    "Tên sequence": { title: {} },
    "Email #": { number: {} },
    "Tiêu đề": { rich_text: {} },
    "Ngày gửi": { date: {} },
    "Open rate %": { number: { format: "percent" } },
    "Click rate %": { number: { format: "percent" } },
    "Conversion": { number: {} },
  });
  await createDatabase(leadId, "🎁", "Lead Magnet Log", {
    "Tên": { title: {} },
    "Landing page": { url: {} },
    "Leads thu được": { number: {} },
    "Conversion rate %": { number: { format: "percent" } },
  });

  // ── 5. Analytics & Revenue ────────────────────────────────
  console.log("\n📊 Tạo Analytics & Revenue...");
  const analyticsId = await createPage(PARENT_PAGE_ID, "📊", "05 — Analytics & Revenue");

  await createDatabase(analyticsId, "📈", "Monthly Report", {
    "Tháng": { title: {} },
    "Leads mới": { number: {} },
    "Total Leads": { number: {} },
    "Traffic": { number: {} },
    "Affiliate Revenue (VND)": { number: { format: "number_with_commas" } },
    "Content đã đăng": { number: {} },
    "Highlight": { rich_text: {} },
  });
  await createDatabase(analyticsId, "🎯", "Goal Tracker", goalTrackerProps);
  await createDatabase(analyticsId, "🧪", "A/B Test Log", abTestProps);

  // ── 6. Tech & Operations ──────────────────────────────────
  console.log("\n⚙️  Tạo Tech & Operations...");
  const techId = await createPage(PARENT_PAGE_ID, "⚙️", "06 — Tech & Operations", [
    h2("Tech Stack AnhxAI Lab"),
    bullet("🌐 Landing page: Vercel (anhxailab.vercel.app)"),
    bullet("⚙️  Automation: n8n (Vultr VPS)"),
    bullet("📧 Email: Brevo / MailChimp (chọn 1)"),
    bullet("💳 Thanh toán: SePay"),
    bullet("📊 Analytics: Google Analytics 4"),
    bullet("🤖 Telegram Bot: @AnhxAILabBot"),
    bullet("🔗 Short link: bit.ly hoặc Dub.co"),
    divider(),
    callout("KHÔNG lưu password thật vào Notion — dùng Bitwarden / 1Password", "🔐"),
  ]);

  await createDatabase(techId, "🔧", "n8n Workflow Log", {
    "Workflow": { title: {} },
    "Mục đích": { rich_text: {} },
    "Status": {
      select: {
        options: [
          { name: "✅ Active", color: "green" },
          { name: "🔧 Building", color: "yellow" },
          { name: "❌ Inactive", color: "red" },
        ],
      },
    },
    "Last updated": { date: {} },
    "Ghi chú": { rich_text: {} },
  });
  await createDatabase(techId, "📋", "SOP Library", sopProps);
  await createDatabase(techId, "🚨", "Issue Tracker", {
    "Vấn đề": { title: {} },
    "Ngày phát hiện": { date: {} },
    "Priority": {
      select: {
        options: [
          { name: "🔴 High", color: "red" },
          { name: "🟡 Medium", color: "yellow" },
          { name: "🟢 Low", color: "green" },
        ],
      },
    },
    "Status": {
      select: {
        options: [
          { name: "Open", color: "red" },
          { name: "In Progress", color: "yellow" },
          { name: "Resolved", color: "green" },
        ],
      },
    },
    "Giải pháp": { rich_text: {} },
    "Resolved date": { date: {} },
  });

  // ── 7. Assets Library ─────────────────────────────────────
  console.log("\n📁 Tạo Assets Library...");
  const assetsId = await createPage(PARENT_PAGE_ID, "📁", "07 — Assets Library", [
    h2("🎨 Brand Kit AnhxAI Lab"),
    bullet("Màu chính: #6C63FF (tím)"),
    bullet("Màu phụ: #2D2D2D, #F8F7FF"),
    bullet("Font heading: Be Vietnam Pro"),
    bullet("Font body: Roboto"),
    bullet("Tone: Chuyên nghiệp, gần gũi, thực tế — không hoa mỹ"),
    bullet("TikTok: @AnhxAILab | Email: AnhxAILab@gmail.com | Zalo: 0848282114"),
    divider(),
    h2("📄 Documents"),
    bullet("Lead magnet PDF — Bo-10-AI-Tools-AnhxAILab-2026.docx"),
    bullet("Landing page — anhxailab.vercel.app"),
    bullet("n8n Workflow — backup JSON"),
    divider(),
    callout("Upload file lên Google Drive rồi paste link vào đây để dễ truy cập", "💡"),
  ]);

  await createDatabase(assetsId, "🔖", "Swipe File", {
    "Nội dung": { title: {} },
    "Loại": {
      select: {
        options: [
          { name: "Hook", color: "red" },
          { name: "CTA", color: "green" },
          { name: "Headline", color: "blue" },
          { name: "Visual", color: "purple" },
          { name: "Email subject", color: "orange" },
        ],
      },
    },
    "Nguồn": { rich_text: {} },
    "Ngày lưu": { date: {} },
  });

  // ── DONE ──────────────────────────────────────────────────
  console.log("\n========================================");
  console.log("🎉 HOÀN THÀNH! Toàn bộ workspace đã được tạo.");
  console.log("\n📋 Tóm tắt:");
  console.log("  ✅ 8 sections chính");
  console.log("  ✅ 15 databases với đầy đủ properties");
  console.log("  ✅ 7 affiliate programs (dữ liệu mẫu)");
  console.log("  ✅ Brand kit, Tech stack, SOP placeholders");
  console.log("\n🚀 Vào notion.so để kiểm tra kết quả!");
}

// Chạy
buildWorkspace().catch((err) => {
  console.error("\n❌ Lỗi:", err.message);
  if (err.code === "unauthorized") {
    console.error("→ Kiểm tra lại NOTION_TOKEN");
  } else if (err.code === "object_not_found") {
    console.error("→ Kiểm tra lại PARENT_PAGE_ID và đã Connect integration chưa?");
  }
  process.exit(1);
});
