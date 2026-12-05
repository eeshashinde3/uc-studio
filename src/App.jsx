import React, { useState, useMemo } from "react";

// ============================================================================
// 1. CURATED VOICE-OF-CUSTOMER CORPUS (WITH RATINGS, HINGLISH & ENGLISH)
// ============================================================================
const EVIDENCE_RECORDS = [
  {
    id: "UC-101",
    rating: 1,
    sentiment: "Negative",
    lang: "Hinglish",
    category: "AC & Appliance Repair",
    friction: "Hidden Extra Charges",
    quote:
      "App pe ₹599 dikhaya tha, par technician ghar aake bola gas top-up aur valve ke ₹1,800 extra lagenge. Agli baar local wale ko bulaunga.",
    source: "Play Store • Pune",
  },
  {
    id: "UC-102",
    rating: 5,
    sentiment: "Positive",
    lang: "Hinglish",
    category: "Home Deep Cleaning",
    friction: "Same-Pro Continuity",
    quote:
      "Bhaiya ne sofa aur kitchen ekdum chamka diya! Agar app mein 'Book Same Professional' ka direct button hota toh 2 mahine baad wapas wahi book karta.",
    source: "Reddit • r/IndianStartups",
  },
  {
    id: "UC-103",
    rating: 2,
    sentiment: "Negative",
    lang: "English",
    category: "Salon & Grooming",
    friction: "Weekend Slot Scarcity",
    quote:
      "Tried repeating my monthly haircut on Saturday morning—zero slots available until Tuesday. Ended up walking into a nearby salon instead.",
    source: "App Store • Bengaluru",
  },
  {
    id: "UC-104",
    rating: 2,
    sentiment: "Negative",
    lang: "Hinglish",
    category: "Plumbing & Electrical",
    friction: "Rate Card Transparency",
    quote:
      "Spare part ka price bill mein clear nahi tha. Chote kaam ke liye baar-baar inspection fee dena irritating lagta hai.",
    source: "X / Twitter • Mumbai",
  },
  {
    id: "UC-105",
    rating: 5,
    sentiment: "Positive",
    lang: "English",
    category: "Pest Control",
    friction: "75-Day Maintenance Nudge",
    quote:
      "Cockroach gel treatment works great for 3 months, but I always forget when to rebook until they come back. A timely 75-day reminder would help.",
    source: "Trustpilot • Hyderabad",
  },
  {
    id: "UC-106",
    rating: 4,
    sentiment: "Positive",
    lang: "Hinglish",
    category: "AC & Appliance Repair",
    friction: "1-Tap Repeat Flow",
    quote:
      "Har 3 mahine mein AC filter clean karwana padta hai. Purani booking se 1-click repeat ka option front screen pe hona chahiye.",
    source: "Play Store • Delhi NCR",
  },
  {
    id: "UC-107",
    rating: 1,
    sentiment: "Negative",
    lang: "English",
    category: "Sofa & Carpet Cleaning",
    friction: "Scope & Quote Lock",
    quote:
      "Booked 5-seater sofa cleaning, technician said fabric type needs 'shampoo upgrade' costing 40% more. Feels like bait-and-switch.",
    source: "Reddit • r/Bangalore",
  },
  {
    id: "UC-108",
    rating: 1,
    sentiment: "Negative",
    lang: "Hinglish",
    category: "Salon & Grooming",
    friction: "Last-Minute Pro Cancel",
    quote:
      "Slot confirm hone ke 30 min pehle pro ne cancel kar diya. Function ke time pe aisa hota hai toh bharosa toot jaata hai.",
    source: "Play Store • Pune",
  },
];

// ============================================================================
// 2. OPPORTUNITY LEVERS (ZERO-DISCOUNT, ZERO-PAY-CHANGE)
// ============================================================================
const LEVERS = [
  {
    title: "Upfront Rate-Card & Quote Lock",
    hinglishSub: "Checkout pe hi spare parts aur gas charge ka clear price band",
    share: 34,
    multiplier: "1.35x Complaint Cap",
    lift: "+3.8%",
    liftRange: "+3.4% to +4.2%",
    color: "#0f766e",
  },
  {
    title: "1-Tap Same-Pro Rebook + Day-75 Nudge",
    hinglishSub: "Home screen pe 'Book Same Technician' card + smart reminder",
    share: 29,
    multiplier: "2.10x Silent Churn",
    lift: "+3.1%",
    liftRange: "+2.8% to +3.5%",
    color: "#1d4ed8",
  },
  {
    title: "Backup Pro Slot Guarantee",
    hinglishSub: "Peak weekend slots pe auto-backup partner taaki cancel na ho",
    share: 22,
    multiplier: "1.45x Reliability",
    lift: "+1.8%",
    liftRange: "+1.6% to +2.1%",
    color: "#b45309",
  },
  {
    title: "Digital Service Log & Next-Due Card",
    hinglishSub: "Pichli service ki warranty aur next due date ka simple tracker",
    share: 15,
    multiplier: "1.80x Recall",
    lift: "+1.3%",
    liftRange: "+1.1% to +1.5%",
    color: "#6d28d9",
  },
];

