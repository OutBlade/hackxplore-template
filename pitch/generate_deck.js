const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "HackXplore 2026 Pitch Template";

// ── Palette ──────────────────────────────────────────────────────────────────
const NAVY      = "1C2B4A";
const TEAL      = "0D9488";
const TEAL_LIGHT = "CCEEEC";
const TEAL_BG   = "E6F7F5";
const DARK_CARD = "0D3B6B";
const WHITE     = "FFFFFF";
const LIGHT_BG  = "F8FAFC";
const GRAY      = "94A3B8";
const TEXT      = "1E293B";
const TEXT_MID  = "475569";
const BORDER    = "CBD5E1";

const makeShadow = () => ({ type: "outer", blur: 8, offset: 3, angle: 45, color: "000000", opacity: 0.12 });

// ── SLIDE 1: TITLE ───────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  // Decorative circles
  s.addShape(pres.shapes.OVAL, { x: 7.6, y: -1.4, w: 4.0, h: 4.0,
    fill: { color: TEAL, transparency: 78 }, line: { color: TEAL, width: 0 } });
  s.addShape(pres.shapes.OVAL, { x: -1.2, y: 3.6, w: 3.0, h: 3.0,
    fill: { color: TEAL, transparency: 85 }, line: { color: TEAL, width: 0 } });

  // Challenge pill
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.6, y: 0.5, w: 2.6, h: 0.4, fill: { color: TEAL },
    line: { color: TEAL, width: 0 }, rectRadius: 0.1 });
  s.addText("[CHALLENGE PARTNER]", { x: 0.6, y: 0.5, w: 2.6, h: 0.4,
    fontSize: 11, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });

  // Team name
  s.addText("[TEAM NAME]", { x: 0.6, y: 1.05, w: 7.8, h: 1.7,
    fontSize: 56, bold: true, fontFace: "Calibri", color: WHITE,
    align: "left", valign: "middle", margin: 0 });

  // Tagline
  s.addText("[One sentence — what you built and why it matters for this company]", {
    x: 0.6, y: 2.85, w: 7.2, h: 0.75,
    fontSize: 18, italic: true, color: TEAL_LIGHT,
    fontFace: "Calibri", align: "left", valign: "middle", margin: 0 });

  // Bottom bar
  s.addText("HackXplore 2026  |  27–28 June", {
    x: 0.6, y: 4.9, w: 4.5, h: 0.4,
    fontSize: 12, color: GRAY, align: "left", margin: 0 });
  s.addText("[Name 1]  ·  [Name 2]  ·  [Name 3]", {
    x: 5.5, y: 4.9, w: 4.1, h: 0.4,
    fontSize: 12, color: GRAY, align: "right", margin: 0 });

  s.addNotes(
    "15 sec max. State team name + challenge clearly. Jump straight into the problem — skip long intros.\n" +
    "Tip: Memorize this slide cold. You should be able to open with it while the slide is still loading."
  );
}

