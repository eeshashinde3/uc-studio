import React, { useState, useMemo, useRef } from "react";

// ============================================================================
// 1. VOICE-OF-CUSTOMER CORPUS (HINGLISH + ENGLISH, CORE CATEGORIES ONLY)
// ============================================================================
const EVIDENCE_RECORDS = [
  {
    id: "UC-101",
    rating: 1,
    sentiment: "Negative",
    lang: "Hinglish",
    window: "Days 31–60",
    category: "AC & Appliance Repair",
    friction: "Price Creep & Hidden Add-Ons",
    quote:
      "App pe ₹599 dikhaya tha, par technician ghar aake bola gas top-up aur valve ke ₹1,800 extra lagenge. Agli baar local wale ko bulaunga.",
    source: "Play Store • Pune",
  },
  {
    id: "UC-102",
    rating: 5,
    sentiment: "Positive",
    lang: "Hinglish",
    window: "Days 61–90",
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
    window: "Days 1–30",
    category: "Salon & Grooming",
    friction: "Weekend Slot Scarcity",
    quote:
      "Tried repeating my monthly haircut on Saturday morning—zero slots available until Tuesday. Ended up walking into a nearby salon instead.",
    source: "App Store • Bengaluru",
  },
  {
    id: "UC-104",
    rating: 1,
    sentiment: "Negative",
    lang: "Hinglish",
    window: "Days 31–60",
    category: "Salon & Grooming",
    friction: "Silent Rescheduling & No-Show",
    quote:
      "Slot confirm hone ke 30 min pehle pro ne bina puche reschedule kar diya. Function ke time pe aisa hota hai toh bharosa toot jaata hai.",
    source: "Play Store • Delhi NCR",
  },
  {
    id: "UC-105",
    rating: 5,
    sentiment: "Positive",
    lang: "English",
    window: "Days 61–90",
    category: "Pest Control",
    friction: "75-Day Maintenance Nudge",
    quote:
      "Cockroach gel treatment works great for 3 months, but I always forget when to rebook until they come back. A timely 75-day reminder would help.",
    source: "Trustpilot India • Hyderabad",
  },
  {
    id: "UC-106",
    rating: 4,
    sentiment: "Positive",
    lang: "Hinglish",
    window: "Days 61–90",
    category: "AC & Appliance Repair",
    friction: "1-Tap Repeat Flow",
    quote:
      "Har 3 mahine mein AC filter clean karwana padta hai. Purani booking se 1-click repeat ka option front screen pe hona chahiye.",
    source: "Play Store • Mumbai",
  },
  {
    id: "UC-107",
    rating: 1,
    sentiment: "Negative",
    lang: "English",
    window: "Days 31–60",
    category: "Sofa & Carpet Cleaning",
    friction: "Scope & Quote Shock",
    quote:
      "Booked 5-seater sofa cleaning, technician said fabric type needs 'shampoo upgrade' costing 40% more. Feels like bait-and-switch.",
    source: "PissedConsumer • Bengaluru",
  },
  {
    id: "UC-108",
    rating: 2,
    sentiment: "Negative",
    lang: "Hinglish",
    window: "Days 1–30",
    category: "Plumbing & Electrical",
    friction: "Rate Card Transparency",
    quote:
      "Spare part ka price bill mein clear nahi tha. Chote kaam ke liye baar-baar inspection fee dena irritating lagta hai.",
    source: "X / Twitter • Mumbai",
  },
];

// ============================================================================
// 2. ZERO-DISCOUNT OPPORTUNITIES
// ============================================================================
const OPPORTUNITIES = [
  {
    title: "Upfront Rate-Card & Consumables Lock",
    hinglish: "Checkout pe hi spare parts aur gas top-up ka clear price band",
    share: "34%",
    biasNote: "1.35x Complaint Cap",
    lift: "+3.8%",
  },
  {
    title: "1-Tap Same-Pro Rebook + Day-75 Nudge",
    hinglish: "Home screen pe 'Book Same Technician' card + smart maintenance reminder",
    share: "29%",
    biasNote: "2.10x Silent Churn Weight",
    lift: "+3.1%",
  },
  {
    title: "Two-Way Consent Lock & Float-Crew Backup",
    hinglish: "Peak weekend slots pe auto-backup pro taaki silent reschedule na ho",
    share: "22%",
    biasNote: "1.45x Reliability Weight",
    lift: "+1.8%",
  },
  {
    title: "Digital Scope Sign-Off & Next-Due Tracker",
    hinglish: "Service checklist aur next due date ka simple history card",
    share: "15%",
    biasNote: "1.80x Recall Weight",
    lift: "+1.3%",
  },
];

// ============================================================================
// 3. GUARDRAILS & ACCURACY RULES
// ============================================================================
const GUARDRAILS = [
  { name: "Quote Variance", rule: "≤ 15%", detail: "Caps gap between app checkout estimate and final invoice" },
  { name: "CSAT Floor & Redo Rate", rule: "≥ 4.7★", detail: "Ensures faster 1-tap rebooking never compromises service quality" },
  { name: "90-Day Nudge Opt-Out", rule: "< 2.0%", detail: "Keeps Day-45 & Day-75 reminders helpful rather than spammy" },
  { name: "Customer Cancellations", rule: "Flat / ↓", detail: "Confirms quick slot prompts do not cause low-intent bookings" },
  { name: "Repeat AOV Floor", rule: "≥ ₹850", detail: "Validates organic repeat lift with zero discounts or price cuts" },
];