// ============================================================================
// 3. GUARDRAILS & SCOPE RULES
// ============================================================================
const GUARDRAILS = [
  {
    metric: "Quote Variance",
    target: "≤ 15%",
    why: "Stops post-inspection bill shock between app estimate & final invoice",
  },
  {
    metric: "CSAT Floor & Redo Rate",
    target: "≥ 4.7★",
    why: "Ensures faster 1-tap rebooking never compromises service quality",
  },
  {
    metric: "90-Day Nudge Opt-Out",
    target: "< 2.0%",
    why: "Prevents Day-45 & Day-75 repeat reminders from feeling spammy",
  },
  {
    metric: "Customer Cancellation Rate",
    target: "Flat / ↓",
    why: "Verifies that quick slot nudges don't trigger low-intent bookings",
  },
  {
    metric: "Repeat AOV Floor",
    target: "≥ ₹850",
    why: "Confirms organic repeat growth with zero discounting or price cuts",
  },
];

// ============================================================================
// 4. QUICK PROMPTS (8 CASE QUESTIONS + DATA QUERIES)
// ============================================================================
const QUICK_PROMPTS = [
  { short: "Q1: Top Drivers", full: "Q1: What are the top 3 drivers stopping 90-day repeat bookings?" },
  { short: "Q2: Hinglish Summary", full: "Q2: Customers repeat kyun nahi kar rahe? Hinglish mein samjhao." },
  { short: "Q3: Bias Math", full: "Q3: How do we adjust for public review bias (complaint skew vs silent churn)?" },
  { short: "Q4: 42% → 50% Math", full: "Q4: Starting from 42% baseline, how do we reach ~50% repeat without discounts?" },
  { short: "Q5: Product Fixes", full: "Q5: Give concrete product solutions under zero-discount and zero-partner-pay rules." },
  { short: "Q6: Guardrails", full: "Q6: Which guardrail metrics protect CSAT and quote trust?" },
  { short: "Q7: Cohort Split", full: "Q7: How do Salon/Cleaning cohorts differ from AC/Appliance repair cohorts?" },
  { short: "Q8: A/B Test Plan", full: "Q8: Design a 6-week A/B experiment to validate Same-Pro Rebook + Quote Lock." },
  { short: "Highest Reviews", full: "Which are the highest rated reviews and what do customers love?" },
  { short: "Negative & Pain Points", full: "Give a summary of all negative reviews and top customer pain points." },
];