// ── SLIDE 2: PROBLEM ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: WHITE };

  s.addText("THE PROBLEM", { x: 0.6, y: 0.38, w: 3.5, h: 0.35,
    fontSize: 11, bold: true, color: TEAL, charSpacing: 3, align: "left", margin: 0 });

  s.addText("[Core pain point — one or two punchy sentences. Make the jury feel the frustration.]", {
    x: 0.6, y: 0.78, w: 5.8, h: 1.6,
    fontSize: 24, bold: true, fontFace: "Calibri", color: TEXT,
    align: "left", valign: "top", margin: 0 });

  // 3 pain rows
  const pains = [
    ["Cost",       "[Manual process costs X hours / €Y per week]"],
    ["Risk",       "[Errors or blind spots cause Z failures per year]"],
    ["Scale",      "[Problem affects N operations / machines / processes]"],
  ];
  pains.forEach(([label, desc], i) => {
    const y = 2.58 + i * 0.76;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y: y + 0.1, w: 0.2, h: 0.2,
      fill: { color: TEAL }, line: { color: TEAL, width: 0 } });
    s.addText(label, { x: 0.92, y, w: 1.3, h: 0.38,
      fontSize: 13, bold: true, color: TEXT, align: "left", margin: 0 });
    s.addText(desc, { x: 2.25, y, w: 4.2, h: 0.38,
      fontSize: 13, color: TEXT_MID, align: "left", margin: 0 });
  });

  // Big stat card (right)
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 7.05, y: 0.7, w: 2.55, h: 3.6,
    fill: { color: NAVY }, line: { color: NAVY, width: 0 },
    rectRadius: 0.15, shadow: makeShadow() });
  s.addText("[X%]", { x: 7.05, y: 1.2, w: 2.55, h: 1.2,
    fontSize: 54, bold: true, fontFace: "Calibri", color: TEAL_LIGHT,
    align: "center", valign: "middle", margin: 0 });
  s.addText("[of [Company]'s operations affected — or €X annual loss / Xh wasted per unit]", {
    x: 7.2, y: 2.45, w: 2.25, h: 1.55,
    fontSize: 13, color: WHITE, align: "center", valign: "middle", margin: 0 });

  s.addNotes(
    "45 sec. Lead with the stat — put the number first, context second.\n" +
    "Walk the three pain points top-to-bottom.\n" +
    "Use exact numbers from the company's challenge brief wherever possible — it shows you listened."
  );
}

// ── SLIDE 3: SOLUTION ───────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  s.addShape(pres.shapes.OVAL, { x: 8.3, y: 3.2, w: 3.2, h: 3.2,
    fill: { color: TEAL, transparency: 80 }, line: { color: TEAL, width: 0 } });

  s.addText("OUR SOLUTION", { x: 0.6, y: 0.38, w: 4, h: 0.35,
    fontSize: 11, bold: true, color: TEAL_LIGHT, charSpacing: 3, align: "left", margin: 0 });
  s.addText("[Product / Tool Name]", { x: 0.6, y: 0.78, w: 8.5, h: 0.9,
    fontSize: 38, bold: true, fontFace: "Calibri", color: WHITE, align: "left", margin: 0 });
  s.addText("[We built X that does Y — so that [Company] can finally Z]", {
    x: 0.6, y: 1.72, w: 8.2, h: 0.6,
    fontSize: 16, italic: true, color: TEAL_LIGHT, align: "left", margin: 0 });

  // 3 feature cards
  const features = [
    ["1", "Feature A",   "[What it does and what makes it clever or novel]"],
    ["2", "Feature B",   "[The key technical differentiator]"],
    ["3", "Feature C",   "[The user-facing benefit — why it's intuitive]"],
  ];
  features.forEach(([num, title, desc], i) => {
    const x = 0.6 + i * 3.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.55, w: 2.9, h: 2.45,
      fill: { color: DARK_CARD }, line: { color: TEAL, width: 1 }, rectRadius: 0.12 });
    s.addShape(pres.shapes.OVAL, { x: x + 0.18, y: 2.72, w: 0.4, h: 0.4,
      fill: { color: TEAL }, line: { color: TEAL, width: 0 } });
    s.addText(num, { x: x + 0.18, y: 2.72, w: 0.4, h: 0.4,
      fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(title, { x: x + 0.18, y: 3.22, w: 2.54, h: 0.4,
      fontSize: 14, bold: true, color: WHITE, align: "left", margin: 0 });
    s.addText(desc, { x: x + 0.18, y: 3.65, w: 2.54, h: 1.15,
      fontSize: 12, color: GRAY, align: "left", valign: "top", margin: 0 });
  });

  s.addNotes(
    "30 sec. Name the product first — give it a memorable name.\n" +
    "Cover each feature in one sentence.\n" +
    "Creativity counts 25%: make sure Feature A clearly shows the novel angle, not just 'we used AI'."
  );
}