// ============================================================================
// 4. PRESET PROMPTS (HERO + DRAWER: GENERAL + Q1–Q8 + HINGLISH)
// ============================================================================
const HERO_PROMPTS = [
  "Why do people stop repeating within 90 days?",
  "Give a summary of negative reviews & top pain points",
  "Customers repeat kyun nahi kar rahe? Hinglish mein samjhao",
];

const ALL_EIGHT_QUESTIONS = [
  { short: "Q1: Core Drivers", full: "Q1: What are the top 3 drivers stopping 90-day repeat bookings in core categories?" },
  { short: "Q2: Hinglish Summary", full: "Q2: Customers 90 days mein repeat booking kyun nahi kar rahe? Hinglish mein samjhao." },
  { short: "Q3: Bias Adjustment", full: "Q3: How do we adjust for public review bias (complaint skew vs silent churn)?" },
  { short: "Q4: 42% → 50% Math", full: "Q4: Starting from our 42% baseline, how do we reach ~50% repeat without discounts?" },
  { short: "Q5: Product Fixes", full: "Q5: Give concrete product solutions under zero-discount and zero-partner-pay rules." },
  { short: "Q6: Guardrail Metrics", full: "Q6: Which guardrail metrics protect CSAT and quote trust?" },
  { short: "Q7: Cohort Split", full: "Q7: How do Salon/Cleaning cohorts differ from AC/Appliance repair cohorts?" },
  { short: "Q8: A/B Test Plan", full: "Q8: Design a 6-week A/B experiment to validate Same-Pro Rebook + Quote Lock." },
  { short: "Highest Reviews", full: "Which are the highest rated reviews and what do customers love?" },
  { short: "Negative & Pain Points", full: "Give a summary of negative reviews and top customer pain points." },
];