// ============================================================================
// 5. DATA-AWARE LOCAL ENGINE (ANSWERS GENERAL, REVIEW & Q1–Q8 QUERIES)
// ============================================================================
function getEngineResponse(query, forceHinglish) {
  const q = query.toLowerCase();
  const isHinglish =
    forceHinglish ||
    /\b(kya|kyun|kaise|batao|samjhao|mein|hai|nahi|kar|liye|ka|ki|ke|aur|wala|bhai|sabse|accha|kharab)\b/.test(q);

  const positives = EVIDENCE_RECORDS.filter((r) => r.sentiment === "Positive");
  const negatives = EVIDENCE_RECORDS.filter((r) => r.sentiment === "Negative");
  const fiveStar = EVIDENCE_RECORDS.filter((r) => r.rating === 5);
  const oneStar = EVIDENCE_RECORDS.filter((r) => r.rating === 1);

  // A. HIGHEST / POSITIVE REVIEWS QUERY
  if (
    q.includes("highest") ||
    q.includes("best review") ||
    q.includes("top review") ||
    q.includes("5 star") ||
    q.includes("positive") ||
    q.includes("love") ||
    q.includes("sabse accha")
  ) {
    const items = fiveStar
      .map((r) => `• **[${r.id} • ${r.rating}★ • ${r.category}]:** “${r.quote}” _(${r.source})_`)
      .join("\n");

    return isHinglish
      ? `**Sabse Highest Rated (5★) Reviews aur Customer Feedback:**\n\nTotal **${positives.length} positive reviews** mein se yeh top **5★ reviews** hain:\n\n${items}\n\n**Key Takeaway (Hinglish):** Customers service quality se khush hain, bas unhe **'Book Same Professional'** button aur **75-day reminder** chahiye.`
      : `**Highest-Rated Reviews (5★ Top Performers):**\n\nOut of **${positives.length} positive records** (avg **4.7★**), here are the highest-rated **5★ reviews**:\n\n${items}\n\n**What Customers Love & Request:** High service satisfaction when quality is delivered—customers actively ask for a **1-Tap Same-Pro Rebook button** and **proactive 75-day maintenance reminders**.`;
  }

  // B. NEGATIVE REVIEWS / PAIN POINTS / SUMMARY QUERY
  if (
    q.includes("negative") ||
    q.includes("pain") ||
    q.includes("painpoint") ||
    q.includes("pain point") ||
    q.includes("complaint") ||
    q.includes("worst") ||
    q.includes("lowest") ||
    q.includes("1 star") ||
    q.includes("problem") ||
    q.includes("kharab") ||
    (q.includes("summary") && !q.includes("q2"))
  ) {
    const negList = negatives
      .map((r) => `• **[${r.id} • ${r.rating}★ • ${r.friction}]:** “${r.quote}”`)
      .join("\n");

    return isHinglish
      ? `**Negative Reviews Summary & Top Pain Points (${negatives.length}/${EVIDENCE_RECORDS.length} Records):**\n\n**Top 3 Customer Pain Points:**\n1. **Hidden Extra Charges & Quote Shock (UC-101, UC-104, UC-107):** App pe ₹599 dikhta hai par ghar aake gas, shampoo upgrade ya spare parts ke extra paise maange jaate hain.\n2. **Weekend Slot Scarcity (UC-103):** Saturday/Sunday ko salon slots nahi milte.\n3. **Last-Minute Cancellation (UC-108):** Slot se 30 min pehle technician cancel kar deta hai.\n\n**Sabhi Negative & 1★ Reviews:**\n${negList}`
      : `**Negative Reviews Summary & Core Pain Points (${negatives.length} of ${EVIDENCE_RECORDS.length} Records):**\n\n**Top 3 Customer Pain Points:**\n1. **Post-Inspection Quote Shock & Hidden Add-Ons (3 records — UC-101, UC-104, UC-107):** Technicians quote 40%–300% extra on-site for gas top-ups, spare parts, or fabric upgrades.\n2. **Weekend Slot Scarcity (UC-103):** Zero Saturday morning availability pushes Salon users to local walk-ins.\n3. **Last-Minute Partner Cancellations (UC-108):** Cancellations 30 minutes before scheduled slots break trust.\n\n**All Negative Evidence (${oneStar.length} are 1★ Critical):**\n${negList}`;
  }

  // C. HINGLISH-ONLY REVIEWS QUERY
  if (q.includes("hinglish review") || q.includes("hindi review") || q.includes("fetch hinglish")) {
    const hinglishRecs = EVIDENCE_RECORDS.filter((r) => r.lang === "Hinglish");
    const list = hinglishRecs
      .map((r) => `• **[${r.id} • ${r.rating}★ • ${r.category}]:** “${r.quote}”`)
      .join("\n");
    return `**Fetched ${hinglishRecs.length} Hinglish Customer Records:**\n\n${list}`;
  }

  // D. ALL REVIEWS / DATASET OVERVIEW
  if (q.includes("all review") || q.includes("how many review") || q.includes("dataset") || q.includes("overview")) {
    const avg = (
      EVIDENCE_RECORDS.reduce((acc, r) => acc + r.rating, 0) / EVIDENCE_RECORDS.length
    ).toFixed(1);
    return `**Dataset Overview (${EVIDENCE_RECORDS.length} Total Reviews):**\n\n• **Average Rating:** ${avg}★\n• **Positive Reviews:** ${positives.length} (includes ${fiveStar.length} five-star reviews)\n• **Negative Reviews:** ${negatives.length} (includes ${oneStar.length} one-star reviews)\n• **Language Split:** 5 Hinglish records, 3 English records\n• **Top Friction Theme:** Hidden Extra Charges & Rate-Card Transparency (34% share)`;
  }

  // E. SPECIFIC CASE QUESTIONS Q3–Q8
  if (q.includes("q3") || q.includes("bias")) {
    return isHinglish
      ? `**Public Review Bias Kaise Fix Kiya (Q3 — Hinglish):**\n\n• **Complaint Skew (1.35x Cap):** Log gussa hone par Play Store pe review likhte hain (jaise extra gas charge). Hum isko 1.35x pe cap karte hain taaki data skew na ho.\n• **Silent Churn (2.10x Multiplier):** Jo customers khush hain par Day-75 pe rebook karna bhool jaate hain, woh review nahi likhte. Unke liye 2.10x multiplier lagaya hai.`
      : `**Correcting Public Feedback Bias (Q3):**\n\n• **Complaint Skew (1.35x Cap):** Angry users over-index on public reviews (e.g., surprise add-ons). Capping at 1.35x prevents over-weighting vocal edge cases.\n• **Silent Churn Multiplier (2.10x Multiplier):** Satisfied users who forget to rebook at Day 75 rarely post reviews. We apply a 2.10x weight to passive recall friction validated against funnel drop-offs.`;
  }

  if (q.includes("q4") || q.includes("42%") || q.includes("math") || q.includes("sizing")) {
    return isHinglish
      ? `**42% Se 50.4% Ka Sizing Math (Q4 — Hinglish):**\n\n• **Abhi Ka Baseline:** 42.0% core users 90 din mein repeat karte hain (redos & refunds hatakar).\n• **Quote & Rate-Card Lock:** +3.8% lift\n• **1-Tap Same-Pro + Day-75 Reminder:** +3.1% lift\n• **Backup Pro Slot Guarantee:** +1.8% lift\n• **Total Target:** **50.4% (+8.4% lift)** bina kisi discount ke.`
      : `**42% → 50.4% Opportunity Sizing Math (Q4):**\n\n• **Current Baseline:** 42.0% 90-day repeat rate (excluding InstaHelp, redos, warranty & refunds).\n• **Upfront Rate-Card Lock:** +3.8% lift\n• **1-Tap Same-Pro + Day-75 Nudge:** +3.1% lift\n• **Backup Pro Slot Guarantee:** +1.8% lift\n• **Projected Total:** **50.4% (+8.4% net lift)** with zero discounting.`;
  }

  if (q.includes("q6") || q.includes("guardrail")) {
    return isHinglish
      ? `**5 Zaroori Guardrails (Q6 — Hinglish):**\n\n1. **Quote Variance ≤ 15%:** App estimate aur final bill mein zyada farak nahi hona chahiye.\n2. **CSAT Floor ≥ 4.7★:** Repeat badhane ke chakkar mein service quality nahi girni chahiye.\n3. **Opt-Out Rate < 2%:** WhatsApp/Push reminders irritating nahi hone chahiye.\n4. **Customer Cancellations:** Flat ya kam rehne chahiye.\n5. **Repeat AOV ≥ ₹850:** Bina discount ke healthy order value maintain honi chahiye.`
      : `**5 Mandatory Guardrail Metrics (Q6):**\n\n1. **Quote Variance ≤ 15%:** Caps discrepancy between checkout estimate and final invoice.\n2. **CSAT Floor ≥ 4.7★:** Protects service quality as repeat velocity scales.\n3. **Notification Opt-Out < 2.0%:** Keeps Day-45 and Day-75 nudges high-signal.\n4. **Customer Cancellation Rate:** Ensures nudges don't drive speculative bookings.\n5. **Repeat AOV Floor ≥ ₹850:** Confirms organic repeat without price erosion.`;
  }

  if (q.includes("q7") || q.includes("cohort")) {
    return isHinglish
      ? `**Cohort Comparison (Q7 — Hinglish):**\n\n• **Habit Categories (Salon, Cleaning):** Baseline ~48% hai. Yahan weekend slot milna aur **same beautician/cleaner** milna sabse bada factor hai.\n• **Repair Categories (AC, Plumbing):** Baseline ~35% hai. Yahan **hidden extra charges ka darr** aur 75-day maintenance bhool jaana main blockers hain.`
      : `**Cohort Breakdown: Habit vs. Break-Fix (Q7):**\n\n• **Habit Cohorts (Salon, Home Cleaning — ~48% baseline):** Driven by 30–60 day routines; primary friction is weekend slot availability and same-partner continuity.\n• **Maintenance/Repair Cohorts (AC, Plumbing — ~35% baseline):** Primary friction is post-inspection quote anxiety and forgetting 75-day preventive maintenance.`;
  }

  if (q.includes("q8") || q.includes("test") || q.includes("experiment")) {
    return isHinglish
      ? `**6-Week A/B Test Plan (Q8 — Hinglish):**\n\n• **Users:** Jin customers ne core service complete ki hai aur 4★+ rating di hai.\n• **Groups:** 50% Control vs 50% Treatment (Same-Pro Card + Clear Rate Card + Day-75 Reminder).\n• **Success Metric:** 90-day non-refunded repeat booking rate.\n• **Guardrails:** CSAT ≥ 4.7★ aur Quote Variance ≤ 15%.`
      : `**6-Week A/B Experiment Design (Q8):**\n\n• **Eligible Cohort:** Core-category anchor completions with CSAT ≥ 4★ (excluding redos, warranty, refunds).\n• **Split:** 50% Control vs. 50% Treatment (Rate-Card Preview + 1-Tap Same-Pro Card + Day-75 Nudge).\n• **Primary Metric:** 90-day non-refunded repeat booking rate.\n• **Guardrails:** Quote variance ≤ 15%, CSAT ≥ 4.7★, Opt-out < 2%.`;
  }

  // F. DEFAULT Q1 / Q2 / Q5 SYNTHESIS
  return isHinglish
    ? `**90-Day Repeat Growth Ka Core Plan (Q1, Q2 & Q5 — Hinglish):**\n\nBina discount aur bina partner pay badle **42% se 50.4%** repeat laane ke 3 main steps:\n\n1. **Upfront Rate-Card Lock (+3.8%):** Checkout pe hi spare parts aur gas top-up ka clear price dikhao taaki ghar pe surprise bill na aaye.\n2. **1-Tap 'Book Same Pro' (+3.1%):** Home screen pe pichle trusted technician ko 1-click mein wapas book karne ka card aur Day-75 reminder.\n3. **Backup Pro Guarantee (+1.8%):** Weekend slots pe auto-backup partner taaki last-minute cancellation na ho.`
    : `**Core Discovery Synthesis (Q1 & Q5 — Zero-Discount Strategy):**\n\n1. **Upfront Rate-Card & Scope Lock (+3.8%):** Eliminate post-inspection price shock by showing standardized spare-part and add-on bands at checkout.\n2. **1-Tap Same-Pro Rebook (+3.1%):** Surface a persistent home card to rebook 4.8★+ partners in one tap, paired with Day-75 maintenance reminders.\n3. **Backup Pro Slot Guarantee (+1.8%):** Auto-assign standby partners on peak weekend slots to prevent last-minute cancellations.`;
}