// ── SLIDE 4: DEMO ───────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: LIGHT_BG };

  s.addText("LIVE DEMO", { x: 0.6, y: 0.38, w: 3, h: 0.35,
    fontSize: 11, bold: true, color: TEAL, charSpacing: 3, align: "left", margin: 0 });
  s.addText("See It In Action", { x: 0.6, y: 0.75, w: 8.0, h: 0.72,
    fontSize: 32, bold: true, fontFace: "Calibri", color: TEXT, align: "left", margin: 0 });

  // Screenshot placeholder
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.6, w: 6.1, h: 3.5,
    fill: { color: "E2E8F0" }, line: { color: BORDER, width: 1 }, rectRadius: 0.12 });
  s.addText("[ REPLACE WITH PROTOTYPE SCREENSHOT ]", { x: 0.6, y: 1.6, w: 6.1, h: 3.5,
    fontSize: 14, color: GRAY, align: "center", valign: "middle", margin: 0 });

  // 3 callout cards (right)
  const callouts = [
    ["Input",   "[What the user provides — file, sensor data, query]"],
    ["Output",  "[What the system returns — result, alert, insight]"],
    ["Speed",   "[X ms / X sec response time — or X accuracy]"],
  ];
  callouts.forEach(([label, desc], i) => {
    const y = 1.7 + i * 1.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.9, y, w: 2.7, h: 0.9,
      fill: { color: WHITE }, line: { color: BORDER, width: 1 },
      rectRadius: 0.1, shadow: makeShadow() });
    s.addText(label, { x: 7.05, y: y + 0.07, w: 2.4, h: 0.3,
      fontSize: 11, bold: true, color: TEAL, align: "left", margin: 0 });
    s.addText(desc, { x: 7.05, y: y + 0.42, w: 2.4, h: 0.38,
      fontSize: 11, color: TEXT_MID, align: "left", margin: 0 });
  });

  s.addNotes(
    "40 sec. IMPORTANT: open the browser tab before the pitch starts.\n" +
    "If screenshot only: walk through the UI step by step — 'user uploads X, sees Y, clicks Z'.\n" +
    "User-centricity counts 25%: mention any deliberate UX decisions you made."
  );
}

// ── SLIDE 5: HOW IT WORKS ──────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: WHITE };

  s.addText("UNDER THE HOOD", { x: 0.6, y: 0.38, w: 4, h: 0.35,
    fontSize: 11, bold: true, color: TEAL, charSpacing: 3, align: "left", margin: 0 });
  s.addText("How It Works", { x: 0.6, y: 0.75, w: 8.0, h: 0.68,
    fontSize: 32, bold: true, fontFace: "Calibri", color: TEXT, align: "left", margin: 0 });

  // Architecture boxes
  const steps = [
    { label: "Input / Data",   sub: "[Source + format]",        light: true },
    { label: "AI Model",        sub: "[Algorithm / Claude]",     light: false },
    { label: "Processing",      sub: "[Business logic]",         light: false },
    { label: "Output / UI",     sub: "[Streamlit / API result]", light: true },
  ];
  steps.forEach(({ label, sub, light }, i) => {
    const x = 0.5 + i * 2.35;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 2.1, h: 1.25,
      fill: { color: light ? LIGHT_BG : TEAL_BG },
      line: { color: light ? BORDER : TEAL, width: light ? 1 : 2 },
      rectRadius: 0.12, shadow: makeShadow() });
    s.addText(label, { x, y: 1.68, w: 2.1, h: 0.55,
      fontSize: 13, bold: true, color: light ? TEXT_MID : "0A3D35",
      align: "center", valign: "middle", margin: 0 });
    s.addText(sub, { x, y: 2.22, w: 2.1, h: 0.5,
      fontSize: 10, color: light ? GRAY : "2D7A72",
      align: "center", valign: "middle", margin: 0 });
    if (i < 3) {
      s.addShape(pres.shapes.LINE, { x: x + 2.1, y: 2.22, w: 0.25, h: 0,
        line: { color: TEAL, width: 2 } });
    }
  });

  // Subtext per box
  const descs = [
    "[e.g. image / CSV / sensor stream]",
    "[e.g. Isolation Forest / CV model / Claude]",
    "[e.g. threshold logic / scoring]",
    "[e.g. Streamlit dashboard / JSON API]",
  ];
  descs.forEach((d, i) => {
    s.addText(d, { x: 0.5 + i * 2.35, y: 3.0, w: 2.1, h: 0.3,
      fontSize: 10, color: GRAY, align: "center", margin: 0 });
  });

  // Tech stack tags
  s.addText("Stack:", { x: 0.6, y: 3.52, w: 0.9, h: 0.35,
    fontSize: 12, bold: true, color: TEXT_MID, align: "left", margin: 0 });
  const tags = ["Python", "FastAPI", "Streamlit", "OpenCV", "Claude API", "[+ add yours]"];
  tags.forEach((tag, i) => {
    const x = 1.5 + i * 1.42;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 3.52, w: 1.3, h: 0.35,
      fill: { color: NAVY }, line: { color: NAVY, width: 0 }, rectRadius: 0.08 });
    s.addText(tag, { x, y: 3.52, w: 1.3, h: 0.35,
      fontSize: 10, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
  });

  s.addNotes(
    "20 sec. Fast — jury wants to know the thing actually works.\n" +
    "Name the AI model specifically (don't just say 'AI').\n" +
    "Mention challenge-provided data or APIs if the company gave you any."
  );
}