// ============================================================================
// 5. DATA-AWARE LOCAL ENGINE (HANDLES ANY REVIEW, PAIN-POINT, HINGLISH & Q1–Q8 QUERY)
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

  // 1. HIGHEST / BEST / POSITIVE REVIEWS
  if (
    q.includes("highest") ||
    q.includes("best review") ||
    q.includes("top review") ||
    q.includes("5 star") ||
    q.includes("positive") ||
    q.includes("love") ||
    q.includes("sabse accha")
  ) {
    const list = fiveStar
      .map((r) => `• **[${r.id} • ${r.rating}★ • ${r.category}]:** “${r.quote}” _(${r.source})_`)
      .join("\n");

    return isHinglish
      ? `**Sabse Highest Rated (5★) Reviews aur Customer Feedback:**\n\nTotal **${positives.length} positive reviews** mein yeh top **5★ reviews** hain:\n\n${list}\n\n**Insight (Hinglish):** Jab kaam accha hota hai toh customers repeat karna chahte hain—unhe bas **'Book Same Professional'** button aur **75-day reminder** chahiye.`
      : `**Highest-Rated Reviews (5★ Top Performers):**\n\nOut of **${positives.length} positive records** (avg **4.7★**), here are the highest-rated **5★ reviews**:\n\n${list}\n\n**Key Takeaway:** Customers praise service quality when executed well, and explicitly ask for a **1-Tap Same-Pro Rebook button** and **75-day maintenance reminders**.`;
  }

  // 2. NEGATIVE REVIEWS / PAIN POINTS / SUMMARY
  if (
    q.includes("negative") ||
    q.includes("pain") ||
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
      ? `**Negative Reviews Summary & Top Pain Points (${negatives.length}/${EVIDENCE_RECORDS.length} Records):**\n\n**Top 3 Customer Pain Points:**\n1. **Price Creep & Extra Charges (UC-101, UC-107, UC-108):** App pe ₹599 dikhta hai par ghar aake gas top-up, shampoo upgrade ya spare parts ke extra paise maange jaate hain.\n2. **Weekend Slot Scarcity (UC-103):** Saturday/Sunday ko salon slots nahi milte.\n3. **Silent Rescheduling & No-Shows (UC-104):** Slot se 30 min pehle pro cancel/reschedule kar deta hai.\n\n**Sabhi Negative Reviews (${oneStar.length} are 1★):**\n${negList}`
      : `**Negative Reviews Summary & Core Pain Points (${negatives.length} of ${EVIDENCE_RECORDS.length} Records):**\n\n**Top 3 Customer Pain Points:**\n1. **Price Creep & Post-Inspection Quote Shock (3 records — UC-101, UC-107, UC-108):** Technicians add 40%–300% extra charges on-site for gas top-ups, fabric upgrades, or spare parts.\n2. **Weekend Slot Scarcity (UC-103):** Zero Saturday morning availability pushes Salon users to local walk-ins.\n3. **Silent Rescheduling & Last-Minute Cancellations (UC-104):** Partner cancellations 30 minutes prior break trust.\n\n**All Negative Evidence (${oneStar.length} are 1★ Critical):**\n${negList}`;
  }

  // 3. HINGLISH-ONLY REVIEWS
  if (q.includes("hinglish review") || q.includes("hindi review") || q.includes("fetch hinglish")) {
    const hinglishRecs = EVIDENCE_RECORDS.filter((r) => r.lang === "Hinglish");
    const list = hinglishRecs
      .map((r) => `• **[${r.id} • ${r.rating}★ • ${r.category}]:** “${r.quote}”`)
      .join("\n");
    return `**Fetched ${hinglishRecs.length} Hinglish Customer Records:**\n\n${list}`;
  }

  // 4. Q3 BIAS ADJUSTMENT
  if (q.includes("q3") || q.includes("bias")) {
    return isHinglish
      ? `**Public Review Bias Kaise Fix Kiya (Q3 — Hinglish):**\n\n• **Complaint Skew (1.35x Cap):** Angry users Play Store pe zyada likhte hain (jaise extra gas charge). Hum isko 1.35x pe cap karte hain taaki data skew na ho.\n• **Silent Churn (2.10x Multiplier):** Jo customers khush hain par Days 31–60 mein quietly stop ho jaate hain, woh review nahi likhte. Unke liye 2.10x weight lagaya hai.`
      : `**Correcting Public Feedback Bias (Q3):**\n\n• **Complaint Skew (1.35x Cap):** Vocal complaints (price creep, no-shows) over-index in public reviews. Capping at 1.35x prevents over-weighting edge cases.\n• **Silent Churn (2.10x Multiplier):** Customers who quietly stop repeating in Days 31–60 rarely post reviews. We apply a 2.10x multiplier to passive recall friction validated against funnel drop-offs.`;
  }

  // 5. Q4 SIZING MATH
  if (q.includes("q4") || q.includes("42%") || q.includes("math") || q.includes("sizing")) {
    return isHinglish
      ? `**42% Se 50.4% Ka Sizing Math (Q4 — Hinglish):**\n\n• **Baseline:** 42.0% core users 90 din mein repeat karte hain (InstaHelp, redos, warranty aur refunds hatakar).\n• **Upfront Rate-Card Lock:** +3.8% lift\n• **1-Tap Same-Pro + Day-75 Reminder:** +3.1% lift\n• **Two-Way Consent & Float-Crew Backup:** +1.8% lift\n• **Projected Target:** **50.4% (+8.4% lift)** bina kisi discount ke.`
      : `**42% → 50.4% Opportunity Sizing Math (Q4):**\n\n• **Current Baseline:** 42.0% 90-day repeat rate (excluding InstaHelp, redos, warranty & refunds).\n• **Upfront Rate-Card Lock:** +3.8% lift\n• **1-Tap Same-Pro + Day-75 Nudge:** +3.1% lift\n• **Two-Way Consent & Float-Crew Backup:** +1.8% lift\n• **Projected Total:** **50.4% (+8.4% net lift)** with zero discounting.`;
  }

  // 6. Q6 GUARDRAILS
  if (q.includes("q6") || q.includes("guardrail")) {
    return isHinglish
      ? `**5 Zaroori Guardrails (Q6 — Hinglish):**\n\n1. **Quote Variance ≤ 15%:** App estimate aur final bill mein zyada farak nahi hona chahiye.\n2. **CSAT Floor ≥ 4.7★:** Repeat badhane ke chakkar mein service quality nahi girni chahiye.\n3. **Opt-Out Rate < 2.0%:** WhatsApp/Push reminders spammy nahi hone chahiye.\n4. **Customer Cancellations:** Flat ya kam rehne chahiye.\n5. **Repeat AOV ≥ ₹850:** Bina discount ke healthy order value maintain honi chahiye.`
      : `**5 Mandatory Guardrail Metrics (Q6):**\n\n1. **Quote Variance ≤ 15%:** Caps discrepancy between checkout estimate and final invoice.\n2. **CSAT Floor ≥ 4.7★:** Protects service quality as repeat velocity scales.\n3. **Notification Opt-Out < 2.0%:** Keeps Day-45 and Day-75 nudges high-signal.\n4. **Customer Cancellation Rate:** Ensures nudges don't drive speculative bookings.\n5. **Repeat AOV Floor ≥ ₹850:** Confirms organic repeat without price erosion.`;
  }

  // 7. Q7 COHORT SPLIT
  if (q.includes("q7") || q.includes("cohort")) {
    return isHinglish
      ? `**Cohort Comparison (Q7 — Hinglish):**\n\n• **Habit Categories (Salon, Cleaning):** Baseline ~48% hai. Yahan weekend slot milna aur **same beautician/cleaner** milna sabse bada factor hai.\n• **Repair Categories (AC, Plumbing):** Baseline ~35% hai. Yahan **price creep ka darr** aur 75-day maintenance bhool jaana main blockers hain.`
      : `**Cohort Breakdown: Habit vs. Break-Fix (Q7):**\n\n• **Habit Cohorts (Salon, Home Cleaning — ~48% baseline):** Driven by 30–60 day routines; primary friction is weekend slot availability and same-partner continuity.\n• **Maintenance/Repair Cohorts (AC, Plumbing — ~35% baseline):** Primary friction is post-inspection quote anxiety and forgetting 75-day preventive maintenance.`;
  }

  // 8. Q8 A/B EXPERIMENT
  if (q.includes("q8") || q.includes("test") || q.includes("experiment")) {
    return isHinglish
      ? `**6-Week A/B Test Plan (Q8 — Hinglish):**\n\n• **Users:** Jin customers ne core service complete ki hai aur 4★+ rating di hai.\n• **Groups:** 50% Control vs 50% Treatment (Same-Pro Card + Clear Rate Card + Day-75 Reminder).\n• **Success Metric:** 90-day non-refunded repeat booking rate.\n• **Guardrails:** CSAT ≥ 4.7★ aur Quote Variance ≤ 15%.`
      : `**6-Week A/B Experiment Design (Q8):**\n\n• **Eligible Cohort:** Core-category anchor completions with CSAT ≥ 4★ (excluding redos, warranty, refunds).\n• **Split:** 50% Control vs. 50% Treatment (Rate-Card Preview + 1-Tap Same-Pro Card + Day-75 Nudge).\n• **Primary Metric:** 90-day non-refunded repeat booking rate.\n• **Guardrails:** Quote variance ≤ 15%, CSAT ≥ 4.7★, Opt-out < 2%.`;
  }

  // 9. DEFAULT Q1 / Q2 / Q5 SYNTHESIS
  return isHinglish
    ? `**90-Day Repeat Bookings Kyun Rukti Hain Aur Kya Fix Karein (Q1, Q2 & Q5 — Hinglish):**\n\nDays 31–60 sabse bada drop-off window hai. Bina discount aur bina partner pay badle **42% se 50.4%** repeat laane ke 3 main steps:\n\n1. **Upfront Rate-Card & Consumables Lock (+3.8%):** Checkout pe hi spare parts aur gas top-up ka clear price dikhao taaki ghar pe surprise bill na aaye.\n2. **1-Tap 'Book Same Pro' (+3.1%):** Home screen pe pichle trusted technician ko 1-click mein wapas book karne ka card aur Day-75 reminder.\n3. **Two-Way Consent Lock & Float-Crew Backup (+1.8%):** Weekend slots pe auto-backup partner taaki silent rescheduling na ho.`
    : `**Why Repeat Bookings Happen or Quietly Stop (Q1 & Q5 Synthesis):**\n\nDays 31–60 represent our sharpest silent drop-off window. To lift 90-day repeat bookings from **42.0% to 50.4%** without discounts or partner-pay changes:\n\n1. **Upfront Rate-Card & Consumables Lock (+3.8%):** Eliminate post-inspection price creep by locking standardized part/add-on bands at checkout.\n2. **1-Tap Same-Pro Rebook (+3.1%):** Surface a persistent home card to rebook 4.8★+ partners in one tap, paired with Day-75 maintenance reminders.\n3. **Two-Way Consent Lock & Float-Crew Backup (+1.8%):** Auto-assign standby crews on peak weekend slots to prevent silent rescheduling.`;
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
                <strong key={i} style={{ color: "#111827", fontWeight: 700 }}>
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
// 6. MAIN EDITORIAL DISCOVERY ENGINE COMPONENT
// ============================================================================
export default function App() {
  const [langFilter, setLangFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [heroInput, setHeroInput] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [replyInHinglish, setReplyInHinglish] = useState(false);
  const [drawerInput, setDrawerInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showHelperBubble, setShowHelperBubble] = useState(true);
  const [chatHistory, setChatHistory] = useState([
    {
      role: "engine",
      text: "**Ask me anything** about the 90-day repeat corpus—try *highest rated reviews*, *negative summary*, *top pain points*, or click any of **Q1–Q8** in English or Hinglish.",
    },
  ]);

  const howRef = useRef(null);
  const journeyRef = useRef(null);
  const oppRef = useRef(null);
  const accRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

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
    const query = (customText || drawerInput || heroInput).trim();
    if (!query) return;

    setHeroInput("");
    setDrawerInput("");
    setDrawerOpen(true);
    setShowHelperBubble(false);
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
      const systemPrompt = `You are the Urban Company Repeat Discovery Engine.
You have full access to the customer review dataset below:
${corpusJson}

Case Context:
- Goal: Lift 90-day repeat bookings from 42.0% to ~50.4% after core-category anchor bookings (AC/Appliance, Salon, Cleaning, Plumbing, Pest Control).
- Exclusions: InstaHelp, redos, warranty claims, refunded bookings.
- Strict Constraints: NO discounts, NO pricing changes, NO provider pay/management changes.
- Levers: (1) Upfront Rate-Card & Consumables Lock (+3.8%, 1.35x complaint cap), (2) 1-Tap Same-Pro Rebook + Day-75 Nudge (+3.1%, 2.10x silent churn weight), (3) Two-Way Consent Lock & Float-Crew Backup (+1.8%).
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
    <div style={styles.page}>
      {/* ================================================================= */}
      {/* TOP EDITORIAL NAVIGATION BAR                                      */}
      {/* ================================================================= */}
      <header style={styles.navBar}>
        <div style={styles.navInner}>
          <div style={styles.brand}>
            <span style={styles.brandDots}>
              <span style={{ ...styles.dot, backgroundColor: "#2563eb" }} />
              <span style={{ ...styles.dot, backgroundColor: "#f97316" }} />
              <span style={{ ...styles.dot, backgroundColor: "#2563eb" }} />
              <span style={{ ...styles.dot, backgroundColor: "#f97316" }} />
            </span>
            <span style={styles.brandName}>Repeat Discovery Engine</span>
          </div>

          <nav style={styles.navLinks}>
            <button onClick={() => scrollTo(howRef)} style={styles.navLink}>
              How it works
            </button>
            <button onClick={() => scrollTo(journeyRef)} style={styles.navLink}>
              The journey
            </button>
            <button onClick={() => scrollTo(oppRef)} style={styles.navLink}>
              Opportunities
            </button>
            <button onClick={() => scrollTo(accRef)} style={styles.navLink}>
              Accuracy
            </button>
            <button
              onClick={() => {
                setDrawerOpen(true);
                setShowHelperBubble(false);
              }}
              style={styles.navCta}
            >
              💬 Ask the engine
            </button>
          </nav>
        </div>
      </header>

      {/* ================================================================= */}
      {/* HERO SECTION (INSPIRED BY EDITORIAL DISCOVERY LAYOUT)             */}
      {/* ================================================================= */}
      <section ref={journeyRef} style={styles.heroSection}>
        <div style={styles.heroGrid}>
          {/* LEFT COLUMN: EDITORIAL HEADLINE + EMBEDDED ASK CARD */}
          <div>
            <div style={styles.kicker}>
              A DISCOVERY ENGINE • URBAN COMPANY • 90-DAY CORE REPEAT
            </div>
            <h1 style={styles.heroHeadline}>
              Why do repeat bookings last, or quietly stop?
            </h1>
            <p style={styles.heroSubcopy}>
              We analyzed public reviews in English & Hinglish across Play Store,
              Trustpilot, Reddit & PissedConsumer, excluded redos & refunds, and
              tagged every story to the 90-day window where it went right or
              wrong. Ask it anything.
            </p>

            {/* EMBEDDED HERO ASK CARD */}
            <div style={styles.heroAskCard}>
              <div style={styles.heroInputRow}>
                <input
                  type="text"
                  value={heroInput}
                  onChange={(e) => setHeroInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAsk(heroInput)}
                  placeholder="Ask anything about 90-day repeats or Hinglish reviews..."
                  style={styles.heroInput}
                />
                <button
                  onClick={() => handleAsk(heroInput)}
                  style={styles.heroBlueBtn}
                  title="Ask the engine"
                >
                  →
                </button>
              </div>

              <div style={styles.heroPills}>
                {HERO_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAsk(prompt)}
                    style={styles.heroPillBtn}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: THE FIRST 90 DAYS, WINDOW BY WINDOW CARD */}
          <div style={styles.journeyCard}>
            <div style={styles.journeyHeader}>
              <strong style={styles.journeyTitle}>
                The first 90 days, window by window
              </strong>
              <span style={styles.journeyTag}>share dropping off</span>
            </div>

            {/* 9 VISUAL CIRCLES REPRESENTING 10-DAY BLOCKS */}
            <div style={styles.circleRow}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                const isWorst = n === 5;
                return (
                  <div
                    key={n}
                    style={isWorst ? styles.circleHollow : styles.circleFilled}
                    title={`Days ${(n - 1) * 10 + 1}–${n * 10}`}
                  />
                );
              })}
            </div>

            {/* THREE WINDOW METRIC COLUMNS */}
            <div style={styles.windowGrid}>
              <div style={styles.windowCol}>
                <div style={styles.windowBarNormal} />
                <div style={styles.windowPct}>14%</div>
                <div style={styles.windowLabel}>Days 1 to 30</div>
                <div style={styles.windowSub}>Slot & no-show shock</div>
              </div>

              <div style={styles.windowCol}>
                <div style={styles.windowBarAlert} />
                <div style={{ ...styles.windowPct, color: "#c2410c" }}>27%</div>
                <div style={styles.windowLabel}>Days 31 to 60</div>
                <div style={styles.windowSub}>Worst drop-off window</div>
              </div>

              <div style={styles.windowCol}>
                <div style={styles.windowBarNormal} />
                <div style={styles.windowPct}>17%</div>
                <div style={styles.windowLabel}>Days 61 to 90</div>
                <div style={styles.windowSub}>Missed recall & same-pro</div>
              </div>
            </div>

            <p style={styles.journeyFootnote}>
              Baseline repeat is <strong>42.0%</strong> across core categories
              (excluding InstaHelp, redos, warranty & refunds). The steepest
              drop-off hits in <strong>Days 31–60 at 27%</strong>. Customers who
              quietly stop rarely post, so real silent churn is weighted 2.1x.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 1: HOW IT WORKS (HINGLISH + ENGLISH EVIDENCE EXPLORER)    */}
      {/* ================================================================= */}
      <section ref={howRef} style={styles.contentSection}>
        <div style={styles.sectionCard}>
          <div style={styles.sectionTop}>
            <div>
              <div style={styles.sectionEyebrow}>01 • HOW IT WORKS</div>
              <h2 style={styles.h2}>Hinglish & English Voice-of-Customer Feed</h2>
              <p style={styles.sectionSub}>
                Filter real customer stories by language or search friction
                keywords (e.g., <em>gas</em>, <em>same</em>, <em>slot</em>,{" "}
                <em>reschedule</em>).
              </p>
            </div>

            <div style={styles.filterPills}>
              {["All", "Hinglish", "English"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLangFilter(lang)}
                  style={langFilter === lang ? styles.filterActive : styles.filterBtn}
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
            placeholder="Search Hinglish or English quotes (e.g., 'gas', 'same', 'slot', 'negative')..."
            style={styles.searchInput}
          />

          <div style={styles.evidenceGrid}>
            {filteredEvidence.map((rec) => (
              <div key={rec.id} style={styles.evidenceCard}>
                <div style={styles.evidenceMeta}>
                  <span
                    style={
                      rec.sentiment === "Positive" ? styles.pillPos : styles.pillNeg
                    }
                  >
                    {rec.rating}★ {rec.sentiment}
                  </span>
                  <span
                    style={
                      rec.lang === "Hinglish"
                        ? styles.pillHinglish
                        : styles.pillEnglish
                    }
                  >
                    {rec.lang}
                  </span>
                  <span style={styles.metaWindow}>{rec.window}</span>
                </div>

                <div style={styles.evidenceCategory}>
                  {rec.category} • <strong>{rec.friction}</strong>
                </div>
                <p style={styles.evidenceQuote}>“{rec.quote}”</p>
                <div style={styles.evidenceSource}>
                  {rec.id} • {rec.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: ZERO-DISCOUNT OPPORTUNITIES                            */}
      {/* ================================================================= */}
      <section ref={oppRef} style={styles.contentSection}>
        <div style={styles.sectionCard}>
          <div style={styles.sectionEyebrow}>02 • OPPORTUNITIES</div>
          <h2 style={styles.h2}>
            Lifting 90-Day Repeat from 42.0% to 50.4% (+8.4%)
          </h2>
          <p style={styles.sectionSub}>
            Strict customer-side UX levers: zero discounts, zero pricing
            changes, and zero provider pay modifications.
          </p>

          <div style={styles.oppGrid}>
            {OPPORTUNITIES.map((item, idx) => (
              <div key={idx} style={styles.oppCard}>
                <div style={styles.oppTop}>
                  <span style={styles.oppShare}>{item.share} Friction Share</span>
                  <span style={styles.oppLift}>{item.lift} Lift</span>
                </div>
                <h3 style={styles.oppTitle}>{item.title}</h3>
                <p style={styles.oppHinglish}>{item.hinglish}</p>
                <div style={styles.oppBias}>{item.biasNote}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: ACCURACY & GUARDRAILS                                  */}
      {/* ================================================================= */}
      <section ref={accRef} style={styles.contentSection}>
        <div style={styles.sectionCard}>
          <div style={styles.sectionEyebrow}>03 • ACCURACY & GUARDRAILS</div>
          <h2 style={styles.h2}>Bias Calibration & Experiment Guardrails</h2>
          <p style={styles.sectionSub}>
            Vocal complaints are capped at 1.35x while silent churn is
            weighted 2.10x, protected by 5 non-negotiable guardrails.
          </p>

          <div style={styles.guardrailGrid}>
            {GUARDRAILS.map((g, idx) => (
              <div key={idx} style={styles.guardrailCard}>
                <div style={styles.guardrailRule}>{g.rule}</div>
                <div style={styles.guardrailName}>{g.name}</div>
                <div style={styles.guardrailDetail}>{g.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FLOATING BOTTOM-RIGHT "ASK THE ENGINE" WIDGET + SLIDE-OVER DRAWER */}
      {/* ================================================================= */}
      {!drawerOpen && (
        <div style={styles.floatingAnchor}>
          {showHelperBubble && (
            <div style={styles.helperBubble}>
              <span>
                <strong>Hi, I’m here to assist you.</strong> Ask in English or
                Hinglish!
              </span>
              <button
                onClick={() => setShowHelperBubble(false)}
                style={styles.closeBubbleBtn}
              >
                ×
              </button>
            </div>
          )}
          <button
            onClick={() => {
              setDrawerOpen(true);
              setShowHelperBubble(false);
            }}
            style={styles.floatingBtn}
          >
            🤖 Ask the engine
          </button>
        </div>
      )}

      {/* SLIDE-OVER AI DRAWER */}
      {drawerOpen && (
        <div style={styles.drawerOverlay}>
          <div style={styles.drawerPanel}>
            <div style={styles.drawerHeader}>
              <div>
                <h2 style={styles.drawerTitle}>Ask the Discovery Engine</h2>
                <span style={styles.drawerSub}>
                  Answers reviews, pain points & Q1–Q8 in English or Hinglish
                </span>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <button
                  onClick={() => setReplyInHinglish(!replyInHinglish)}
                  style={
                    replyInHinglish ? styles.hinglishOn : styles.hinglishOff
                  }
                >
                  {replyInHinglish ? "🇮🇳 Hinglish: ON" : "🌐 Auto Lang"}
                </button>
                <button
                  onClick={() => setDrawerOpen(false)}
                  style={styles.drawerClose}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* ALL 8 QUESTIONS + REVIEW SHORTCUTS */}
            <div style={styles.drawerPills}>
              {ALL_EIGHT_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAsk(q.full)}
                  style={styles.drawerPillBtn}
                >
                  {q.short}
                </button>
              ))}
            </div>

            {/* CONVERSATION FEED */}
            <div style={styles.drawerChat}>
              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  style={
                    msg.role === "user" ? styles.userMsg : styles.engineMsg
                  }
                >
                  <FormattedText text={msg.text} />
                </div>
              ))}
              {loading && (
                <div style={styles.engineMsg}>Analyzing discovery corpus...</div>
              )}
            </div>

            {/* INPUT BAR */}
            <div style={styles.drawerInputRow}>
              <input
                type="text"
                value={drawerInput}
                onChange={(e) => setDrawerInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAsk(drawerInput)}
                placeholder="Ask anything (e.g., negative summary, highest review, Q1)..."
                style={styles.drawerInput}
              />
              <button
                onClick={() => handleAsk(drawerInput)}
                disabled={loading}
                style={styles.drawerSendBtn}
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. EDITORIAL WARM-IVORY & HIGH-CONTRAST LARGE-FONT STYLES (18PX BASE)
// ============================================================================
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#faf9f5",
    color: "#111827",
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontSize: "18px",
    paddingBottom: "96px",
  },
  navBar: {
    backgroundColor: "#faf9f5",
    borderBottom: "1px solid #eceae2",
    padding: "18px 28px",
    position: "sticky",
    top: 0,
    zIndex: 20,
  },
  navInner: {
    maxWidth: "1260px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  brandDots: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 7px)",
    gap: "3px",
  },
  dot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
  },
  brandName: {
    fontSize: "20px",
    fontWeight: 800,
    letterSpacing: "-0.01em",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "22px",
    flexWrap: "wrap",
  },
  navLink: {
    background: "none",
    border: "none",
    fontSize: "17px",
    fontWeight: 500,
    color: "#4b5563",
    cursor: "pointer",
  },
  navCta: {
    backgroundColor: "#111827",
    color: "#ffffff",
    border: "none",
    borderRadius: "999px",
    padding: "10px 20px",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
  },
  heroSection: {
    maxWidth: "1260px",
    margin: "0 auto",
    padding: "48px 28px 36px 28px",
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(440px, 1fr))",
    gap: "44px",
    alignItems: "center",
  },
  kicker: {
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.09em",
    color: "#6b7280",
    marginBottom: "14px",
  },
  heroHeadline: {
    fontSize: "52px",
    fontWeight: 900,
    lineHeight: "1.08",
    letterSpacing: "-0.025em",
    margin: "0 0 18px 0",
    color: "#111827",
  },
  heroSubcopy: {
    fontSize: "19px",
    lineHeight: "1.6",
    color: "#4b5563",
    margin: "0 0 28px 0",
  },
  heroAskCard: {
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
  },
  heroInputRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #d1d5db",
    borderRadius: "14px",
    padding: "6px 6px 6px 16px",
    marginBottom: "14px",
  },
  heroInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "18px",
    color: "#111827",
    backgroundColor: "transparent",
  },
  heroBlueBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    width: "46px",
    height: "46px",
    fontSize: "22px",
    fontWeight: 700,
    cursor: "pointer",
  },
  heroPills: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    alignItems: "flex-start",
  },
  heroPillBtn: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "999px",
    padding: "9px 16px",
    fontSize: "16px",
    color: "#374151",
    cursor: "pointer",
    textAlign: "left",
  },
  journeyCard: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "32px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
  },
  journeyHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "22px",
  },
  journeyTitle: {
    fontSize: "20px",
    fontWeight: 800,
  },
  journeyTag: {
    fontSize: "14px",
    color: "#6b7280",
    fontFamily: "monospace",
  },
  circleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "8px",
    marginBottom: "24px",
  },
  circleFilled: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#2563eb",
  },
  circleHollow: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    border: "3px solid #ea580c",
    backgroundColor: "#fff7ed",
  },
  windowGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "20px",
  },
  windowCol: {
    display: "flex",
    flexDirection: "column",
  },
  windowBarNormal: {
    height: "3px",
    backgroundColor: "#111827",
    marginBottom: "12px",
  },
  windowBarAlert: {
    height: "3px",
    backgroundColor: "#ea580c",
    marginBottom: "12px",
  },
  windowPct: {
    fontSize: "34px",
    fontWeight: 800,
    lineHeight: "1.1",
    marginBottom: "4px",
  },
  windowLabel: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#374151",
  },
  windowSub: {
    fontSize: "14px",
    color: "#6b7280",
  },
  journeyFootnote: {
    fontSize: "16px",
    lineHeight: "1.55",
    color: "#4b5563",
    margin: 0,
  },
  contentSection: {
    maxWidth: "1260px",
    margin: "0 auto",
    padding: "20px 28px",
  },
  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: "22px",
    padding: "32px",
    border: "1px solid #e5e7eb",
  },
  sectionTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: "16px",
  },
  sectionEyebrow: {
    fontSize: "13px",
    fontWeight: 800,
    letterSpacing: "0.08em",
    color: "#2563eb",
    marginBottom: "6px",
  },
  h2: {
    fontSize: "28px",
    fontWeight: 800,
    margin: "0 0 6px 0",
  },
  sectionSub: {
    fontSize: "18px",
    color: "#4b5563",
    margin: "0 0 22px 0",
  },
  filterPills: {
    display: "flex",
    gap: "8px",
  },
  filterBtn: {
    padding: "9px 18px",
    fontSize: "16px",
    fontWeight: 600,
    borderRadius: "999px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  },
  filterActive: {
    padding: "9px 18px",
    fontSize: "16px",
    fontWeight: 700,
    borderRadius: "999px",
    border: "1px solid #111827",
    backgroundColor: "#111827",
    color: "#ffffff",
    cursor: "pointer",
  },
  searchInput: {
    width: "100%",
    padding: "14px 18px",
    fontSize: "18px",
    borderRadius: "14px",
    border: "1px solid #d1d5db",
    marginBottom: "22px",
    boxSizing: "border-box",
  },
  evidenceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
    gap: "18px",
  },
  evidenceCard: {
    backgroundColor: "#faf9f5",
    borderRadius: "16px",
    padding: "20px",
    border: "1px solid #eceae2",
  },
  evidenceMeta: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "10px",
    flexWrap: "wrap",
  },
  pillPos: {
    backgroundColor: "#dcfce7",
    color: "#166534",
    fontSize: "14px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "6px",
  },
  pillNeg: {
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    fontSize: "14px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "6px",
  },
  pillHinglish: {
    backgroundColor: "#fef3c7",
    color: "#92400e",
    fontSize: "14px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "6px",
  },
  pillEnglish: {
    backgroundColor: "#e0e7ff",
    color: "#3730a3",
    fontSize: "14px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "6px",
  },
  metaWindow: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#6b7280",
    marginLeft: "auto",
  },
  evidenceCategory: {
    fontSize: "16px",
    color: "#374151",
    marginBottom: "8px",
  },
  evidenceQuote: {
    fontSize: "18px",
    lineHeight: "1.55",
    margin: "0 0 10px 0",
    color: "#111827",
  },
  evidenceSource: {
    fontSize: "14px",
    color: "#6b7280",
  },
  oppGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "18px",
  },
  oppCard: {
    backgroundColor: "#faf9f5",
    borderRadius: "16px",
    padding: "22px",
    border: "1px solid #eceae2",
  },
  oppTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  oppShare: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#6b7280",
  },
  oppLift: {
    fontSize: "18px",
    fontWeight: 800,
    color: "#047857",
    backgroundColor: "#ecfdf5",
    padding: "4px 10px",
    borderRadius: "8px",
  },
  oppTitle: {
    fontSize: "19px",
    fontWeight: 800,
    margin: "0 0 8px 0",
  },
  oppHinglish: {
    fontSize: "16px",
    color: "#4b5563",
    margin: "0 0 12px 0",
  },
  oppBias: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#2563eb",
  },
  guardrailGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "16px",
  },
  guardrailCard: {
    backgroundColor: "#faf9f5",
    borderRadius: "16px",
    padding: "20px",
    border: "1px solid #eceae2",
  },
  guardrailRule: {
    fontSize: "24px",
    fontWeight: 900,
    color: "#111827",
    marginBottom: "6px",
  },
  guardrailName: {
    fontSize: "17px",
    fontWeight: 700,
    marginBottom: "6px",
  },
  guardrailDetail: {
    fontSize: "15px",
    color: "#4b5563",
    lineHeight: "1.45",
  },
  floatingAnchor: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "10px",
    zIndex: 40,
  },
  helperBubble: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "12px 16px",
    fontSize: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    maxWidth: "280px",
  },
  closeBubbleBtn: {
    background: "none",
    border: "none",
    fontSize: "18px",
    color: "#6b7280",
    cursor: "pointer",
  },
  floatingBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "999px",
    padding: "14px 24px",
    fontSize: "18px",
    fontWeight: 700,
    boxShadow: "0 10px 25px rgba(37,99,235,0.35)",
    cursor: "pointer",
  },
  drawerOverlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(17,24,39,0.35)",
    display: "flex",
    justifyContent: "flex-end",
    zIndex: 50,
  },
  drawerPanel: {
    width: "100%",
    maxWidth: "540px",
    backgroundColor: "#ffffff",
    height: "100%",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    boxShadow: "-10px 0 30px rgba(0,0,0,0.12)",
  },
  drawerHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "14px",
  },
  drawerTitle: {
    fontSize: "22px",
    fontWeight: 800,
    margin: 0,
  },
  drawerSub: {
    fontSize: "15px",
    color: "#6b7280",
  },
  hinglishOff: {
    padding: "7px 12px",
    fontSize: "14px",
    fontWeight: 700,
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "#f9fafb",
    cursor: "pointer",
  },
  hinglishOn: {
    padding: "7px 12px",
    fontSize: "14px",
    fontWeight: 700,
    borderRadius: "8px",
    border: "1px solid #d97706",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    cursor: "pointer",
  },
  drawerClose: {
    background: "#f3f4f6",
    border: "none",
    borderRadius: "8px",
    width: "36px",
    height: "36px",
    fontSize: "18px",
    cursor: "pointer",
  },
  drawerPills: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginBottom: "14px",
  },
  drawerPillBtn: {
    padding: "7px 11px",
    fontSize: "14px",
    fontWeight: 600,
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#faf9f5",
    color: "#111827",
    cursor: "pointer",
  },
  drawerChat: {
    flex: 1,
    overflowY: "auto",
    backgroundColor: "#faf9f5",
    borderRadius: "14px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "14px",
    border: "1px solid #eceae2",
  },
  userMsg: {
    alignSelf: "flex-end",
    backgroundColor: "#111827",
    color: "#ffffff",
    padding: "12px 16px",
    borderRadius: "14px 14px 4px 14px",
    maxWidth: "86%",
    fontSize: "17px",
  },
  engineMsg: {
    alignSelf: "flex-start",
    backgroundColor: "#ffffff",
    color: "#111827",
    padding: "14px 16px",
    borderRadius: "14px 14px 14px 4px",
    border: "1px solid #e5e7eb",
    maxWidth: "96%",
    fontSize: "17px",
  },
  drawerInputRow: {
    display: "flex",
    gap: "10px",
  },
  drawerInput: {
    flex: 1,
    padding: "14px 16px",
    fontSize: "18px",
    borderRadius: "12px",
    border: "2px solid #d1d5db",
    outline: "none",
  },
  drawerSendBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    padding: "0 22px",
    fontSize: "22px",
    fontWeight: 700,
    cursor: "pointer",
  },
};