// Helper to cleanly render **bold** markdown without raw asterisks
function FormattedText({ text }) {
  return (
    <div>
      {text.split("\n").map((line, idx) => {
        if (!line.trim()) return <div key={idx} style={{ height: "10px" }} />;
        const parts = line.split(/(\*\*.*?\*\*)/g);
        return (
          <p key={idx} style={{ margin: "0 0 8px 0", lineHeight: "1.6" }}>
            {parts.map((part, i) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={i} style={{ color: "#0f172a", fontWeight: 700 }}>
                  {part.slice(2, -2)}
                </strong>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </p>
        );
      })}
    </div>
  );
}

// ============================================================================
// 6. MAIN APP COMPONENT (MODERN SPLIT WORKSPACE)
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState("opportunity");
  const [langFilter, setLangFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [replyInHinglish, setReplyInHinglish] = useState(false);
  const [promptInput, setPromptInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      role: "engine",
      text: "**Ready.** Ask any question about the reviews (e.g., *highest review*, *negative summary*, *top pain points*) or click any prompt below in **English or Hinglish**.",
    },
  ]);

  const filteredEvidence = useMemo(() => {
    return EVIDENCE_RECORDS.filter((rec) => {
      const matchLang = langFilter === "All" || rec.lang === langFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchText =
        !q ||
        rec.quote.toLowerCase().includes(q) ||
        rec.category.toLowerCase().includes(q) ||
        rec.friction.toLowerCase().includes(q) ||
        rec.sentiment.toLowerCase().includes(q);
      return matchLang && matchText;
    });
  }, [langFilter, searchQuery]);

  const handleAsk = async (customText) => {
    const query = (customText || promptInput).trim();
    if (!query) return;

    setPromptInput("");
    setChatHistory((prev) => [...prev, { role: "user", text: query }]);
    setLoading(true);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const effectiveQuery = replyInHinglish ? `${query} (Reply in clear Hinglish)` : query;

    if (!apiKey) {
      setTimeout(() => {
        const reply = getEngineResponse(effectiveQuery, replyInHinglish);
        setChatHistory((prev) => [...prev, { role: "engine", text: reply }]);
        setLoading(false);
      }, 200);
      return;
    }

    try {
      const corpusJson = JSON.stringify(EVIDENCE_RECORDS);
      const systemPrompt = `You are the Urban Company Consumer Growth Discovery Engine.
You have full access to the customer review dataset below:
${corpusJson}

Case Context:
- Goal: Lift 90-day repeat bookings from 42.0% to ~50.4% after core-category anchor bookings (AC/Appliance, Salon, Cleaning, Plumbing, Pest Control).
- Exclusions: InstaHelp, redos, warranty claims, refunded bookings.
- Strict Constraints: NO discounts, NO pricing changes, NO provider pay/management changes.
- Levers: (1) Upfront Rate-Card Lock (+3.8%, 1.35x complaint cap), (2) 1-Tap Same-Pro Rebook + Day-75 Nudge (+3.1%, 2.10x silent churn multiplier), (3) Backup Pro Slot Guarantee (+1.8%).
- Guardrails: Quote variance <= 15%, CSAT >= 4.7*, Notification opt-out < 2%, Customer cancellation rate, Repeat AOV >= ₹850.

Instructions:
- Answer ANY question directly using the review dataset above (including highest/lowest rated reviews, negative review summaries, pain points, category stats) as well as Q1–Q8 case questions.
- Language Rule: ${
        replyInHinglish
          ? "Reply in natural, crisp Hinglish (Hindi written in English script)."
          : "Match the user's language—if they ask in Hinglish, reply in Hinglish; if English, reply in English."
      }
- Format cleanly with bold headings and concise bullet points.`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nUser Question: ${query}` }] }],
          }),
        }
      );
      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        getEngineResponse(effectiveQuery, replyInHinglish);

      setChatHistory((prev) => [...prev, { role: "engine", text }]);
    } catch {
      const fallback = getEngineResponse(effectiveQuery, replyInHinglish);
      setChatHistory((prev) => [...prev, { role: "engine", text: fallback }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.appShell}>
      {/* TOP BAR */}
      <header style={styles.topBar}>
        <div style={styles.topBarInner}>
          <div>
            <div style={styles.eyebrow}>URBAN COMPANY • GROWTH DISCOVERY STUDIO</div>
            <h1 style={styles.mainTitle}>90-Day Repeat Booking Engine</h1>
          </div>

          <div style={styles.kpiStrip}>
            <div style={styles.kpiPill}>
              <span style={styles.kpiPillLabel}>Baseline</span>
              <strong style={styles.kpiPillVal}>42.0%</strong>
            </div>
            <div style={{ ...styles.kpiPill, backgroundColor: "#ecfdf5", borderColor: "#a7f3d0" }}>
              <span style={{ ...styles.kpiPillLabel, color: "#065f46" }}>Target Lift</span>
              <strong style={{ ...styles.kpiPillVal, color: "#047857" }}>50.4% (+8.4%)</strong>
            </div>
            <div style={styles.kpiPill}>
              <span style={styles.kpiPillLabel}>Constraint</span>
              <strong style={styles.kpiPillVal}>₹0 Discount</strong>
            </div>
          </div>
        </div>
      </header>

      {/* SPLIT WORKSPACE: LEFT (EXPLORER) + RIGHT (STICKY ASK ENGINE) */}
      <main style={styles.workspace}>
        {/* LEFT PANE */}
        <section style={styles.leftPane}>
          {/* CLEAN SEGMENTED TABS */}
          <div style={styles.tabBar}>
            {[
              { id: "opportunity", label: "1. Sizing & Levers" },
              { id: "evidence", label: "2. Hinglish & English VoC" },
              { id: "guardrails", label: "3. Guardrails & Rules" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={activeTab === tab.id ? styles.tabActive : styles.tabBtn}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: OPPORTUNITY & BIAS SIZING */}
          {activeTab === "opportunity" && (
            <div style={styles.panelCard}>
              <h2 style={styles.sectionTitle}>Zero-Discount Growth Levers</h2>
              <p style={styles.sectionDesc}>
                Bias-adjusted impact across core categories (AC, Salon, Cleaning, Plumbing, Pest Control).
              </p>

              <div style={styles.leverStack}>
                {LEVERS.map((item, i) => (
                  <div key={i} style={styles.leverCard}>
                    <div style={styles.leverTop}>
                      <div>
                        <div style={styles.leverTitle}>{item.title}</div>
                        <div style={styles.leverSub}>{item.hinglishSub}</div>
                      </div>
                      <div style={{ ...styles.liftBadge, color: item.color }}>{item.lift}</div>
                    </div>

                    <div style={styles.barTrack}>
                      <div
                        style={{
                          ...styles.barFill,
                          width: `${item.share * 2.5}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>

                    <div style={styles.leverMeta}>
                      <span>Friction Share: <strong>{item.share}%</strong></span>
                      <span>Bias Weight: <strong>{item.multiplier}</strong></span>
                      <span>Range: <strong>{item.liftRange}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: HINGLISH & ENGLISH EVIDENCE FEED */}
          {activeTab === "evidence" && (
            <div style={styles.panelCard}>
              <div style={styles.evidenceHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>Customer Voice Corpus</h2>
                  <p style={styles.sectionDesc}>Filter real Hinglish & English friction signals.</p>
                </div>

                <div style={styles.langToggleGroup}>
                  {["All", "Hinglish", "English"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLangFilter(lang)}
                      style={langFilter === lang ? styles.chipActive : styles.chipBtn}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Hinglish or English keywords (e.g., 'gas', 'same', 'slot', 'negative')..."
                style={styles.searchInput}
              />

              <div style={styles.quoteList}>
                {filteredEvidence.map((rec) => (
                  <div key={rec.id} style={styles.quoteCard}>
                    <div style={styles.quoteTop}>
                      <span
                        style={
                          rec.sentiment === "Positive" ? styles.badgePos : styles.badgeNeg
                        }
                      >
                        {rec.rating}★ {rec.sentiment}
                      </span>
                      <span
                        style={
                          rec.lang === "Hinglish"
                            ? styles.badgeHinglish
                            : styles.badgeEnglish
                        }
                      >
                        {rec.lang}
                      </span>
                      <span style={styles.quoteCat}>{rec.category}</span>
                      <span style={styles.quoteFriction}>• {rec.friction}</span>
                    </div>
                    <p style={styles.quoteBody}>“{rec.quote}”</p>
                    <div style={styles.quoteFooter}>
                      {rec.id} • {rec.source}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: GUARDRAILS & EXCLUSIONS */}
          {activeTab === "guardrails" && (
            <div style={styles.panelCard}>
              <h2 style={styles.sectionTitle}>Guardrail Metrics & Scope Rules</h2>
              <p style={styles.sectionDesc}>
                Excludes InstaHelp, redos, warranty claims, and refunded bookings.
              </p>

              <div style={styles.guardrailList}>
                {GUARDRAILS.map((g, idx) => (
                  <div key={idx} style={styles.guardrailRow}>
                    <div style={styles.guardrailLeft}>
                      <div style={styles.guardrailName}>{g.metric}</div>
                      <div style={styles.guardrailWhy}>{g.why}</div>
                    </div>
                    <div style={styles.guardrailTarget}>{g.target}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT PANE: STICKY AI CO-PILOT (ENGLISH + HINGLISH + ALL QUESTIONS) */}
        <aside style={styles.rightPane}>
          <div style={styles.copilotCard}>
            <div style={styles.copilotHeader}>
              <div>
                <h2 style={styles.copilotTitle}>Ask the Engine</h2>
                <span style={styles.copilotSub}>Answers reviews, pain points & Q1–Q8</span>
              </div>

              <button
                onClick={() => setReplyInHinglish(!replyInHinglish)}
                style={replyInHinglish ? styles.hinglishModeOn : styles.hinglishModeOff}
                title="Toggle default reply language"
              >
                {replyInHinglish ? "🇮🇳 Hinglish: ON" : "🌐 Auto Language"}
              </button>
            </div>

            {/* QUICK QUESTION PILLS */}
            <div style={styles.qGrid}>
              {QUICK_PROMPTS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAsk(q.full)}
                  style={styles.qPill}
                >
                  {q.short}
                </button>
              ))}
            </div>

            {/* CHAT FEED */}
            <div style={styles.chatBox}>
              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  style={msg.role === "user" ? styles.userBubble : styles.engineBubble}
                >
                  <FormattedText text={msg.text} />
                </div>
              ))}
              {loading && (
                <div style={styles.engineBubble}>Analyzing discovery corpus...</div>
              )}
            </div>

            {/* INPUT BAR */}
            <div style={styles.inputRow}>
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                placeholder="Ask anything (e.g., negative reviews summary)..."
                style={styles.chatInput}
              />
              <button
                onClick={() => handleAsk()}
                disabled={loading}
                style={styles.sendBtn}
              >
                Ask
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

// ============================================================================
// 7. CLEAN, LARGE-FONT STUDIO STYLES (18PX BASE)
// ============================================================================
const styles = {
  appShell: {
    minHeight: "100vh",
    backgroundColor: "#f6f5f2",
    color: "#18181b",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontSize: "18px",
  },
  topBar: {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e4e4e7",
    padding: "22px 28px",
  },
  topBarInner: {
    maxWidth: "1360px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },
  eyebrow: {
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.06em",
    color: "#0f766e",
    marginBottom: "4px",
  },
  mainTitle: {
    fontSize: "28px",
    fontWeight: 800,
    margin: 0,
    color: "#18181b",
  },
  kpiStrip: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  kpiPill: {
    backgroundColor: "#fafafa",
    border: "1px solid #e4e4e7",
    borderRadius: "12px",
    padding: "10px 16px",
    display: "flex",
    flexDirection: "column",
  },
  kpiPillLabel: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#71717a",
  },
  kpiPillVal: {
    fontSize: "21px",
    fontWeight: 800,
    color: "#18181b",
  },
  workspace: {
    maxWidth: "1360px",
    margin: "0 auto",
    padding: "28px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(460px, 1fr))",
    gap: "28px",
    alignItems: "start",
  },
  leftPane: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  tabBar: {
    display: "flex",
    gap: "10px",
    backgroundColor: "#eae8e3",
    padding: "6px",
    borderRadius: "14px",
    flexWrap: "wrap",
  },
  tabBtn: {
    flex: 1,
    padding: "12px 16px",
    fontSize: "17px",
    fontWeight: 600,
    border: "none",
    borderRadius: "10px",
    backgroundColor: "transparent",
    color: "#52525b",
    cursor: "pointer",
  },
  tabActive: {
    flex: 1,
    padding: "12px 16px",
    fontSize: "17px",
    fontWeight: 700,
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    color: "#18181b",
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
    cursor: "pointer",
  },
  panelCard: {
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    padding: "28px",
    border: "1px solid #e4e4e7",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: 800,
    margin: "0 0 6px 0",
  },
  sectionDesc: {
    fontSize: "17px",
    color: "#52525b",
    margin: "0 0 22px 0",
  },
  leverStack: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  leverCard: {
    padding: "20px",
    borderRadius: "14px",
    backgroundColor: "#fafafa",
    border: "1px solid #e4e4e7",
  },
  leverTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "12px",
  },
  leverTitle: {
    fontSize: "19px",
    fontWeight: 700,
    color: "#18181b",
  },
  leverSub: {
    fontSize: "16px",
    color: "#52525b",
    marginTop: "2px",
  },
  liftBadge: {
    fontSize: "22px",
    fontWeight: 800,
    backgroundColor: "#ffffff",
    padding: "6px 14px",
    borderRadius: "10px",
    border: "1px solid #e4e4e7",
  },
  barTrack: {
    height: "10px",
    backgroundColor: "#e4e4e7",
    borderRadius: "999px",
    overflow: "hidden",
    marginBottom: "12px",
  },
  barFill: {
    height: "100%",
    borderRadius: "999px",
  },
  leverMeta: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
    fontSize: "15px",
    color: "#52525b",
  },
  evidenceHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: "12px",
  },
  langToggleGroup: {
    display: "flex",
    gap: "8px",
  },
  chipBtn: {
    padding: "8px 14px",
    fontSize: "16px",
    fontWeight: 600,
    borderRadius: "10px",
    border: "1px solid #d4d4d8",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  },
  chipActive: {
    padding: "8px 14px",
    fontSize: "16px",
    fontWeight: 700,
    borderRadius: "10px",
    border: "1px solid #18181b",
    backgroundColor: "#18181b",
    color: "#ffffff",
    cursor: "pointer",
  },
  searchInput: {
    width: "100%",
    padding: "14px 16px",
    fontSize: "18px",
    borderRadius: "12px",
    border: "1px solid #d4d4d8",
    marginBottom: "18px",
    boxSizing: "border-box",
  },
  quoteList: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    maxHeight: "540px",
    overflowY: "auto",
  },
  quoteCard: {
    padding: "18px",
    borderRadius: "14px",
    backgroundColor: "#fafafa",
    border: "1px solid #e4e4e7",
  },
  quoteTop: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "8px",
  },
  badgePos: {
    backgroundColor: "#dcfce7",
    color: "#166534",
    fontWeight: 700,
    fontSize: "14px",
    padding: "3px 10px",
    borderRadius: "6px",
  },
  badgeNeg: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    fontWeight: 700,
    fontSize: "14px",
    padding: "3px 10px",
    borderRadius: "6px",
  },
  badgeHinglish: {
    backgroundColor: "#fef3c7",
    color: "#92400e",
    fontWeight: 700,
    fontSize: "14px",
    padding: "3px 10px",
    borderRadius: "6px",
  },
  badgeEnglish: {
    backgroundColor: "#e0e7ff",
    color: "#3730a3",
    fontWeight: 700,
    fontSize: "14px",
    padding: "3px 10px",
    borderRadius: "6px",
  },
  quoteCat: {
    fontSize: "15px",
    fontWeight: 700,
    color: "#27272a",
  },
  quoteFriction: {
    fontSize: "15px",
    color: "#71717a",
  },
  quoteBody: {
    fontSize: "18px",
    lineHeight: "1.55",
    margin: "0 0 8px 0",
    color: "#18181b",
  },
  quoteFooter: {
    fontSize: "14px",
    color: "#71717a",
  },
  guardrailList: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  guardrailRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    padding: "18px",
    borderRadius: "14px",
    backgroundColor: "#fafafa",
    border: "1px solid #e4e4e7",
  },
  guardrailLeft: {
    flex: 1,
  },
  guardrailName: {
    fontSize: "19px",
    fontWeight: 700,
    marginBottom: "4px",
  },
  guardrailWhy: {
    fontSize: "16px",
    color: "#52525b",
  },
  guardrailTarget: {
    fontSize: "20px",
    fontWeight: 800,
    color: "#0f766e",
    backgroundColor: "#ecfdf5",
    padding: "8px 14px",
    borderRadius: "10px",
    whiteSpace: "nowrap",
  },
  rightPane: {
    position: "sticky",
    top: "24px",
  },
  copilotCard: {
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    padding: "24px",
    border: "1px solid #e4e4e7",
    boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
  },
  copilotHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  },
  copilotTitle: {
    fontSize: "22px",
    fontWeight: 800,
    margin: 0,
  },
  copilotSub: {
    fontSize: "15px",
    color: "#71717a",
  },
  hinglishModeOff: {
    padding: "8px 12px",
    fontSize: "14px",
    fontWeight: 700,
    borderRadius: "10px",
    border: "1px solid #d4d4d8",
    backgroundColor: "#fafafa",
    cursor: "pointer",
  },
  hinglishModeOn: {
    padding: "8px 12px",
    fontSize: "14px",
    fontWeight: 700,
    borderRadius: "10px",
    border: "1px solid #d97706",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    cursor: "pointer",
  },
  qGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "8px",
    marginBottom: "16px",
  },
  qPill: {
    textAlign: "left",
    padding: "10px 12px",
    fontSize: "15px",
    fontWeight: 600,
    borderRadius: "10px",
    border: "1px solid #e4e4e7",
    backgroundColor: "#f8fafc",
    color: "#1e293b",
    cursor: "pointer",
  },
  chatBox: {
    backgroundColor: "#f8fafc",
    borderRadius: "14px",
    padding: "16px",
    minHeight: "260px",
    maxHeight: "380px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "14px",
    border: "1px solid #e4e4e7",
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#18181b",
    color: "#ffffff",
    padding: "12px 16px",
    borderRadius: "14px 14px 4px 14px",
    maxWidth: "88%",
    fontSize: "17px",
  },
  engineBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#ffffff",
    color: "#18181b",
    padding: "14px 16px",
    borderRadius: "14px 14px 14px 4px",
    border: "1px solid #e4e4e7",
    maxWidth: "96%",
    fontSize: "17px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
  },
  chatInput: {
    flex: 1,
    padding: "14px 16px",
    fontSize: "18px",
    borderRadius: "12px",
    border: "2px solid #d4d4d8",
    outline: "none",
  },
  sendBtn: {
    padding: "14px 22px",
    fontSize: "18px",
    fontWeight: 700,
    borderRadius: "12px",
    border: "none",
    backgroundColor: "#0f766e",
    color: "#ffffff",
    cursor: "pointer",
  },
};