// ── SLIDE 6: IMPACT & ROADMAP ───────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  s.addShape(pres.shapes.OVAL, { x: -1.2, y: -1.0, w: 4.0, h: 4.0,
    fill: { color: TEAL, transparency: 82 }, line: { color: TEAL, width: 0 } });

  s.addText("IMPACT & ROADMAP", { x: 0.6, y: 0.38, w: 5, h: 0.35,
    fontSize: 11, bold: true, color: TEAL_LIGHT, charSpacing: 3, align: "left", margin: 0 });
  s.addText("From Hackathon to Production", { x: 0.6, y: 0.75, w: 8.5, h: 0.7,
    fontSize: 32, bold: true, fontFace: "Calibri", color: WHITE, align: "left", margin: 0 });

  // 3 metric cards
  const metrics = [
    { num: "[X%]",  label: "reduction in\n[key pain point]" },
    { num: "[Xh]",  label: "saved per\n[unit / day / week]" },
    { num: "[€X]",  label: "estimated\nannual value" },
  ];
  metrics.forEach(({ num, label }, i) => {
    const x = 0.6 + i * 3.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 2.9, h: 1.45,
      fill: { color: DARK_CARD }, line: { color: TEAL, width: 1 }, rectRadius: 0.12 });
    s.addText(num, { x, y: 1.65, w: 2.9, h: 0.75,
      fontSize: 38, bold: true, fontFace: "Calibri", color: TEAL_LIGHT,
      align: "center", valign: "middle", margin: 0 });
    s.addText(label, { x: x + 0.2, y: 2.38, w: 2.5, h: 0.55,
      fontSize: 12, color: GRAY, align: "center", margin: 0 });
  });

  // Roadmap
  const roadmap = [
    { time: "Now",       text: "MVP running\nCore feature works end-to-end" },
    { time: "3 months",  text: "[Pilot with [Company]\nor integrate into system X]" },
    { time: "12 months", text: "[Full rollout to\nN sites / processes]" },
  ];
  roadmap.forEach(({ time, text }, i) => {
    const x = 0.6 + i * 3.15;
    s.addShape(pres.shapes.OVAL, { x: x + 1.2, y: 3.28, w: 0.5, h: 0.5,
      fill: { color: TEAL }, line: { color: TEAL, width: 0 } });
    if (i < 2) {
      s.addShape(pres.shapes.LINE, { x: x + 1.7, y: 3.53, w: 1.45, h: 0,
        line: { color: TEAL, width: 1, dashType: "dash" } });
    }
    s.addText(time, { x, y: 3.83, w: 2.9, h: 0.32,
      fontSize: 11, bold: true, color: TEAL_LIGHT, align: "center", margin: 0 });
    s.addText(text, { x: x + 0.1, y: 4.18, w: 2.7, h: 0.55,
      fontSize: 10, color: GRAY, align: "center", margin: 0 });
  });

  s.addNotes(
    "20 sec. Numbers must be real — estimate based on company data if possible, show your math briefly.\n" +
    "Realisability counts 25%: the roadmap is key evidence here.\n" +
    "Be specific: 'integrate via REST API into their existing MES system' beats 'deploy to production'."
  );
}

// ── SLIDE 7: TEAM ───────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: NAVY };

  s.addShape(pres.shapes.OVAL, { x: 7.2, y: -0.8, w: 4.5, h: 4.5,
    fill: { color: TEAL, transparency: 80 }, line: { color: TEAL, width: 0 } });

  s.addText("THE TEAM", { x: 0.6, y: 0.38, w: 4, h: 0.35,
    fontSize: 11, bold: true, color: TEAL_LIGHT, charSpacing: 3, align: "left", margin: 0 });
  s.addText("[Team Name]", { x: 0.6, y: 0.75, w: 7.5, h: 0.82,
    fontSize: 38, bold: true, fontFace: "Calibri", color: WHITE, align: "left", margin: 0 });

  const members = [
    { initials: "AB", name: "[Name 1]", role: "AI / ML",          detail: "[University / Company]" },
    { initials: "CD", name: "[Name 2]", role: "Frontend / UI",    detail: "[University / Company]" },
    { initials: "EF", name: "[Name 3]", role: "Pitch / Strategy", detail: "[University / Company]" },
  ];
  members.forEach(({ initials, name, role, detail }, i) => {
    const x = 0.6 + i * 3.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.78, w: 2.9, h: 2.7,
      fill: { color: DARK_CARD }, line: { color: TEAL, width: 1 }, rectRadius: 0.15 });
    s.addShape(pres.shapes.OVAL, { x: x + 1.05, y: 1.98, w: 0.85, h: 0.85,
      fill: { color: TEAL }, line: { color: TEAL, width: 0 } });
    s.addText(initials, { x: x + 1.05, y: 1.98, w: 0.85, h: 0.85,
      fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(name, { x: x + 0.15, y: 2.95, w: 2.6, h: 0.45,
      fontSize: 16, bold: true, color: WHITE, align: "center", margin: 0 });
    s.addText(role, { x: x + 0.15, y: 3.42, w: 2.6, h: 0.35,
      fontSize: 13, color: TEAL_LIGHT, align: "center", margin: 0 });
    s.addText(detail, { x: x + 0.15, y: 3.8, w: 2.6, h: 0.35,
      fontSize: 11, color: GRAY, align: "center", margin: 0 });
  });

  s.addText("Thank you  —  Questions?", { x: 0.6, y: 4.95, w: 8.8, h: 0.4,
    fontSize: 16, bold: true, color: TEAL_LIGHT, align: "center", margin: 0 });

  s.addNotes(
    "15 sec. Quick intro, then stop. Don't waste time — go straight to Q&A.\n\n" +
    "Prep these Q&A answers in advance:\n" +
    "- 'How would you integrate this with our existing systems?'\n" +
    "- 'What is the biggest technical limitation right now?'\n" +
    "- 'How did you handle [edge case X]?'\n" +
    "- 'Why this approach over [obvious alternative]?'"
  );
}

const OUT = "C:/Users/blade/hackxplore-template/pitch/HackXplore_Pitch_Template.pptx";
pres.writeFile({ fileName: OUT }).then(() => console.log("Written:", OUT));
