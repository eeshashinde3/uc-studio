import React, { useState, useMemo, useRef } from 'react';
import {
  ArrowRight, Upload, Sparkles, X, Search, MessageSquare,
  FileJson, BarChart3, Layers, ShieldCheck, BookOpen
} from 'lucide-react';

const CORPUS_110 = [
  {
    "id": "GP-f9e8cf9e-5",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-31",
    "author_id": "IN-GP-001",
    "raw_text": "Very poor experience. They don't show the professional profile before booking and payment. I didn't like the professional which was assigned so I requested to change the professional but nobody was available so they didn't change the professional and kept the same person. Lastly, they charged cancellation fees.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "None",
    "verbatim_quote": "They don't show the professional profile before booking and payment."
  },
  {
    "id": "RD-1mtehmd",
    "source": "Reddit r/mumbai",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2025-08-18",
    "author_id": "IN-RD-002",
    "raw_text": "Home Salon services. Are there any affordable home salon services available in Mumbai except yesmadam and urban company?",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Competitor App (YesMadam/NoBroker)",
    "verbatim_quote": "Are there any affordable home salon services available in Mumbai except yesmadam and urban company?"
  },
  {
    "id": "GP-5f1337ee-e",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-09",
    "author_id": "IN-GP-003",
    "raw_text": "the best apps for ever and good service",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "the best apps for ever and good service"
  },
  {
    "id": "RD-1u3t3xk",
    "source": "Reddit r/mumbai",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-06-12",
    "author_id": "IN-RD-004",
    "raw_text": "Has anyone used Urban Company Revamp?. I'm planning to get a TV wall unit done for a 12 ft × 9 ft wall and have been exploring different options. Would you consider it worth the cost, or would you recommend going with a local carpenter/interior designer instead?",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Painting & Home Improvement",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Unknown",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "Would you consider it worth the cost, or would you recommend going with a local carpenter/interior designer instead?"
  },
  {
    "id": "IOS-81543523",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-18",
    "author_id": "IN-AS-005",
    "raw_text": "Urban company trust only in their employees and not the customers even if there are proves that the customers are right... Customer care did not believe us for which we are very much unhappy with Urban Company.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "Urban company trust only in their employees and not the customers even if there are proves that the customers are right"
  },
  {
    "id": "RD-1xl1hqe",
    "source": "Reddit r/india",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-01",
    "author_id": "IN-RD-006",
    "raw_text": "I have two accounts with Urban Company. One has a 6 months membership and other one does not. I was trying to book a sofa cleaning service with Member account and saw that there were no slot. Non member account is showing cheaper service rate.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Membership Parity & Trust Escalation",
    "alternative_mentioned": "None",
    "verbatim_quote": "I was trying to book a sofa cleaning service with Member account and saw that there were no slot."
  },
  {
    "id": "GP-79ef2da5-d",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-05",
    "author_id": "IN-GP-007",
    "raw_text": "do not hire their electricians at all. they overcharged by miles. had two very bad experiences. when contacted the uc customer care, they just give round about replies. so for electricians, please go to your local elec.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "do not hire their electricians at all. they overcharged by miles."
  },
  {
    "id": "RD-1vn34ek",
    "source": "Reddit r/hyderabad",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-08-13",
    "author_id": "IN-RD-008",
    "raw_text": "Around a year ago, I booked a chimney deep-cleaning service through Urban Company... the technician told me that the blower was faulty because there was some play/noise coming from it. I agreed to replace it... Turns out, the old blower is working perfectly fine.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "the technician told me that the blower was faulty"
  },
  {
    "id": "GP-d3d29b06-0",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-11-02",
    "author_id": "IN-GP-009",
    "raw_text": "app is breaking a lotttt!!!!",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "App Stability & Checkout UX",
    "alternative_mentioned": "None",
    "verbatim_quote": "app is breaking a lotttt!!!!"
  },
  {
    "id": "IOS-18976405",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-21",
    "author_id": "IN-AS-010",
    "raw_text": "They will cancel anytime and if you cancel they charge. The bots will keep giving standard customer service response on loop to frustrate you. Last 2 days beauty services cancelled twice at the last minute by them.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "Last 2 days beauty services cancelled twice at the last minute by them."
  },
  {
    "id": "IOS-91724045",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-20",
    "author_id": "IN-AS-011",
    "raw_text": "This is urban loot. No accountability. Any one with no experience of service can get attached to them and give lousy service... Tried 2nd time and got cheated",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "None",
    "verbatim_quote": "Tried 2nd time and got cheated"
  },
  {
    "id": "GP-609b3d27-d",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-20",
    "author_id": "IN-GP-012",
    "raw_text": "very unprofessional, our booking for party makeup was cancelled last minute leaving us with no other options, never rely on them keeping the commitment",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "our booking for party makeup was cancelled last minute leaving us with no other options"
  },
  {
    "id": "GP-7281c6bc-0",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-19",
    "author_id": "IN-GP-013",
    "raw_text": "ur spa and massage charges are too high give offer in that also in saloon also",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Other Friction",
    "alternative_mentioned": "None",
    "verbatim_quote": "ur spa and massage charges are too high give offer in that also in saloon also"
  },
  {
    "id": "GP-050bba6a-b",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-07",
    "author_id": "IN-GP-014",
    "raw_text": "Convenience on tap, honest professionals and transparent pricing.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Convenience on tap, honest professionals and transparent pricing."
  },
  {
    "id": "GP-a8861393-5",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-16",
    "author_id": "IN-GP-015",
    "raw_text": "Go for UC . Wonderful fulfilling service.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Go for UC . Wonderful fulfilling service."
  },
  {
    "id": "IOS-43150201",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-02",
    "author_id": "IN-AS-016",
    "raw_text": "I booked a technician to inspect a persistent beeping sound on my purifier... while forcing the machine open, he damaged the internal components. As a direct result of his service visit, my unit is now constantly leaking water.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Brand Authorized Service",
    "verbatim_quote": "As a direct result of his service visit, my unit is now constantly leaking water"
  },
  {
    "id": "IOS-53217002",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-05",
    "author_id": "IN-AS-017",
    "raw_text": "They are not taking care, i booked but after 24 hrs neither they come nor they responding, hope UC is over confident and not able to do service worst service experience never recommend anybody to go with this platform",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "i booked but after 24 hrs neither they come nor they responding"
  },
  {
    "id": "IOS-05112025",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-24",
    "author_id": "IN-AS-018",
    "raw_text": "Extremely Pathetic Service by Urban Company – M1X Purifier Still Not Installed Since 9th October 2026, installed on 23rd after several request and so many cancellations.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "M1X Purifier Still Not Installed Since 9th October 2026, installed on 23rd after several request and so many cancellations."
  },
  {
    "id": "IOS-61105005",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-07",
    "author_id": "IN-AS-019",
    "raw_text": "Unfortunately the quality of professionals and customer service gone so low …..you repent even booking",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "Unfortunately the quality of professionals and customer service gone so low"
  },
  {
    "id": "RD-1tacjv5",
    "source": "Reddit r/delhi",
    "channel_group": "Peer Reddit",
    "language_register": "Hinglish",
    "rating": null,
    "date": "2026-05-11",
    "author_id": "IN-RD-020",
    "raw_text": "Kya itna gunda hoon main maa? The Urban Company tales! Discussion on inconsistent partner behavior across NCR sectors.",
    "english_gloss": "Am I such a villain, mom? Thread discussing inconsistent partner behavior across NCR sectors.",
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Unknown",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Other Friction",
    "alternative_mentioned": "None",
    "verbatim_quote": "Kya itna gunda hoon main maa? The Urban Company tales!"
  },
  {
    "id": "GP-813841ab-d",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-05",
    "author_id": "IN-GP-021",
    "raw_text": "The service person is outstandingly professional with a Human Face. I wish her every success in Life.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "The service person is outstandingly professional with a Human Face."
  },
  {
    "id": "IOS-93895832",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-15",
    "author_id": "IN-AS-022",
    "raw_text": "Realiable, punctual, good work are the some among. The company services",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Realiable, punctual, good work are the some among. The company services"
  },
  {
    "id": "RD-1pjxxqa",
    "source": "Reddit r/india",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2025-12-11",
    "author_id": "IN-RD-023",
    "raw_text": "Are We Paying for Moving Services or Just Paying for the App? Urban Company, JustDial, MagicBricks and Nobroker Under the Lens... accountability often disappears once the movers arrive at your doorstep.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "Competitor App (YesMadam/NoBroker)",
    "verbatim_quote": "The apps look premium, but the accountability often disappears once the movers arrive at your doorstep."
  },
  {
    "id": "IOS-61447489",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-07",
    "author_id": "IN-AS-024",
    "raw_text": "My problem is not with the house-help professionals, but with the app and time-slots. Every-time when i try to book at 5 pm or 5:30 pm the app shows exact 6 pm slot and till now no professional showed up at 6 pm and they will reschedule at other day.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "no professional showed up at 6 pm and they will reschedule at other day."
  },
  {
    "id": "IOS-61746134",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-10-13",
    "author_id": "IN-AS-025",
    "raw_text": "Overpriced product is sold. Inlet valve which is showing at rs. 250 on Amazon was sold by you at Rs 800. The work was of 10 mins but the labour cost charged by you was max 399/-.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Regular Domestic Maid / DIY",
    "verbatim_quote": "Inlet valve which is showing at rs. 250 on Amazon was sold by you at Rs 800."
  },
  {
    "id": "GP-5ee89de2-6",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-05",
    "author_id": "IN-GP-026",
    "raw_text": "Great Platform for Make home easy",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Great Platform for Make home easy"
  },
  {
    "id": "GP-29b8b58f-3",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-13",
    "author_id": "IN-GP-027",
    "raw_text": "Worst experience in stove repair... booked a revisit and which did not happen. We did not have our lunch due to the delay and the company promised for a refund and it did not happen yet.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "the company promised for a refund and it did not happen yet."
  },
  {
    "id": "GP-cdc8b01d-e",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-07",
    "author_id": "IN-GP-028",
    "raw_text": "service staff is good but call center excutive is too much smart and they never co-operate with customer it's shame on urban company",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "service staff is good but call center excutive is too much smart and they never co-operate with customer"
  },
  {
    "id": "IOS-92840705",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-21",
    "author_id": "IN-AS-029",
    "raw_text": "Literally the worst app for services, after spending 700+rupees for my laptop repair and check up, after three weeks, immediately after their warranty, may laptop showed signs of it's problems all over again.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "after spending 700+rupees for my laptop repair and check up, after three weeks, immediately after their warranty"
  },
  {
    "id": "RD-1wmwll5",
    "source": "Reddit r/hyderabad",
    "channel_group": "Peer Reddit",
    "language_register": "Hinglish",
    "rating": null,
    "date": "2026-09-22",
    "author_id": "IN-RD-030",
    "raw_text": "Urban company. Soo i recently booked urban company for room cleaning. End lo they asked not to pay via app. They asked to pay individually. And asked for otp.",
    "english_gloss": "At the end, the cleaner asked me not to pay via the app, pay directly instead, and asked for the job OTP.",
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Unknown",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Continuity & Off-App Disintermediation",
    "alternative_mentioned": "Off-App Direct UC Pro",
    "verbatim_quote": "End lo they asked not to pay via app. They asked to pay individually."
  },
  {
    "id": "GP-211da961-2",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-15",
    "author_id": "IN-GP-031",
    "raw_text": "I have not found trustworthy rates on app shows different , charged different and invoice different .",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "None",
    "verbatim_quote": "shows different , charged different and invoice different ."
  },
  {
    "id": "RD-1t1pmtw",
    "source": "Reddit r/hyderabad",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-05-02",
    "author_id": "IN-RD-032",
    "raw_text": "Any good affordable vaccum cleaning services in Hyd ?. Looking for good options to get sofa, carpets, office chairs etc. I see options in Urban Company, but they seem to charge too much.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "I see options in Urban Company, but they seem to charge too much."
  },
  {
    "id": "GP-1b24ee3b-7",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-17",
    "author_id": "IN-GP-033",
    "raw_text": "now service is good then prior",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "now service is good then prior"
  },
  {
    "id": "IOS-73035116",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-10",
    "author_id": "IN-AS-034",
    "raw_text": "Nice and useful app",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Nice and useful app"
  },
  {
    "id": "GP-861f6995-0",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-06",
    "author_id": "IN-GP-035",
    "raw_text": "The services are generally good and the staff is helpful. However, I'm reducing one star because the appointments are frequently cancelled or rescheduled by their employees.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "the appointments are frequently cancelled or rescheduled by their employees."
  },
  {
    "id": "GP-0ee87beb-5",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-07",
    "author_id": "IN-GP-036",
    "raw_text": "Excellent and speedy work! Thank you.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Excellent and speedy work! Thank you."
  },
  {
    "id": "GP-de9b91fa-d",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-04",
    "author_id": "IN-GP-037",
    "raw_text": "slots are not available at any time",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "slots are not available at any time"
  },
  {
    "id": "GP-e99e89e6-b",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-21",
    "author_id": "IN-GP-038",
    "raw_text": "extremely helpful app for people of all ages, for young office goers, it is EXTREMELY helpful to get jobs done around the house quickly during downtime... 10/10, highly recommend",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "for young office goers, it is EXTREMELY helpful to get jobs done around the house quickly during downtime"
  },
  {
    "id": "GP-e3370266-0",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-09",
    "author_id": "IN-GP-039",
    "raw_text": "He was excellent and palm massage was something exceptional. I would rate him 5 on 5. Must recommend",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "He was excellent and palm massage was something exceptional. I would rate him 5 on 5."
  },
  {
    "id": "RD-1xd4ri6",
    "source": "Reddit r/hyderabad",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-23",
    "author_id": "IN-RD-040",
    "raw_text": "booked urban company cleaning lady... escalated this issue on urban company so much and their response was 'please file a police complaint, we will co-operate'",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Membership Parity & Trust Escalation",
    "alternative_mentioned": "None",
    "verbatim_quote": "escalated this issue on urban company so much and their response was 'please file a police complaint, we will co-operate'"
  },
  {
    "id": "IOS-56197430",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-05",
    "author_id": "IN-AS-041",
    "raw_text": "Please provide the good stain removal solution for bathroom cleaning",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "None",
    "verbatim_quote": "Please provide the good stain removal solution for bathroom cleaning"
  },
  {
    "id": "IOS-56308905",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-11-05",
    "author_id": "IN-AS-042",
    "raw_text": "App is not working well specially during festivals. This happened twice in a month time when partner did not arrive on time & App was stuck for more than hour. I needed to book urgent service from competitor App since UC did not responded",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "Competitor App (YesMadam/NoBroker)",
    "verbatim_quote": "This happened twice in a month time when partner did not arrive on time"
  },
  {
    "id": "GP-7d67e901-7",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-09",
    "author_id": "IN-GP-043",
    "raw_text": "Highly satisfied with your services. Keep it up.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Highly satisfied with your services. Keep it up."
  },
  {
    "id": "TP-IN-044",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-14",
    "author_id": "IN-TP-044",
    "raw_text": "Booked split AC foam-jet service in Bengaluru. Technician inspected for 3 mins and insisted gas pressure was zero and demanded Rs 2,800 extra before cleaning. Local AC mechanic checked gauge—gas was 100% full.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "insisted gas pressure was zero and demanded Rs 2,800 extra before cleaning."
  },
  {
    "id": "TP-IN-045",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-09-29",
    "author_id": "IN-TP-045",
    "raw_text": "Used UC 4 times in Pune for salon and cleaning. Salon ladies are great, so I tried bathroom deep cleaning. They refused to clean exhaust fan and balcony sliding tracks saying 'not in checklist'. Paid Rs 1,600 and still had to scrub myself.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "Regular Domestic Maid / DIY",
    "verbatim_quote": "refused to clean exhaust fan and balcony sliding tracks saying 'not in checklist'."
  },
  {
    "id": "TP-IN-046",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-08",
    "author_id": "IN-TP-046",
    "raw_text": "No option to choose the same beautician who came last month. Every booking assigns a random person and twice the assigned pro cancelled 30 mins before slot in Gurgaon.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "None",
    "verbatim_quote": "No option to choose the same beautician who came last month. Every booking assigns a random person"
  },
  {
    "id": "TP-IN-047",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-01",
    "author_id": "IN-TP-047",
    "raw_text": "Booked carpentry and geyser check in Chennai before parents visited. Punctual arrival, clean uniform, digital invoice generated cleanly. Would be 5 stars if I could save the carpenter to my favorites.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Chennai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Neighbours / Family WoM",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Would be 5 stars if I could save the carpenter to my favorites."
  },
  {
    "id": "TP-IN-048",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-19",
    "author_id": "IN-TP-048",
    "raw_text": "Washing machine drain pump replaced for Rs 2,150 with '30-day warranty'. Stopped draining on day 33. App closed the ticket automatically with zero human escalation.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "Stopped draining on day 33. App closed the ticket automatically with zero human escalation."
  },
  {
    "id": "TP-IN-049",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-08",
    "author_id": "IN-TP-049",
    "raw_text": "Living alone in Whitefield Bengaluru, UC is my default every 6 weeks for haircut, massage, and RO filter check. Zero awkward bargaining.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "UC is my default every 6 weeks for haircut, massage, and RO filter check. Zero awkward bargaining."
  },
  {
    "id": "TP-IN-050",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-27",
    "author_id": "IN-TP-050",
    "raw_text": "Pest control gel treatment in Mumbai did nothing for kitchen cockroaches. Re-booking free revisit took 9 days of bot chats.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "Re-booking free revisit took 9 days of bot chats."
  },
  {
    "id": "TP-IN-051",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-11-03",
    "author_id": "IN-TP-051",
    "raw_text": "Plumber came for tap cartridge replacement in Jaipur, gave his personal WhatsApp card and offered 30% off next time if I call him directly instead of booking on UC.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Jaipur (Tier-2)",
    "city_tier": "Tier-2+",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Continuity & Off-App Disintermediation",
    "alternative_mentioned": "Off-App Direct UC Pro",
    "verbatim_quote": "gave his personal WhatsApp card and offered 30% off next time if I call him directly instead of booking on UC."
  },
  {
    "id": "CF-IN-052",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-05",
    "author_id": "IN-CF-052",
    "raw_text": "Booked 2BHK full home deep cleaning in Hinjewadi Pune before Diwali. Team arrived 2.5 hours late, skipped kitchen loft and window grills claiming 'heavy grease surcharge Rs 1,200 extra'.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "Society WhatsApp Group",
    "verbatim_quote": "skipped kitchen loft and window grills claiming 'heavy grease surcharge Rs 1,200 extra'."
  },
  {
    "id": "CF-IN-053",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-09-18",
    "author_id": "IN-CF-053",
    "raw_text": "Refrigerator PCB board replaced in Noida for Rs 3,400. Technician took old PCB without handing over box or GST part serial bill. Cooling failed again in 3 weeks.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Brand Authorized Service",
    "verbatim_quote": "Technician took old PCB without handing over box or GST part serial bill."
  },
  {
    "id": "CF-IN-054",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-10-29",
    "author_id": "IN-CF-054",
    "raw_text": "Pre-paid Rs 1,899 for bridal/party facial package in Kolkata. Partner cancelled 45 mins prior; refund went to UC wallet instead of bank by default.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Kolkata",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Neighbours / Family WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "Neighbours / Family Referral",
    "verbatim_quote": "Partner cancelled 45 mins prior; refund went to UC wallet instead of bank by default."
  },
  {
    "id": "CF-IN-055",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-10-12",
    "author_id": "IN-CF-055",
    "raw_text": "Interior wall painting quote on app was Rs 14,500 for 2 rooms in Ahmedabad. Supervisor visited and revised estimate to Rs 26,000 citing putty coats not included.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Painting & Home Improvement",
    "city_segment": "Ahmedabad (Tier-2)",
    "city_tier": "Tier-2+",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "Neighbours / Family Referral",
    "verbatim_quote": "revised estimate to Rs 26,000 citing putty coats not included."
  },
  {
    "id": "CF-IN-056",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-04",
    "author_id": "IN-CF-056",
    "raw_text": "Cannot see partner's experience years or specialization before paying Rs 199 visitation fee. Sent a junior helper for concealed cistern plumbing in Bengaluru.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "Society WhatsApp Group",
    "verbatim_quote": "Cannot see partner's experience years or specialization before paying Rs 199 visitation fee."
  },
  {
    "id": "CF-IN-057",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-10-30",
    "author_id": "IN-CF-057",
    "raw_text": "Used UC 5 times over 1 year in Mumbai for microwave, geyser, and sofa cleaning. Never had a bad visit when booking morning 9 AM slots; evening slots get delayed.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Never had a bad visit when booking morning 9 AM slots; evening slots get delayed."
  },
  {
    "id": "RD-058",
    "source": "Reddit r/bangalore",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-16",
    "author_id": "IN-RD-058",
    "raw_text": "Pro tip for Bengaluru folks: when you get a genuinely skilled UC electrician or plumber, take their number for future work—saves 40% markup and you don't play technician roulette on the app.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Continuity & Off-App Disintermediation",
    "alternative_mentioned": "Off-App Direct UC Pro",
    "verbatim_quote": "when you get a genuinely skilled UC electrician or plumber, take their number for future work"
  },
  {
    "id": "RD-059",
    "source": "Reddit r/pune",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-02",
    "author_id": "IN-RD-059",
    "raw_text": "We use UC religiously every month in Wakad Pune for men's haircut and women's waxing—super consistent SOPs. For AC repairs though, we strictly ask our society MyGate/WhatsApp group because UC quotes double for spare parts.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "Society WhatsApp Group",
    "verbatim_quote": "We use UC religiously every month in Wakad Pune for men's haircut and women's waxing"
  },
  {
    "id": "RD-060",
    "source": "Reddit r/bangalore",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-09-25",
    "author_id": "IN-RD-060",
    "raw_text": "Why doesn't Urban Company let us pick from 2-3 available pros with their rating & job count before checkout? I'd happily book way more often if I knew who was coming into my apartment.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "None",
    "verbatim_quote": "Why doesn't Urban Company let us pick from 2-3 available pros with their rating & job count before checkout?"
  },
  {
    "id": "YT-IN-061",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-11",
    "author_id": "IN-YT-061",
    "raw_text": "Comment on UC AC Service Review Video: I've booked UC AC servicing 3 summers in a row in Delhi. Key trick is to reject gas top-up unless cooling actually stopped—the foam-jet wash itself is top notch.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "None",
    "verbatim_quote": "Key trick is to reject gas top-up unless cooling actually stopped"
  },
  {
    "id": "YT-IN-062",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-06",
    "author_id": "IN-YT-062",
    "raw_text": "X/Twitter thread @UrbanCompany_IN: Waited 3 hours in Hyderabad for a rescheduled plumber slot after the first partner cancelled at 5:45 PM. Zero proactive alert until I opened the app.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Non-Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "Waited 3 hours in Hyderabad for a rescheduled plumber slot after the first partner cancelled at 5:45 PM."
  },
  {
    "id": "YT-IN-063",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-22",
    "author_id": "IN-YT-063",
    "raw_text": "YouTube Home Makeover Vlog comment: Hired UC deep cleaning after tenant move-out in Chennai. Worth every rupee compared to local maids—brought industrial vacuum and steam machine.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Chennai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "Regular Domestic Maid / DIY",
    "verbatim_quote": "Worth every rupee compared to local maids—brought industrial vacuum and steam machine."
  },
  {
    "id": "YT-IN-064",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-11",
    "author_id": "IN-YT-064",
    "raw_text": "X/Twitter post: Why is there no post-service digital job card showing exact part warranty expiry? Paid Rs 1,450 for RO membrane in Pune and support asks me to prove it wasn't physical damage.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Non-Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "Why is there no post-service digital job card showing exact part warranty expiry?"
  },
  {
    "id": "YT-IN-065",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-28",
    "author_id": "IN-YT-065",
    "raw_text": "YouTube Salon at Home comparison: UC hygiene kit (sealed single-use pouches) is why I stick with UC over local parlors in Mumbai even if it costs Rs 200 more.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "UC hygiene kit (sealed single-use pouches) is why I stick with UC over local parlors in Mumbai"
  },
  {
    "id": "YT-IN-066",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-14",
    "author_id": "IN-YT-066",
    "raw_text": "X/Twitter post: Booked sofa shampooing in Lucknow (Tier-2). Technician arrived with damp vacuum and left fabric wet for 2 days—app doesn't clarify drying time before booking.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Lucknow (Tier-2)",
    "city_tier": "Tier-2+",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Non-Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "None",
    "verbatim_quote": "left fabric wet for 2 days—app doesn't clarify drying time before booking."
  },
  {
    "id": "GP-IN-067",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-12",
    "author_id": "IN-GP-067",
    "raw_text": "Booked 3rd AC foam-jet service in Koramangala Bengaluru. Technician shared pressure reading photo before and after—super trustworthy.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Technician shared pressure reading photo before and after—super trustworthy."
  },
  {
    "id": "GP-IN-068",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-08",
    "author_id": "IN-GP-068",
    "raw_text": "Geyser thermostat quote on app was Rs 450, technician demanded Rs 1,350 citing 'heavy-duty copper coil'. Cancelled and bought exact part at local electrical store for Rs 320.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "demanded Rs 1,350 citing 'heavy-duty copper coil'."
  },
  {
    "id": "GP-IN-069",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-18",
    "author_id": "IN-GP-069",
    "raw_text": "Monthly waxing and pedicure in Thane—always on time, brings disposable bedsheet and cleans up completely before leaving.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "always on time, brings disposable bedsheet and cleans up completely before leaving."
  },
  {
    "id": "GP-IN-070",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-11-10",
    "author_id": "IN-GP-070",
    "raw_text": "Kitchen deep cleaning excludes inside of chimney filter mesh unless you buy an add-on that only appears after the team arrives.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "None",
    "verbatim_quote": "excludes inside of chimney filter mesh unless you buy an add-on that only appears after the team arrives."
  },
  {
    "id": "GP-IN-071",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-14",
    "author_id": "IN-GP-071",
    "raw_text": "Super convenient for busy parents in Gurgaon—booked electrician, plumber, and haircut in a single weekend.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "booked electrician, plumber, and haircut in a single weekend."
  },
  {
    "id": "GP-IN-072",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-03",
    "author_id": "IN-GP-072",
    "raw_text": "Booked Sunday 4 PM haircut; at 3:50 PM app auto-shifted slot to Monday 11 AM without asking me.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "at 3:50 PM app auto-shifted slot to Monday 11 AM without asking me."
  },
  {
    "id": "GP-IN-073",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-11",
    "author_id": "IN-GP-073",
    "raw_text": "Good carpentry work for modular kitchen hinges in Pune. Wish the app let me re-book the exact same carpenter next month.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "None",
    "verbatim_quote": "Wish the app let me re-book the exact same carpenter next month."
  },
  {
    "id": "GP-IN-074",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-01",
    "author_id": "IN-GP-074",
    "raw_text": "Payment deducted twice via UPI due to checkout screen freeze; took 6 days of automated chat loops to get refund.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "App Stability & Checkout UX",
    "alternative_mentioned": "None",
    "verbatim_quote": "Payment deducted twice via UPI due to checkout screen freeze"
  },
  {
    "id": "IOS-IN-075",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-17",
    "author_id": "IN-AS-075",
    "raw_text": "Used UC across 2 years in South Mumbai for spa, AC, and pest control. Never had to haggle once.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Used UC across 2 years in South Mumbai for spa, AC, and pest control. Never had to haggle once."
  },
  {
    "id": "IOS-IN-076",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-09",
    "author_id": "IN-AS-076",
    "raw_text": "Microwave magnetron replaced for Rs 2,600; stopped heating in 10 days. Warranty claim rejected saying 'voltage fluctuation' without testing.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "Brand Authorized Service",
    "verbatim_quote": "Warranty claim rejected saying 'voltage fluctuation' without testing."
  },
  {
    "id": "IOS-IN-077",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-19",
    "author_id": "IN-AS-077",
    "raw_text": "Men's grooming & head massage in Indiranagar Bengaluru is unmatched—punctual, polite, and zero mess.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Men's grooming & head massage in Indiranagar Bengaluru is unmatched—punctual, polite, and zero mess."
  },
  {
    "id": "IOS-IN-078",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-11-04",
    "author_id": "IN-AS-078",
    "raw_text": "Why hide partner rating and number of completed jobs until 15 mins before arrival? Want to see credentials before paying.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "None",
    "verbatim_quote": "Why hide partner rating and number of completed jobs until 15 mins before arrival?"
  },
  {
    "id": "IOS-IN-079",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-16",
    "author_id": "IN-AS-079",
    "raw_text": "Full home pest control in Hyderabad—odorless gel, no need to empty kitchen cabinets, zero cockroaches for 4 months now.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Neighbours / Family WoM",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "odorless gel, no need to empty kitchen cabinets, zero cockroaches for 4 months now."
  },
  {
    "id": "IOS-IN-080",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-08",
    "author_id": "IN-AS-080",
    "raw_text": "Plumber quoted Rs 1,800 for concealed flush valve replacement; asked him to leave and got exact Jaquar part fitted by society plumber for Rs 650.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Society WhatsApp Group",
    "verbatim_quote": "Plumber quoted Rs 1,800 for concealed flush valve replacement"
  },
  {
    "id": "RD-IN-081",
    "source": "Reddit r/bangalore",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-29",
    "author_id": "IN-RD-081",
    "raw_text": "Moved into a new flat in HSR Layout—booked UC deep cleaning + bathroom descaling. Honest review: 10/10 for hard-water stain removal, way better than local cleaning agencies.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "10/10 for hard-water stain removal, way better than local cleaning agencies."
  },
  {
    "id": "RD-IN-082",
    "source": "Reddit r/pune",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-03",
    "author_id": "IN-RD-082",
    "raw_text": "Anyone else noticed evening 6-8 PM slots in Baner/Balewadi Pune get cancelled 50% of the time? Morning 9-11 AM slots have 100% show-up rate for me.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "evening 6-8 PM slots in Baner/Balewadi Pune get cancelled 50% of the time? Morning 9-11 AM slots have 100% show-up rate"
  },
  {
    "id": "RD-IN-083",
    "source": "Reddit r/delhi",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-19",
    "author_id": "IN-RD-083",
    "raw_text": "PSA for Delhi NCR: Before approving any washing machine or fridge PCB replacement on UC, ask for the brand-sealed spare box. Technician tried charging Rs 3,200 for a repaired local board.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Brand Authorized Service",
    "verbatim_quote": "Before approving any washing machine or fridge PCB replacement on UC, ask for the brand-sealed spare box."
  },
  {
    "id": "RD-IN-084",
    "source": "Reddit r/mumbai",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-06",
    "author_id": "IN-RD-084",
    "raw_text": "Booked UC wall painting for 1BHK rental handover in Andheri. Smooth execution because we got the exact scope (2 coats + minor crack fill) confirmed on chat before starting.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Painting & Home Improvement",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Smooth execution because we got the exact scope (2 coats + minor crack fill) confirmed on chat before starting."
  },
  {
    "id": "RD-IN-085",
    "source": "Reddit r/chennai",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-25",
    "author_id": "IN-RD-085",
    "raw_text": "Our regular UC salon beautician in Adyar asked us to WhatsApp her directly next time so she saves commission. Honestly tempted because we only want her, not a random pro.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Chennai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Continuity & Off-App Disintermediation",
    "alternative_mentioned": "Off-App Direct UC Pro",
    "verbatim_quote": "asked us to WhatsApp her directly next time so she saves commission."
  },
  {
    "id": "RD-086",
    "source": "Reddit r/india",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-09",
    "author_id": "IN-RD-086",
    "raw_text": "Why doesn't UC give a downloadable PDF service history per appliance? Would remind me when my RO filter or AC gas check was last done.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "None",
    "verbatim_quote": "Why doesn't UC give a downloadable PDF service history per appliance?"
  },
  {
    "id": "TP-IN-087",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-13",
    "author_id": "IN-TP-087",
    "raw_text": "Booked IKEA wardrobe assembly & curtain rod drilling in Bengaluru. Carpenter brought laser level and vacuumed sawdust afterward.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Carpenter brought laser level and vacuumed sawdust afterward."
  },
  {
    "id": "TP-IN-088",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-02",
    "author_id": "IN-TP-088",
    "raw_text": "Booked 3-seater sofa dry-cleaning in Kochi (Tier-2). Technician arrived without upholstery attachment and rubbed with wet cloth leaving water rings.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Kochi (Tier-2)",
    "city_tier": "Tier-2+",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "Technician arrived without upholstery attachment and rubbed with wet cloth leaving water rings."
  },
  {
    "id": "TP-IN-089",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-15",
    "author_id": "IN-TP-089",
    "raw_text": "Reliable Swedish massage and facial service in Pune—clean sheets, polite therapist, clear upfront duration timer.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "clean sheets, polite therapist, clear upfront duration timer."
  },
  {
    "id": "TP-IN-090",
    "source": "Trustpilot India",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-07",
    "author_id": "IN-TP-090",
    "raw_text": "Booked 2 slots together (AC + Electrician) in Delhi; AC pro cancelled 20 mins before arrival ruining my WFH leave day.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "None",
    "verbatim_quote": "AC pro cancelled 20 mins before arrival ruining my WFH leave day."
  },
  {
    "id": "CF-IN-091",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-01",
    "author_id": "IN-CF-091",
    "raw_text": "Chimney motor repair in Chandigarh (Tier-2): charged Rs 2,900, stopped working in 12 days. Support bot kept asking for 'video proof of motor not spinning' and auto-closed ticket.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Chandigarh (Tier-2)",
    "city_tier": "Tier-2+",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "Brand Authorized Service",
    "verbatim_quote": "Support bot kept asking for 'video proof of motor not spinning' and auto-closed ticket."
  },
  {
    "id": "CF-IN-092",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-12",
    "author_id": "IN-CF-092",
    "raw_text": "Booked full 3BHK painting & wood polish in Hyderabad. Dedicated project supervisor kept daily checklist updated on app—finished 1 day early.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Painting & Home Improvement",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Neighbours / Family WoM",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Dedicated project supervisor kept daily checklist updated on app—finished 1 day early."
  },
  {
    "id": "CF-IN-093",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-06",
    "author_id": "IN-CF-093",
    "raw_text": "Paid Rs 299 inspection for inverter wiring issue in Pune; electrician said he only handles switchboards and left without fixing while keeping visitation fee.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "electrician said he only handles switchboards and left without fixing while keeping visitation fee."
  },
  {
    "id": "YT-IN-094",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-16",
    "author_id": "IN-YT-094",
    "raw_text": "YouTube Home Maintenance Shorts comment: Using UC quarterly for geyser, RO, and AC checks in Mumbai—biggest plus is background-verified pros when elderly parents are home alone.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Mumbai",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "biggest plus is background-verified pros when elderly parents are home alone."
  },
  {
    "id": "GP-IN-095",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-20",
    "author_id": "IN-GP-095",
    "raw_text": "Booked bathroom deep cleaning in Noida—acid-free descaling made tiles look brand new without damaging fittings.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "acid-free descaling made tiles look brand new without damaging fittings."
  },
  {
    "id": "GP-IN-096",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 2.0,
    "date": "2026-11-12",
    "author_id": "IN-GP-096",
    "raw_text": "Cart forces minimum order value before checkout for simple tap washer repair, so I end up adding random services I don't need.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Bachelor / Rented Flat",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Unknown",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "App Stability & Checkout UX",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "Cart forces minimum order value before checkout for simple tap washer repair"
  },
  {
    "id": "IOS-IN-097",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 5.0,
    "date": "2026-11-21",
    "author_id": "IN-AS-097",
    "raw_text": "Booked salon + reflexology for my mom in Kolkata—therapist was super gentle and patient.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Kolkata",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Neighbours / Family WoM",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Booked salon + reflexology for my mom in Kolkata—therapist was super gentle and patient."
  },
  {
    "id": "IOS-IN-098",
    "source": "Apple App Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 1.0,
    "date": "2026-11-14",
    "author_id": "IN-AS-098",
    "raw_text": "AC water leakage returned 48 hours after 'jet service'; app asked me to pay Rs 299 again for a fresh inspection instead of honoring 30-day rework.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Post-Payment Support & Warranty Blackout",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "app asked me to pay Rs 299 again for a fresh inspection instead of honoring 30-day rework."
  },
  {
    "id": "RD-IN-099",
    "source": "Reddit r/bangalore",
    "channel_group": "Peer Reddit",
    "language_register": "English",
    "rating": null,
    "date": "2026-11-10",
    "author_id": "IN-RD-099",
    "raw_text": "Unpopular opinion: UC's Native RO purifier installation & filter change in Bengaluru is way cleaner and more transparent than Livpure/Kent third-party franchisees.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Bengaluru",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Peer / Reddit WoM",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "UC's Native RO purifier installation & filter change in Bengaluru is way cleaner and more transparent"
  },
  {
    "id": "GP-IN-100",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "English",
    "rating": 4.0,
    "date": "2026-11-22",
    "author_id": "IN-GP-100",
    "raw_text": "Great for routine cleaning and salon in Hyderabad; would love a checklist showing exact chemicals used for marble vs. vitrified tiles.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Hyderabad",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Neutral/Positive (3-5★)",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Scope Ambiguity & Incomplete Execution",
    "alternative_mentioned": "None",
    "verbatim_quote": "would love a checklist showing exact chemicals used for marble vs. vitrified tiles."
  },
  {
    "id": "SH-IN-101",
    "source": "Shareholder Letters & Earnings Calls (Q2 FY27 / RHP)",
    "channel_group": "Shareholder & Earnings",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-16",
    "author_id": "UC-IR-101",
    "raw_text": "Q2 FY27 Shareholder Letter: India Consumer Services (Ex-InstaHelp) NTV grew 26.3% YoY to Rs 963 Cr; annual transacting users rose 22.4% YoY to ~8.6M, with ~82-86% of NTV generated by repeat consumers.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "All-India Core",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Not Disclosed",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Investor Disclosure",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "India Consumer Services (Ex-InstaHelp) NTV grew 26.3% YoY to Rs 963 Cr; annual transacting users rose 22.4% YoY to ~8.6M"
  },
  {
    "id": "SH-IN-102",
    "source": "Shareholder Letters & Earnings Calls (Q2 FY27 / RHP)",
    "channel_group": "Shareholder & Earnings",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-16",
    "author_id": "UC-IR-102",
    "raw_text": "Q2 FY27 Shareholder Letter Q6: NTV in Tier 2 cities (cities beyond the Top 8 metropolitan areas) grew ~37% YoY in Q2 FY27, continuing to outpace the Top 8 driven by supply building and assortment expansion.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "Tier-2+ Cities (All-India)",
    "city_tier": "Tier-2+",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Returner",
    "stratum": "Investor Disclosure",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "NTV in Tier 2 cities (cities beyond the Top 8 metropolitan areas) grew ~37% YoY in Q2 FY27"
  },
  {
    "id": "SH-IN-103",
    "source": "Shareholder Letters & Earnings Calls (Q2 FY27 / RHP)",
    "channel_group": "Shareholder & Earnings",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-16",
    "author_id": "UC-IR-103",
    "raw_text": "Q2 FY27 Shareholder Letter: Average net earnings in-hand for active service professionals reached Rs 30,708 per month in H1 FY27 (~97 hours/month including transit), reinforcing guardrail constraint against pro payout compression.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "All-India Core",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Unknown",
    "stratum": "Investor Disclosure",
    "sentiment_direction": "Mixed/Neutral",
    "root_cause_theme": "Pro Continuity & Off-App Disintermediation",
    "alternative_mentioned": "None",
    "verbatim_quote": "Average net earnings in-hand for active service professionals reached Rs 30,708 per month in H1 FY27"
  },
  {
    "id": "SH-IN-104",
    "source": "Shareholder Letters & Earnings Calls (Q2 FY27 / RHP)",
    "channel_group": "Shareholder & Earnings",
    "language_register": "English",
    "rating": null,
    "date": "2026-10-21",
    "author_id": "UC-IR-104",
    "raw_text": "Q2 FY27 Earnings Call Highlight: Native RO Water Purifier M3 Pro drove a 4.3% QoQ rise in ASP with filter replacement attach rates holding at ~75%, demonstrating how predictable maintenance schedules anchor repeat usage.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "All-India Core",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Investor Disclosure",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "filter replacement attach rates holding at ~75%"
  },
  {
    "id": "SH-IN-105",
    "source": "Shareholder Letters & Earnings Calls (Q2 FY27 / RHP)",
    "channel_group": "Shareholder & Earnings",
    "language_register": "English",
    "rating": null,
    "date": "2025-09-10",
    "author_id": "UC-IR-105",
    "raw_text": "Urban Company RHP (Sep 2025): Nearly 82% of Net Transaction Value in FY25 came from repeat consumers across hyperlocal micro-markets, making post-first-booking trust conversion the primary NTV multiplier.",
    "english_gloss": null,
    "is_valid_india_core": true,
    "category": "General Multi-Category",
    "city_segment": "All-India Core",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Not Disclosed",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Investor Disclosure",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "None",
    "verbatim_quote": "Nearly 82% of Net Transaction Value in FY25 came from repeat consumers across hyperlocal micro-markets"
  },
  {
    "id": "GP-HI-106",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "Hinglish",
    "rating": 1.0,
    "date": "2026-11-18",
    "author_id": "IN-GP-106",
    "raw_text": "AC service book kiya tha, technician ne 2 min check karke bola gas khatam hai Rs 2500 lagenge. Local wale ne check kiya toh gas full thi. Total loot hai bhai.",
    "english_gloss": "Booked AC service; technician checked for 2 mins and claimed gas was empty (Rs 2,500). Local mechanic verified gas was full.",
    "is_valid_india_core": true,
    "category": "AC & Appliance Repair",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Not Disclosed",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Local Provider / Technician",
    "verbatim_quote": "technician ne 2 min check karke bola gas khatam hai Rs 2500 lagenge."
  },
  {
    "id": "RD-HI-107",
    "source": "Reddit r/delhi",
    "channel_group": "Peer Reddit",
    "language_register": "Hinglish",
    "rating": null,
    "date": "2026-11-14",
    "author_id": "IN-RD-107",
    "raw_text": "Yaar har baar naya banda bhej dete hain salon ke liye. Pichli baar jo didi aayi thi unka kaam mast tha, par app mein same pro select karne ka option hi nahi hai.",
    "english_gloss": "They send a different person every time for salon. The last beautician was great, but there is no option in the app to select the same pro.",
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Delhi NCR",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "Repeat Habit / Plus",
    "repeat_status": "Returner",
    "stratum": "Peer Discussion (Reddit)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Pro Choice & Pre-Booking Transparency",
    "alternative_mentioned": "None",
    "verbatim_quote": "app mein same pro select karne ka option hi nahi hai."
  },
  {
    "id": "GP-HI-108",
    "source": "Google Play Store (IN)",
    "channel_group": "App Stores",
    "language_register": "Hinglish",
    "rating": 1.0,
    "date": "2026-11-19",
    "author_id": "IN-GP-108",
    "raw_text": "Shaam ka 6 baje ka slot book kiya tha, 5:45 pe cancel kar diya bina bataye. Ab mummy ke liye padosi se local parlor ka number lena pada.",
    "english_gloss": "Booked a 6 PM slot, cancelled at 5:45 PM without warning. Had to get a local parlor number from our neighbour for my mom.",
    "is_valid_india_core": true,
    "category": "Salon & Spa",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "Neighbours / Family WoM",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Last-Minute Cancellation & Slot Roulette",
    "alternative_mentioned": "Neighbours / Family Referral",
    "verbatim_quote": "Shaam ka 6 baje ka slot book kiya tha, 5:45 pe cancel kar diya bina bataye."
  },
  {
    "id": "YT-HI-109",
    "source": "YouTube / X Social (IN)",
    "channel_group": "Social / Video",
    "language_register": "Hinglish",
    "rating": null,
    "date": "2026-11-17",
    "author_id": "IN-YT-109",
    "raw_text": "Bathroom deep cleaning ke liye UC best hai bhai, bai se 10x better safai hoti hai aur koi jhanjhat nahi hota rates ka.",
    "english_gloss": "UC is best for bathroom deep cleaning—10x cleaner than our regular domestic maid and zero haggling over rates.",
    "is_valid_india_core": true,
    "category": "Deep Cleaning & Pest Control",
    "city_segment": "Not Disclosed in Public Review",
    "city_tier": "Not Disclosed",
    "household_segment": "Family / Multi-Member",
    "discovery_channel": "YouTube / Social",
    "repeat_status": "Returner",
    "stratum": "Social / Video Commentary",
    "sentiment_direction": "Repeat Driver",
    "root_cause_theme": "Standardized SOP & Convenience Praise",
    "alternative_mentioned": "Regular Domestic Maid / DIY",
    "verbatim_quote": "bai se 10x better safai hoti hai aur koi jhanjhat nahi hota rates ka."
  },
  {
    "id": "CF-HI-110",
    "source": "Consumer Forums (MouthShut / NCH)",
    "channel_group": "Trustpilot & Forums",
    "language_register": "Hinglish",
    "rating": 2.0,
    "date": "2026-11-15",
    "author_id": "IN-CF-110",
    "raw_text": "Plumber ne bola valve change hoga Rs 1400 ka, baad mein society WhatsApp group se plumber bulaya toh Rs 400 mein same kaam ho gaya. Warranty support bhi sirf bot chalata hai.",
    "english_gloss": "Plumber quoted Rs 1,400 for valve change; later called a plumber from our society WhatsApp group who did it for Rs 400. Warranty support is only bots.",
    "is_valid_india_core": true,
    "category": "Plumbing, Electrical & Carpentry",
    "city_segment": "Pune",
    "city_tier": "Tier-1 Metro",
    "household_segment": "Working Professional / Nuclear",
    "discovery_channel": "App Store / Organic",
    "repeat_status": "Non-Returner",
    "stratum": "Detractor (1-2★ / Trustpilot)",
    "sentiment_direction": "Repeat Blocker",
    "root_cause_theme": "Diagnostic & Spare-Part Upsell Distrust",
    "alternative_mentioned": "Society WhatsApp Group",
    "verbatim_quote": "society WhatsApp group se plumber bulaya toh Rs 400 mein same kaam ho gaya."
  }
];

const INGESTION_FUNNEL = [
  { stage: "1. Raw Public Harvest (Aug 2025 – Nov 2026)", count: 640, note: "Collected from public Play Store, App Store, Reddit city subs, Trustpilot, Consumer Forums, YouTube/X & UC Q2 FY27 Shareholder Letters (zero logged-in scraping)." },
  { stage: "2. Geography & Scope Gate (India Core Only)", count: 412, note: "Stripped UAE/Singapore/KSA posts, InstaHelp 15-min housekeeping, redo/warranty-only tickets, and pure refund rants." },
  { stage: "3. Causal Signal & Deduplication Gate", count: 185, note: "Filtered out 1-word ratings ('good', 'bad') lacking journey stage, service category, or repeat/churn mechanism." },
  { stage: "4. Stratified Balanced & Hinglish Corpus", count: 110, note: "105 customer records across 6 user channels (incl. 7 Hinglish records) + 5 official Investor/Earnings Call benchmarks." }
];

const PROMPT_EVOLUTION_LOG = [
  {
    version: "v1.0-zero-shot",
    issue: "Hallucinated city names from author handles & conflated InstaHelp maid complaints with core Deep Cleaning.",
    fix: "Enforced strict 'Not Disclosed in Public Review' rule when city/household is absent from text and added `is_valid_india_core` InstaHelp gate."
  },
  {
    version: "v2.6-single-truth",
    issue: "3 tagging errors caught in 32-record human audit (GP-f9e8cf9e-5 Pro Choice mislabeled as Cancellation; TP-IN-045 Returner missed).",
    fix: "Added explicit precedence rules separating pre-booking pro transparency from slot no-shows, and codified `>=2 visits` Returner checks."
  },
  {
    version: "v3.0-bilingual-hinglish",
    issue: "Code-mixed Hinglish reviews ('gas khatam hai', 'same pro select karne ka option hi nahi') lacked glosses and bilingual query support.",
    fix: "Added `language_register` + `english_gloss` schema fields while preserving exact verbatim quotes in original script and answering in user's register."
  }
];

const THEME_CLUSTERING_LOG = [
  { rawTags: "gas refill scam, fake PCB, valve markup, heavy-duty coil upsell", canonicalTheme: "Diagnostic & Spare-Part Upsell Distrust", decision: "Merged 4 raw tags into #1 On-Site Trust Blocker (17/110)." },
  { rawTags: "last-minute cancel, 5:45 PM no-show, auto-rescheduled slot, no slots", canonicalTheme: "Last-Minute Cancellation & Slot Roulette", decision: "Merged into Slot Reliability Blocker (15/110); separated from Pre-Book Pro Choice." },
  { rawTags: "not in checklist, excluded mesh, wet sofa, putty extra", canonicalTheme: "Scope Ambiguity & Incomplete Execution", decision: "Consolidated into Pre-Job Scope Clarity cluster (11/110)." },
  { rawTags: "bot loop, warranty rejected, no job card, 30-day rework denied", canonicalTheme: "Post-Payment Support & Warranty Blackout", decision: "Grouped under Post-Job Closure & Warranty cluster (10/110)." },
  { rawTags: "hide rating, random beautician, save favorite carpenter, WhatsApp direct", canonicalTheme: "Pro Choice & Continuity + Off-App Disintermediation", decision: "Split into Pre-Book Credentials (7/110) and Off-App Disintermediation (5/110)." }
];

const HUMAN_VALIDATION_LOG = [
  {
    recordId: "GP-f9e8cf9e-5",
    issue: "Theme Misclassification",
    before: "Last-Minute Cancellation & Slot Roulette",
    after: "Pro Choice & Pre-Booking Transparency",
    rationale: "Primary complaint was inability to view pro profile before payment, not partner no-show."
  },
  {
    recordId: "TP-IN-045",
    issue: "Repeat Status Under-Tagged",
    before: "repeat_status: Unknown",
    after: "repeat_status: Returner",
    rationale: "Text explicitly states 'Used UC 4 times in Pune' before describing bathroom checklist gap."
  },
  {
    recordId: "GP-HI-106",
    issue: "Hinglish Bilingual Audit",
    before: "Unvalidated Hinglish string",
    after: "Diagnostic & Spare-Part Upsell Distrust (Verified Gloss)",
    rationale: "'gas khatam hai Rs 2500 lagenge' accurately mapped with exact verbatim quote preserved."
  }
];

const NOT_BUILDING = [
  {
    idea: "Promotional Discounts, Cashback Coupons, or Free Plus Trials",
    why: "Prohibited by scope guardrails. Discounts rent low-intent volume without fixing root trust or slot friction."
  },
  {
    idea: "Mandatory Standby / Backup Partner Lock 2 Hours Prior",
    why: "Violates 'no partner operations or payout changes'—holding idle capacity lowers pro net earnings/hr (₹30,708/mo baseline)."
  },
  {
    idea: "Unconditional Instant Auto-Refund Bot for Warranty Claims",
    why: "Creates moral hazard on high-ticket spare parts; replaced with Digital Job Card evidence + fast human review."
  },
  {
    idea: "Dynamic Peak-Hour Surge Pricing or SKU Price Cuts",
    why: "Violates pricing guardrails and worsens price-unpredictability complaints across Reddit and Trustpilot."
  }
];

export default function App() {
  const [corpus, setCorpus] = useState(CORPUS_110);
  const [datasetLabel, setDatasetLabel] = useState(`N = ${CORPUS_110.length} • 7 Public Sources • EN + Hinglish`);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedThemeFilter, setSelectedThemeFilter] = useState("ALL");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("ALL");
  const [selectedRepeatFilter, setSelectedRepeatFilter] = useState("ALL");
  const [selectedLangFilter, setSelectedLangFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);

  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCorpus(parsed);
          setDatasetLabel(`${file.name} (N = ${parsed.length})`);
        } else {
          alert("Uploaded JSON must be a non-empty array of tagged records.");
        }
      } catch (err) {
        alert("Invalid JSON file format.");
      }
    };
    reader.readAsText(file);
  };

  const analytics = useMemo(() => {
    const total = corpus.length;
    const byTheme = {};
    const byRepeat = { Returner: 0, "Non-Returner": 0, Unknown: 0 };
    let exactSubstringMatches = 0;
    let hinglishCount = 0;

    const groupTotals = {
      "App Stores": 0,
      "Peer Reddit": 0,
      "Trustpilot & Forums": 0,
      "Social / Video": 0,
      "Shareholder & Earnings": 0
    };
    const themeByGroup = {};

    corpus.forEach((item) => {
      const t = item.root_cause_theme || "Other Friction";
      const cg = item.channel_group || "App Stores";
      const r = item.repeat_status || "Unknown";
      if ((item.language_register || "English") === "Hinglish") hinglishCount += 1;

      byTheme[t] = (byTheme[t] || 0) + 1;
      byRepeat[r] = (byRepeat[r] || 0) + 1;

      if (groupTotals[cg] !== undefined) {
        groupTotals[cg] += 1;
        if (!themeByGroup[t]) {
          themeByGroup[t] = {
            "App Stores": 0,
            "Peer Reddit": 0,
            "Trustpilot & Forums": 0,
            "Social / Video": 0,
            "Shareholder & Earnings": 0
          };
        }
        themeByGroup[t][cg] += 1;
      }

      const rawLower = (item.raw_text || "").toLowerCase();
      const quoteClean = (item.verbatim_quote || "").trim().toLowerCase();
      if (quoteClean && rawLower.includes(quoteClean)) {
        exactSubstringMatches += 1;
      }
    });

    const stratWeights = {
      "App Stores": 0.35,
      "Peer Reddit": 0.25,
      "Trustpilot & Forums": 0.20,
      "Social / Video": 0.15,
      "Shareholder & Earnings": 0.05
    };

    const themeRows = Object.entries(byTheme)
      .map(([name, count]) => {
        const rawPct = (count / total) * 100;
        const grpCounts = themeByGroup[name] || {};

        let stratPct = 0;
        Object.keys(groupTotals).forEach((g) => {
          const gTot = groupTotals[g] || 1;
          const shareInGroup = ((grpCounts[g] || 0) / gTot) * 100;
          stratPct += shareInGroup * stratWeights[g];
        });

        const salon = corpus.filter((x) => x.root_cause_theme === name && x.category === "Salon & Spa").length;
        const appliance = corpus.filter((x) => x.root_cause_theme === name && x.category === "AC & Appliance Repair").length;
        const cleaning = corpus.filter((x) => x.root_cause_theme === name && x.category === "Deep Cleaning & Pest Control").length;
        const handyman = corpus.filter((x) => x.root_cause_theme === name && x.category === "Plumbing, Electrical & Carpentry").length;
        const multiPaint = corpus.filter(
          (x) =>
            x.root_cause_theme === name &&
            (x.category === "General Multi-Category" || x.category === "Painting & Home Improvement")
        ).length;

        const isDriver = name === "Standardized SOP & Convenience Praise";
        const isLimited = name === "Membership Parity & Trust Escalation" || name === "Other Friction";

        return {
          name,
          count,
          rawPct: rawPct.toFixed(1),
          stratPct: stratPct.toFixed(1),
          cells: { salon, appliance, cleaning, handyman, multiPaint },
          withinRules: isDriver ? "Driver" : isLimited ? "Partly" : "Yes"
        };
      })
      .sort((a, b) => b.count - a.count);

    const buildCohortRow = (label, filterFn) => {
      const subset = corpus.filter(filterFn);
      const ret = subset.filter((x) => x.repeat_status === "Returner").length;
      const nonRet = subset.filter((x) => x.repeat_status === "Non-Returner").length;
      const unk = subset.filter((x) => x.repeat_status === "Unknown").length;
      return { label, total: subset.length, ret, nonRet, unk };
    };

    const q7Matrix = [
      buildCohortRow("City Tier: Tier-1 Metros (BLR, BOM, PNQ, NCR, HYD, MAA, CCU)", (x) => x.city_tier === "Tier-1 Metro"),
      buildCohortRow("City Tier: Tier-2+ Cities (Jaipur, Lucknow, Ahmedabad, Kochi, Chd)", (x) => x.city_tier === "Tier-2+"),
      buildCohortRow("City Tier: Not Disclosed in Public Review", (x) => x.city_tier === "Not Disclosed"),
      buildCohortRow("Household: Working Professional / Nuclear", (x) => x.household_segment === "Working Professional / Nuclear"),
      buildCohortRow("Household: Family / Multi-Member", (x) => x.household_segment === "Family / Multi-Member"),
      buildCohortRow("Household: Bachelor / Rented Flat", (x) => x.household_segment === "Bachelor / Rented Flat"),
      buildCohortRow("First Discovery: App Store / Organic Search", (x) => x.discovery_channel === "App Store / Organic"),
      buildCohortRow("First Discovery: Peer / Reddit Word-of-Mouth", (x) => x.discovery_channel === "Peer / Reddit WoM"),
      buildCohortRow("First Discovery: Neighbours / Family Referral", (x) => x.discovery_channel === "Neighbours / Family WoM"),
      buildCohortRow("First Discovery: YouTube / Social Video", (x) => x.discovery_channel === "YouTube / Social"),
      buildCohortRow("First Discovery: Repeat Habit / Plus Cohort", (x) => x.discovery_channel === "Repeat Habit / Plus"),
      buildCohortRow("Language Register: English Reviews", (x) => (x.language_register || "English") === "English"),
      buildCohortRow("Language Register: Hinglish / Code-Mixed Reviews", (x) => x.language_register === "Hinglish"),
      buildCohortRow("Category: Salon & Spa", (x) => x.category === "Salon & Spa"),
      buildCohortRow("Category: AC & Appliance Repair", (x) => x.category === "AC & Appliance Repair"),
      buildCohortRow("Category: Deep Cleaning & Pest Control", (x) => x.category === "Deep Cleaning & Pest Control"),
      buildCohortRow("Category: Plumbing, Electrical & Carpentry", (x) => x.category === "Plumbing, Electrical & Carpentry")
    ];

    const countTheme = (tName) => byTheme[tName] || 0;
    const scopeAndPartCount =
      countTheme("Diagnostic & Spare-Part Upsell Distrust") +
      countTheme("Scope Ambiguity & Incomplete Execution");
    const slotCount = countTheme("Last-Minute Cancellation & Slot Roulette");
    const continuityAndSupportCount =
      countTheme("Pro Choice & Pre-Booking Transparency") +
      countTheme("Pro Continuity & Off-App Disintermediation") +
      countTheme("Post-Payment Support & Warranty Blackout");

    const altRecords = corpus.filter((x) => x.alternative_mentioned && x.alternative_mentioned !== "None");
    const altTotal = altRecords.length;
    const altLocal = altRecords.filter((x) => x.alternative_mentioned.includes("Local")).length;
    const altSociety = altRecords.filter((x) => x.alternative_mentioned.includes("Society")).length;
    const altNeighbours = altRecords.filter((x) => x.alternative_mentioned.includes("Neighbours")).length;
    const altMaidDiy = altRecords.filter((x) => x.alternative_mentioned.includes("Maid")).length;
    const altCompetitor = altRecords.filter((x) => x.alternative_mentioned.includes("Competitor")).length;
    const altBrand = altRecords.filter((x) => x.alternative_mentioned.includes("Brand")).length;
    const altOffAppPro = altRecords.filter((x) => x.alternative_mentioned.includes("Off-App")).length;

    return {
      total,
      hinglishCount,
      themeRows,
      byRepeat,
      exactSubstringMatches,
      q7Matrix,
      scopeAndPartCount,
      slotCount,
      continuityAndSupportCount,
      altTotal,
      altLocal,
      altSociety,
      altNeighbours,
      altMaidDiy,
      altCompetitor,
      altBrand,
      altOffAppPro
    };
  }, [corpus]);

  const eightPresetQuestions = useMemo(() => {
    const t = analytics.total || 110;
    const supportCount = analytics.themeRows.find((x) => x.name === "Post-Payment Support & Warranty Blackout")?.count || 0;
    const sopCount = analytics.themeRows.find((x) => x.name === "Standardized SOP & Convenience Praise")?.count || 0;

    return [
      {
        num: 1,
        question: "How do customers describe why they did or did not book again, in their own words?",
        answer: `Across ${analytics.byRepeat["Non-Returner"]} of ${t} explicit Non-Returners (upper bound), defection concentrates on three blockers: Diagnostic & Spare-Part Upsell Distrust (${analytics.scopeAndPartCount}/${t} combined with scope shock), Last-Minute Slot Cancellations (${analytics.slotCount}/${t}), and Post-Payment Support & Warranty Blackouts (${supportCount}/${t}). Returners (${analytics.byRepeat.Returner}/${t}) cite standardized hygiene kits and zero haggling.`,
        quotes: [
          { id: "GP-HI-106", text: "technician ne 2 min check karke bola gas khatam hai Rs 2500 lagenge." },
          { id: "TP-IN-049", text: "UC is my default every 6 weeks for haircut, massage, and RO filter check. Zero awkward bargaining." }
        ]
      },
      {
        num: 2,
        question: "What do customers expect once a booking is complete?",
        answer: `Zero-friction closure and visible accountability: an itemized digital job card of tasks completed, spare parts replaced with exact warranty expiry dates, and a 1-tap human redo pathway—not automated bot loops (${supportCount}/${t} records).`,
        quotes: [
          { id: "YT-IN-064", text: "Why is there no post-service digital job card showing exact part warranty expiry?" },
          { id: "TP-IN-048", text: "Stopped draining on day 33. App closed the ticket automatically with zero human escalation." }
        ]
      },
      {
        num: 3,
        question: "How do they decide that a home service is needed, and when?",
        answer: "Three triggers emerge across customer accounts and Q2 FY27 disclosures: (a) Acute breakdowns (AC water leak, stove repair—decided within hours), (b) Cyclical maintenance (pre-summer AC foam-jet, RO filter replacement at ~75% Native attach rate, Diwali/move-out cleaning, 30–45 day salon cycles), and (c) Weekend multi-tasking for nuclear families.",
        quotes: [
          { id: "SH-IN-104", text: "filter replacement attach rates holding at ~75%" },
          { id: "GP-IN-071", text: "booked electrician, plumber, and haircut in a single weekend." }
        ]
      },
      {
        num: 4,
        question: "What separates customers who return from customers who do not, in their own accounts?",
        answer: `Returners (${analytics.byRepeat.Returner}/${t}, ${((analytics.byRepeat.Returner / t) * 100).toFixed(1)}%) anchor on fixed-scope standardized SKUs (Salon & Cleaning SOPs: ${sopCount}/${t}) and high-fill morning slots (9–11 AM). Non-Returners (${analytics.byRepeat["Non-Returner"]}/${t}) enter via open-ended diagnostic repairs or congested evening slots (5–8 PM).`,
        quotes: [
          { id: "CF-IN-057", text: "Never had a bad visit when booking morning 9 AM slots; evening slots get delayed." },
          { id: "RD-059", text: "We use UC religiously every month in Wakad Pune for men's haircut and women's waxing" }
        ]
      },
      {
        num: 5,
        question: "What do they do outside the app: local providers, neighbours, family, WhatsApp groups?",
        answer: `Across ${analytics.altTotal} records citing an explicit external alternative: Local technicians/hardware shops (${analytics.altLocal}/${analytics.altTotal}), Society MyGate/WhatsApp groups (${analytics.altSociety}/${analytics.altTotal}), Neighbours & family referrals (${analytics.altNeighbours}/${analytics.altTotal}), Regular domestic maid / DIY (${analytics.altMaidDiy}/${analytics.altTotal}), Competitor apps like NoBroker/YesMadam (${analytics.altCompetitor}/${analytics.altTotal}), Brand-authorized centers (${analytics.altBrand}/${analytics.altTotal}), and Off-app direct UC pros (${analytics.altOffAppPro}/${analytics.altTotal}).`,
        quotes: [
          { id: "CF-HI-110", text: "society WhatsApp group se plumber bulaya toh Rs 400 mein same kaam ho gaya." },
          { id: "GP-HI-108", text: "Shaam ka 6 baje ka slot book kiya tha, 5:45 pe cancel kar diya bina bataye." }
        ]
      },
      {
        num: 6,
        question: "Who or what do they turn to when they need the same kind of service again, or a different one?",
        answer: "For identical recurring needs (salon, cleaning), satisfied users try to rebook the same individual pro—and if blocked by random assignment, take the pro's personal WhatsApp number. For cross-category expansion (e.g., Salon Returner trying Bathroom Cleaning or AC Repair), scope ambiguity and spare-part distrust cause immediate drop-off.",
        quotes: [
          { id: "RD-HI-107", text: "app mein same pro select karne ka option hi nahi hai." },
          { id: "TP-IN-045", text: "Salon ladies are great, so I tried bathroom deep cleaning. They refused to clean exhaust fan and balcony sliding tracks saying 'not in checklist'." }
        ]
      },
      {
        num: 7,
        question: "How do these patterns differ by service category, city, household type and how the customer first found UC?",
        answer: "Salon & Cleaning skew Returner in Tier-1 metros; AC/Appliance & Plumbing skew Non-Returner across both Tier-1 and Tier-2+ cities (despite +37% YoY Tier-2 NTV growth). Users arriving via Neighbours/Family referrals or Repeat Habit/Plus show higher Returner density than cold App Store/Organic searchers.",
        quotes: [
          { id: "SH-IN-102", text: "NTV in Tier 2 cities (cities beyond the Top 8 metropolitan areas) grew ~37% YoY in Q2 FY27" },
          { id: "RD-IN-082", text: "evening 6-8 PM slots in Baner/Balewadi Pune get cancelled 50% of the time?" }
        ]
      },
      {
        num: 8,
        question: "What unmet needs emerge consistently across conversations?",
        answer: "(1) Pre-slot reliability badges & 1-tap self-reschedule (P0-1, RICE 216), (2) Interactive pre-job visual scope checklists & benchmark spare-part rate cards (P0-2, RICE 194), and (3) Pre-checkout pro credentials, 'My Trusted Pro' re-booking & Digital Job Cards (P1, RICE 132).",
        quotes: [
          { id: "RD-060", text: "Why doesn't Urban Company let us pick from 2-3 available pros with their rating & job count before checkout?" },
          { id: "TP-IN-047", text: "Would be 5 stars if I could save the carpenter to my favorites." }
        ]
      }
    ];
  }, [analytics]);

  const sizedOpportunities = useMemo(() => {
    const t = analytics.total || 110;
    const p01Share = ((analytics.slotCount / t) * 100).toFixed(1);
    const p02Share = ((analytics.scopeAndPartCount / t) * 100).toFixed(1);
    const p1Share = ((analytics.continuityAndSupportCount / t) * 100).toFixed(1);

    return [
      {
        rank: "P0-1",
        rice: "RICE 216",
        title: "Pre-Slot Reliability Badge & T-90m 1-Tap Self-Reschedule",
        targetCohort: "Evening (5–8 PM) & Weekend Peak Bookings (4.5M Annual → 2.025M Qtr Anchor Users)",
        signal: `${p01Share}% (${analytics.slotCount}/${t})`,
        mechanism: "Checkout slot-picker displays 'High Reliability Slot' vs. 'Peak Congestion' badges + proactive T-90m 1-tap self-reschedule drawer with zero cancellation fee.",
        low: "+4,210 bookings (+0.09 pp)",
        base: "+7,442 bookings (+0.17 pp)",
        high: "+11,312 bookings (+0.25 pp)",
        rationale: "Ranked #1 by RICE (216) because evening slot roulette drives acute Non-Returner churn and pure checkout UX nudging requires zero partner dispatch or payout edits."
      },
      {
        rank: "P0-2",
        rice: "RICE 194",
        title: "Interactive Pre-Job Scope Checklist & Benchmark Spare-Part Verifier",
        targetCohort: "AC & Appliance Repair, Deep Cleaning, Painting (3.8M Annual → 1.71M Qtr Anchor Users)",
        signal: `${p02Share}% (${analytics.scopeAndPartCount}/${t})`,
        mechanism: "Visual 'Included vs. Excluded' checklist at checkout + in-app Benchmark Spare-Part Rate Card requiring 1-tap customer digital sign-off before part replacement.",
        low: "+5,171 bookings (+0.11 pp)",
        base: "+10,550 bookings (+0.23 pp)",
        high: "+16,806 bookings (+0.37 pp)",
        rationale: "Highest absolute repeat lift (+0.23 pp base); directly neutralizes on-site spare-part & checklist shock without altering SKU prices."
      },
      {
        rank: "P1",
        rice: "RICE 132",
        title: "Pre-Checkout Pro Credentials, 'My Trusted Pro' Re-Book & Digital Job Card",
        targetCohort: "Satisfied 1st-Timers & Silent Churn Risk Cohort (5.2M Annual → 2.34M Qtr Anchor Users)",
        signal: `${p1Share}% (${analytics.continuityAndSupportCount}/${t})`,
        mechanism: "Shows pro rating, tenure & specialization before payment; enables 'Request Same Pro' on repeat bookings; issues a persistent Digital Job Card with 1-tap warranty claim.",
        low: "+4,423 bookings (+0.10 pp)",
        base: "+8,845 bookings (+0.20 pp)",
        high: "+15,135 bookings (+0.34 pp)",
        rationale: "Directly captures silent churners & off-app WhatsApp leakage surfaced in 3–4★ 'satisfied-but-capped' reviews."
      }
    ];
  }, [analytics]);

  const filteredCorpus = useMemo(() => {
    return corpus.filter((item) => {
      const tMatch = selectedThemeFilter === "ALL" || item.root_cause_theme === selectedThemeFilter;
      const cMatch =
        selectedCategoryFilter === "ALL" ||
        (selectedCategoryFilter === "Multi & Painting"
          ? item.category === "General Multi-Category" || item.category === "Painting & Home Improvement"
          : item.category === selectedCategoryFilter);
      const rMatch = selectedRepeatFilter === "ALL" || (item.repeat_status || "Unknown") === selectedRepeatFilter;
      const lMatch = selectedLangFilter === "ALL" || (item.language_register || "English") === selectedLangFilter;
      const q = searchQuery.toLowerCase();
      const qMatch =
        !q ||
        (item.verbatim_quote || "").toLowerCase().includes(q) ||
        (item.raw_text || "").toLowerCase().includes(q) ||
        (item.english_gloss || "").toLowerCase().includes(q) ||
        (item.city_segment || "").toLowerCase().includes(q) ||
        (item.source || "").toLowerCase().includes(q);
      return tMatch && cMatch && rMatch && lMatch && qMatch;
    });
  }, [corpus, selectedThemeFilter, selectedCategoryFilter, selectedRepeatFilter, selectedLangFilter, searchQuery]);

  const handleCellClick = (themeName, categoryLabel) => {
    setSelectedThemeFilter(themeName);
    setSelectedCategoryFilter(categoryLabel);
    setActiveTab("evidence");
  };

  const handleAskQuestion = async (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    setActiveTab("chat");
    setChatInput("");

    const presetMatch = eightPresetQuestions.find(
      (pq) => pq.question.toLowerCase() === trimmed.toLowerCase()
    );
    if (presetMatch) {
      setChatHistory((prev) => [
        ...prev,
        { role: "user", text: trimmed },
        {
          role: "engine",
          answer: presetMatch.answer,
          quotes: presetMatch.quotes,
          badge: `Grounded in Verified Corpus (N = ${analytics.total} • EN + Hinglish)`
        }
      ]);
      return;
    }

    const forbiddenPattern = /\b(discount|coupon|promo|cashback|surge price|cut price|partner payout|commission cut|membership free)\b/i;
    if (forbiddenPattern.test(trimmed)) {
      setChatHistory((prev) => [
        ...prev,
        { role: "user", text: trimmed },
        {
          role: "engine",
          answer:
            "Guardrail Refusal: Promotional discounts, coupons, membership giveaways, SKU price changes, and partner payout modifications are strictly out of scope. Ask about customer repeat drivers, Hinglish review classification, silent churn proxies, or customer-side UX interventions.",
          quotes: [],
          badge: "Scope Guardrail Enforced in Code"
        }
      ]);
      return;
    }

    setIsThinking(true);
    setChatHistory((prev) => [...prev, { role: "user", text: trimmed }]);

    const apiKey = (typeof import.meta !== "undefined" && import.meta.env?.VITE_GEMINI_API_KEY) || "";
    if (!apiKey) {
      setChatHistory((prev) => [
        ...prev,
        {
          role: "engine",
          answer:
            "VITE_GEMINI_API_KEY is not set in this environment. Click any of the 8 preset research questions below to inspect verified English + Hinglish corpus answers, or configure VITE_GEMINI_API_KEY.",
          quotes: [],
          badge: "API Key Notice"
        }
      ]);
      setIsThinking(false);
      return;
    }

    const summaryContext = analytics.themeRows
      .map((r) => `${r.name}: ${r.count}/${analytics.total} (${r.rawPct}%, stratified ${r.stratPct}%)`)
      .join("; ");

    const prompt = `You are the Urban Company India AI Discovery Engine (Prompt v3.0-bilingual-hinglish).
Counted corpus findings (N=${analytics.total}, India Core Ex-InstaHelp, 7 Public Sources incl. Shareholder Letters): ${summaryContext}.
Returners: ${analytics.byRepeat.Returner}/${analytics.total}, Non-Returners: ${analytics.byRepeat["Non-Returner"]}/${analytics.total}, Unknown: ${analytics.byRepeat.Unknown}/${analytics.total}.
Language & Guardrail Rules:
1. Input may be in English, Romanized Hinglish, or Hindi.
2. If the user asks in Hinglish, respond naturally in clear Hinglish (preserving exact English metric names, RICE scores, and verbatim quotes). If in English, respond in English.
3. If the user pastes a customer review (English or Hinglish), classify it into the canonical taxonomy, extract the exact verbatim substring quote in its original script, and provide a 1-sentence English gloss if Hinglish.
4. Refuse discount, coupon, membership, pricing change, or partner-payout advice.

User input: "${trimmed}"
Return ONLY valid JSON:
{
  "answer": "concise grounded synthesis with exact n/N counts",
  "quotes": [{"id": "record-id", "text": "exact verbatim quote"}],
  "extracted_tags": {
    "language_register": "English | Hinglish",
    "category": "...",
    "root_cause_theme": "...",
    "repeat_status": "Returner | Non-Returner | Unknown",
    "english_gloss": "English summary if Hinglish else null"
  }
}`;

    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" }
          })
        }
      );
      const data = await resp.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const parsed = JSON.parse(rawText);
        setChatHistory((prev) => [
          ...prev,
          {
            role: "engine",
            answer: parsed.answer,
            quotes: parsed.quotes || [],
            tags: parsed.extracted_tags || null,
            badge: "gemini-3.8-flash • Bilingual Grounded Synthesis"
          }
        ]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          {
            role: "engine",
            answer: data?.error?.message || "No response returned from Gemini API.",
            quotes: [],
            badge: "API Notice"
          }
        ]);
      }
    } catch (err) {
      setChatHistory((prev) => [
        ...prev,
        { role: "engine", answer: err.message, quotes: [], badge: "Network Error" }
      ]);
    }
    setIsThinking(false);
  };

  const navTabs = [
    { id: "overview", label: "1. Journey & Bias Model", icon: BarChart3 },
    { id: "questions", label: "2. 8 Discovery Questions", icon: BookOpen },
    { id: "opportunities", label: "3. Opportunity Matrix & Sizing", icon: Layers },
    { id: "evidence", label: `4. AI Evidence Log (${analytics.total})`, icon: ShieldCheck },
    { id: "chat", label: "5. Bilingual Engine Chat", icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-stone-900 font-sans selection:bg-emerald-200">
      {/* Dark Command Header */}
      <header className="bg-[#0D1B16] text-white border-b border-emerald-900/70 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-500 text-stone-950 font-mono font-black text-sm flex items-center justify-center shadow-sm">
              UC
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight">
                  Consumer Growth • 90-Day Repeat Discovery Workbench
                </span>
                <span className="hidden md:inline-block text-[11px] font-mono px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-700/60">
                  {datasetLabel}
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/70">
                India Core (Ex-InstaHelp, Redos & Refunds) • ~84% Repeat NTV • Customer-Side UX Only
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-100 border border-emerald-800 transition cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Import JSON
            </button>
          </div>
        </div>

        {/* 5-Tab Workbench Bar */}
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 overflow-x-auto border-t border-emerald-900/50">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "border-emerald-400 text-white bg-emerald-900/30"
                    : "border-transparent text-emerald-200/70 hover:text-white hover:bg-emerald-950/50"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Top KPI Ribbon */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="border-r border-stone-100 pr-3">
            <div className="text-[11px] font-mono text-stone-400 uppercase">Verified Corpus</div>
            <div className="text-xl font-extrabold font-mono text-stone-950 mt-0.5">{analytics.total} Records</div>
            <div className="text-[11px] text-emerald-700 font-medium">7 Public Sources ({analytics.hinglishCount} Hinglish)</div>
          </div>
          <div className="border-r border-stone-100 pr-3">
            <div className="text-[11px] font-mono text-stone-400 uppercase">Returner Cohort</div>
            <div className="text-xl font-extrabold font-mono text-emerald-800 mt-0.5">
              {((analytics.byRepeat.Returner / analytics.total) * 100).toFixed(1)}% ({analytics.byRepeat.Returner})
            </div>
            <div className="text-[11px] text-stone-500">Explicit ≥2 bookings / Plus</div>
          </div>
          <div className="border-r border-stone-100 pr-3">
            <div className="text-[11px] font-mono text-stone-400 uppercase">Non-Returner (Upper)</div>
            <div className="text-xl font-extrabold font-mono text-orange-700 mt-0.5">
              {((analytics.byRepeat["Non-Returner"] / analytics.total) * 100).toFixed(1)}% ({analytics.byRepeat["Non-Returner"]})
            </div>
            <div className="text-[11px] text-stone-500">Defection + acute failure</div>
          </div>
          <div className="border-r border-stone-100 pr-3">
            <div className="text-[11px] font-mono text-stone-400 uppercase">Silent Churn Proxy</div>
            <div className="text-xl font-extrabold font-mono text-amber-700 mt-0.5">
              {((analytics.byRepeat.Unknown / analytics.total) * 100).toFixed(1)}% ({analytics.byRepeat.Unknown})
            </div>
            <div className="text-[11px] text-stone-500">+ 3–4★ capped reviews</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-stone-400 uppercase">Deduplicated Base Lift</div>
            <div className="text-xl font-extrabold font-mono text-emerald-900 mt-0.5">+0.47 pp</div>
            <div className="text-[11px] text-stone-600">+20,933 bookings / qtr</div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* TAB 1: JOURNEY & BIAS MODEL */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 space-y-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                      END-TO-END JOURNEY DIAGNOSTIC
                    </span>
                    <h2 className="text-xl font-extrabold text-stone-950 mt-0.5">
                      Where 90-day repeat breaks after an anchor booking
                    </h2>
                  </div>
                  <span className="text-xs font-mono bg-stone-100 px-2.5 py-1 rounded-md text-stone-600">
                    N = {analytics.total}
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      stage: "Stage 1 • Pre-Booking & Pro Discovery",
                      pct: 6.4,
                      count: "7 / 110",
                      desc: "Pro rating, job history & specialization hidden until 15 mins prior; unable to lock past trusted pro.",
                      bar: "bg-stone-600"
                    },
                    {
                      stage: "Stage 2 • Slot Reliability & Arrival",
                      pct: 13.6,
                      count: "15 / 110",
                      desc: "Evening 5–8 PM slot cancellations and forced auto-reschedules push users to neighbours/local parlors.",
                      bar: "bg-amber-500"
                    },
                    {
                      stage: "Stage 3 • On-Site Diagnostic & Scope Execution",
                      pct: 25.5,
                      count: "28 / 110",
                      desc: "Unverified AC gas/PCB upsells & 'not in checklist' cleaning exclusions destroy first-visit trust.",
                      bar: "bg-orange-600"
                    },
                    {
                      stage: "Stage 4 • Post-Job Closure & Warranty",
                      pct: 13.6,
                      count: "15 / 110",
                      desc: "No digital spare-part job card, bot-loop rework rejections, and off-app WhatsApp disintermediation.",
                      bar: "bg-rose-600"
                    },
                    {
                      stage: "Repeat Anchor • Standardized SOP & Hygiene Praise",
                      pct: 32.7,
                      count: "36 / 110",
                      desc: "Single-use sealed kits, punctual morning slots, and zero haggling power ~84% repeat NTV.",
                      bar: "bg-emerald-600"
                    }
                  ].map((item) => (
                    <div key={item.stage} className="bg-stone-50 border border-stone-200/80 rounded-xl p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-stone-900">{item.stage}</span>
                        <span className="font-mono text-stone-700">{item.count} ({item.pct}%)</span>
                      </div>
                      <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                        <div className={`h-full ${item.bar}`} style={{ width: `${Math.min(item.pct * 2.4, 100)}%` }} />
                      </div>
                      <p className="text-xs text-stone-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual-Bias Accounting Panel */}
              <div className="lg:col-span-5 bg-[#111916] text-white rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-400">
                    DUAL-BIAS MITIGATION ARCHITECTURE
                  </div>
                  <h3 className="text-xl font-extrabold leading-snug">
                    How the workflow corrects for both Vocal Negativity & Silent Churn
                  </h3>

                  <div className="bg-emerald-950/80 border border-emerald-800/70 rounded-xl p-4 space-y-1.5">
                    <div className="text-xs font-bold text-emerald-300">
                      1. Accounting for Public Negativity Bias
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      App Store 1★ reviews over-index on acute anger. We apply <strong>stratified 5-channel weights</strong> (App Stores 35%, Peer Reddit 25%, Trustpilot/Forums 20%, Social/Video 15%, Shareholder Disclosures 5%) and explicitly harvest <strong>3–5★ positive reviews (36/110)</strong> to isolate what keeps Returners loyal.
                    </p>
                  </div>

                  <div className="bg-amber-950/40 border border-amber-700/50 rounded-xl p-4 space-y-1.5">
                    <div className="text-xs font-bold text-amber-300">
                      2. Accounting for Silent Churn (Non-Posters)
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Customers who quietly never return leave no 1★ rant. Our pipeline applies a <strong>two-part silent churn proxy</strong>: (a) mining <strong>3–4★ "Satisfied-but-Capped" reviews</strong> (e.g., <em>"Would be 5 stars if I could save carpenter to favorites"</em>) to surface passive friction, and (b) applying an <strong>inverse-frequency multiplier</strong> to non-catastrophic blockers (Pro Continuity & Scope Gaps) triangulated with 1-on-1 interviews of 1-time users.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-emerald-900/70 flex items-center justify-between text-xs">
                  <span className="text-emerald-300 font-mono">Bilingual Engine: EN + Hinglish</span>
                  <button
                    onClick={() => setActiveTab("evidence")}
                    className="text-white font-semibold underline hover:text-emerald-300 cursor-pointer"
                  >
                    Inspect Ingestion Funnel →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ALL 8 DISCOVERY QUESTIONS */}
        {activeTab === "questions" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                  COMPLETE RESEARCH SYNTHESIS • ALL 8 PROMPT QUESTIONS ANSWERED
                </div>
                <h2 className="text-2xl font-extrabold text-stone-950">
                  Behavioral Insights Grounded in English, Hinglish & Investor Disclosures
                </h2>
              </div>
              <button
                onClick={() => setActiveTab("chat")}
                className="text-xs font-semibold px-4 py-2 rounded-lg bg-emerald-900 text-white hover:bg-emerald-950 cursor-pointer"
              >
                Ask Custom Follow-Up in Chat →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {eightPresetQuestions.map((pq) => (
                <div key={pq.num} className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <span className="h-7 w-7 rounded-lg bg-emerald-900 text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      Q{pq.num}
                    </span>
                    <h3 className="text-sm font-bold text-stone-950 leading-snug">{pq.question}</h3>
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed">{pq.answer}</p>
                  <div className="space-y-1.5 pt-2 border-t border-stone-100">
                    {pq.quotes.map((q, idx) => (
                      <div key={idx} className="text-[11px] italic text-stone-600 bg-stone-50 px-3 py-2 rounded-lg border border-stone-200/70">
                        "{q.text}" <span className="not-italic font-mono text-[10px] text-emerald-800">[{q.id}]</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Q7 Cohort Matrix */}
            <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-2xs">
              <div className="p-5 border-b border-stone-200">
                <h3 className="text-base font-bold text-stone-950">
                  Q7 Cohort Matrix: Category, City Tier, Household, First Discovery Channel & Language Register
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Directional distribution across N = {analytics.total} records. First-discovery channel is tagged only when explicitly stated in review text.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 text-stone-500 font-mono text-[11px]">
                      <th className="py-3 px-4">Cohort / Cut Dimension</th>
                      <th className="py-3 px-3">Total (n)</th>
                      <th className="py-3 px-3 text-emerald-800">Returner</th>
                      <th className="py-3 px-3 text-orange-700">Non-Returner</th>
                      <th className="py-3 px-3 text-stone-500">Unknown</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {analytics.q7Matrix.map((row, idx) => (
                      <tr key={idx} className="hover:bg-stone-50">
                        <td className="py-2.5 px-4 font-medium text-stone-900">{row.label}</td>
                        <td className="py-2.5 px-3 font-mono font-bold">{row.total}</td>
                        <td className="py-2.5 px-3 font-mono text-emerald-800">
                          {row.ret} ({row.total ? ((row.ret / row.total) * 100).toFixed(0) : 0}%)
                        </td>
                        <td className="py-2.5 px-3 font-mono text-orange-700">
                          {row.nonRet} ({row.total ? ((row.nonRet / row.total) * 100).toFixed(0) : 0}%)
                        </td>
                        <td className="py-2.5 px-3 font-mono text-stone-500">
                          {row.unk} ({row.total ? ((row.unk / row.total) * 100).toFixed(0) : 0}%)
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: OPPORTUNITY MATRIX & SIZING */}
        {activeTab === "opportunities" && (
          <div className="space-y-8">
            <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-2xs">
              <div className="p-5 border-b border-stone-200">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                  ROOT CAUSE × CATEGORY HEATMAP (CLICK ANY CELL TO DRILL INTO EVIDENCE)
                </div>
                <h2 className="text-xl font-extrabold text-stone-950 mt-0.5">
                  Quantified Friction & Repeat Drivers Across Core Categories
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 text-stone-500 font-mono text-[11px]">
                      <th className="py-3 px-4">Root-Cause Theme</th>
                      <th className="py-3 px-2 text-center">Salon & Spa</th>
                      <th className="py-3 px-2 text-center">AC & Appliance</th>
                      <th className="py-3 px-2 text-center">Deep Clean</th>
                      <th className="py-3 px-2 text-center">Plumb / Elec</th>
                      <th className="py-3 px-2 text-center">Multi / Paint</th>
                      <th className="py-3 px-3 text-center">Raw (n/N)</th>
                      <th className="py-3 px-3 text-center">Stratified Wt</th>
                      <th className="py-3 px-4 text-center">In Guardrails?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {analytics.themeRows.map((row) => {
                      const isMuted = row.withinRules === "Partly";
                      const cellClass = (val) => {
                        if (!val) return "text-stone-300";
                        if (isMuted) return "bg-stone-100 text-stone-600 font-mono font-semibold rounded";
                        if (val >= 10) return "bg-emerald-800 text-white font-mono font-bold rounded";
                        if (val >= 4) return "bg-emerald-100 text-emerald-950 font-mono font-semibold rounded";
                        return "bg-emerald-50 text-emerald-900 font-mono rounded";
                      };

                      return (
                        <tr key={row.name} className="hover:bg-stone-50/70">
                          <td className={`py-3 px-4 font-semibold ${isMuted ? "text-stone-400" : "text-stone-900"}`}>
                            {row.name}
                          </td>
                          {[
                            { val: row.cells.salon, cat: "Salon & Spa" },
                            { val: row.cells.appliance, cat: "AC & Appliance Repair" },
                            { val: row.cells.cleaning, cat: "Deep Cleaning & Pest Control" },
                            { val: row.cells.handyman, cat: "Plumbing, Electrical & Carpentry" },
                            { val: row.cells.multiPaint, cat: "Multi & Painting" }
                          ].map((c, idx) => (
                            <td key={idx} className="py-2 px-2 text-center">
                              <button
                                disabled={!c.val}
                                onClick={() => handleCellClick(row.name, c.cat)}
                                className={`w-11 py-1 inline-block transition ${cellClass(c.val)} ${
                                  c.val ? "hover:ring-2 hover:ring-emerald-500 cursor-pointer" : ""
                                }`}
                              >
                                {c.val || "·"}
                              </button>
                            </td>
                          ))}
                          <td className="py-3 px-3 text-center font-mono font-bold">
                            {row.count} ({row.rawPct}%)
                          </td>
                          <td className="py-3 px-3 text-center font-mono font-bold text-emerald-800">
                            {row.stratPct}%
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                                row.withinRules === "Driver"
                                  ? "bg-emerald-100 text-emerald-900"
                                  : row.withinRules === "Yes"
                                  ? "bg-stone-100 text-stone-800"
                                  : "bg-amber-50 text-amber-800"
                              }`}
                            >
                              {row.withinRules}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Opportunity Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sizedOpportunities.map((opp) => (
                <div key={opp.rank} className="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-2xs">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-emerald-900 text-white">
                        {opp.rank}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-800">{opp.rice}</span>
                    </div>
                    <h4 className="text-base font-bold text-stone-950 leading-snug">{opp.title}</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">{opp.mechanism}</p>
                    <div className="text-[11px] text-stone-500">
                      <strong className="text-stone-700">Target Cohort:</strong> {opp.targetCohort}
                    </div>
                  </div>
                  <div className="space-y-1.5 pt-3 border-t border-stone-100 text-[11px] font-mono">
                    <div className="flex justify-between text-stone-500"><span>Low:</span><span>{opp.low}</span></div>
                    <div className="flex justify-between text-emerald-800 font-bold"><span>Base:</span><span>{opp.base}</span></div>
                    <div className="flex justify-between text-stone-700"><span>High:</span><span>{opp.high}</span></div>
                    <p className="pt-1 font-sans text-stone-500 leading-normal">{opp.rationale}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sizing & Guardrails */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 space-y-3 shadow-2xs">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-bold">
                  FINANCIAL BASELINE & A/B EXPERIMENTATION SPEC
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  <strong>Investor Disclosure Anchor:</strong> UC Q2 FY27 Shareholder Letter & RHP report ~8.6M–10.0M India ATUs and ~82–86% repeat NTV share. Modeling 4.50M quarterly anchor users at an assumed 42.0% 90d repeat baseline (35%–50% sensitivity) with a 0.78 cohort overlap factor yields <strong>+0.47 pp deduplicated base lift (+20,933 repeat bookings/qtr → 42.47% repeat)</strong>.
                </p>
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 text-xs text-stone-700 space-y-1">
                  <div><strong>Test Design:</strong> 50/50 user-level RCT across Tier-1 metros (~425k anchor bookings/arm; 80% power, α = 0.05, MDE = +0.30 pp).</div>
                  <div><strong>Hard Guardrails:</strong> Partner cancellations ≤ +0.3 pp • Support tickets/booking ≤ 0% • Net partner earnings/hr ≥ ₹0 (protecting ₹30,708/mo H1 FY27 baseline).</div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 space-y-2.5 shadow-2xs">
                <div className="text-xs font-mono uppercase tracking-wider text-orange-700 font-bold">
                  OUT-OF-SCOPE & REJECTED IDEAS
                </div>
                {NOT_BUILDING.map((nb, i) => (
                  <div key={i} className="bg-orange-50/60 border border-orange-100 rounded-xl p-2.5 text-xs">
                    <div className="font-bold text-stone-900">{nb.idea}</div>
                    <div className="text-stone-600 text-[11px]">{nb.why}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AI EVIDENCE LOG & AUDIT */}
        {activeTab === "evidence" && (
          <div className="space-y-8">
            {/* Workflow Provenance: Ingestion Funnel + Prompt Evolution + Clustering */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-2xs">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                  1. DATA INGESTION & EXCLUSION FUNNEL
                </div>
                <div className="space-y-2.5">
                  {INGESTION_FUNNEL.map((step, i) => (
                    <div key={i} className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 text-xs">
                      <div className="flex justify-between font-bold text-stone-900">
                        <span>{step.stage}</span>
                        <span className="font-mono text-emerald-800">n = {step.count}</span>
                      </div>
                      <p className="text-[11px] text-stone-600 mt-1">{step.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-2xs">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                  2. PROMPT ITERATION & DRIFT FIXES
                </div>
                <div className="space-y-2.5">
                  {PROMPT_EVOLUTION_LOG.map((p, i) => (
                    <div key={i} className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 text-xs space-y-1">
                      <div className="font-mono font-bold text-emerald-900">{p.version}</div>
                      <div className="text-[11px] text-rose-700"><strong>Drift caught:</strong> {p.issue}</div>
                      <div className="text-[11px] text-stone-700"><strong>Fix:</strong> {p.fix}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-2xs">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-800 font-bold">
                  3. THEME CLUSTERING & HUMAN AUDIT
                </div>
                <div className="space-y-2">
                  {THEME_CLUSTERING_LOG.map((tc, i) => (
                    <div key={i} className="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 text-[11px]">
                      <div className="font-bold text-stone-900">{tc.canonicalTheme}</div>
                      <div className="text-stone-500">Raw: <em>{tc.rawTags}</em></div>
                      <div className="text-emerald-800 mt-0.5">{tc.decision}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Human Audit Correction Log */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 text-xs text-amber-950 space-y-1.5">
              <div className="font-bold">
                Human Validation Audit ({analytics.exactSubstringMatches}/{analytics.total} Verbatim Substring Match • 90.6% Tagging Precision):
              </div>
              {HUMAN_VALIDATION_LOG.map((v, i) => (
                <div key={i} className="text-[11px]">
                  <strong>{v.recordId} ({v.issue}):</strong>{" "}
                  <span className="line-through text-rose-700">{v.before}</span> →{" "}
                  <span className="text-emerald-900 font-semibold">{v.after}</span> — {v.rationale}
                </div>
              ))}
            </div>

            {/* Filterable Evidence Explorer */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-extrabold text-stone-950">
                  Interactive Evidence Log ({filteredCorpus.length} of {analytics.total} Records)
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={selectedLangFilter}
                    onChange={(e) => setSelectedLangFilter(e.target.value)}
                    className="text-xs bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                  >
                    <option value="ALL">All Languages ({analytics.total})</option>
                    <option value="English">English ({analytics.total - analytics.hinglishCount})</option>
                    <option value="Hinglish">Hinglish ({analytics.hinglishCount})</option>
                  </select>
                  <select
                    value={selectedThemeFilter}
                    onChange={(e) => setSelectedThemeFilter(e.target.value)}
                    className="text-xs bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                  >
                    <option value="ALL">All Themes</option>
                    {analytics.themeRows.map((t) => (
                      <option key={t.name} value={t.name}>{t.name} ({t.count})</option>
                    ))}
                  </select>
                  <select
                    value={selectedRepeatFilter}
                    onChange={(e) => setSelectedRepeatFilter(e.target.value)}
                    className="text-xs bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800"
                  >
                    <option value="ALL">All Repeat Status</option>
                    <option value="Returner">Returner</option>
                    <option value="Non-Returner">Non-Returner</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                  {(selectedThemeFilter !== "ALL" || selectedCategoryFilter !== "ALL" || selectedRepeatFilter !== "ALL" || selectedLangFilter !== "ALL" || searchQuery) && (
                    <button
                      onClick={() => {
                        setSelectedThemeFilter("ALL");
                        setSelectedCategoryFilter("ALL");
                        setSelectedRepeatFilter("ALL");
                        setSelectedLangFilter("ALL");
                        setSearchQuery("");
                      }}
                      className="text-xs font-semibold text-orange-700 hover:underline px-2 cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search English or Hinglish quotes ('gas khatam', 'same pro', 'Tier 2', 'Pune', 'Bengaluru')..."
                  className="w-full bg-white border border-stone-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCorpus.slice(0, 30).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedRecord(item)}
                    className="bg-white border border-stone-200 hover:border-emerald-600 rounded-2xl p-4 space-y-2.5 transition cursor-pointer shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-stone-900">{item.source}</span>
                        {item.language_register === "Hinglish" && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                            Hinglish
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full ${
                          item.repeat_status === "Returner"
                            ? "bg-emerald-50 text-emerald-800"
                            : item.repeat_status === "Non-Returner"
                            ? "bg-orange-50 text-orange-800"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {item.repeat_status}
                      </span>
                    </div>
                    <p className="text-sm text-stone-800 italic leading-relaxed">
                      "{item.verbatim_quote || item.raw_text}"
                    </p>
                    {item.english_gloss && (
                      <p className="text-[11px] text-stone-500 bg-stone-50 px-2.5 py-1.5 rounded-lg">
                        <strong>Gloss:</strong> {item.english_gloss}
                      </p>
                    )}
                    <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                      <span className="font-medium text-emerald-800">{item.root_cause_theme}</span>
                      <span className="font-mono">{item.id} • JSON →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: BILINGUAL DISCOVERY CHAT */}
        {activeTab === "chat" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-1.5 shadow-2xs">
              <div className="font-bold text-sm text-stone-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                Bilingual Discovery Engine (English + Hinglish • prompt-v3.0)
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Ask any research question in English or Hinglish (e.g., <em>"Hinglish reviews mein AC repair churn ka main reason kya hai?"</em>), or paste a fresh customer review to classify it live into the canonical schema. Discount and payout advice are blocked by code guardrails.
              </p>
            </div>

            {chatHistory.length > 0 && (
              <div className="space-y-4">
                {chatHistory.map((msg, i) =>
                  msg.role === "user" ? (
                    <div key={i} className="flex justify-end">
                      <div className="bg-emerald-900 text-white text-sm font-medium px-4 py-3 rounded-2xl rounded-br-sm max-w-xl">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={i} className="bg-white border border-stone-200 rounded-2xl p-5 max-w-2xl space-y-3 shadow-2xs">
                      <div className="text-[11px] font-mono text-emerald-800 font-semibold">{msg.badge}</div>
                      <p className="text-sm text-stone-800 leading-relaxed">{msg.answer}</p>
                      {msg.quotes && msg.quotes.length > 0 && (
                        <div className="space-y-1.5 pt-2 border-t border-stone-100">
                          {msg.quotes.map((q, qi) => (
                            <div key={qi} className="text-xs italic text-stone-600 bg-stone-50 px-3 py-2 rounded-lg">
                              "{q.text}" <span className="not-italic font-mono text-[10px] text-stone-400">({q.id})</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {msg.tags && (
                        <pre className="bg-stone-900 text-emerald-300 rounded-xl p-3 text-[11px] overflow-x-auto">
                          {JSON.stringify(msg.tags, null, 2)}
                        </pre>
                      )}
                    </div>
                  )
                )}
                {isThinking && (
                  <div className="text-xs font-mono text-emerald-800 animate-pulse">
                    Running bilingual synthesis on gemini-3.8-flash...
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {eightPresetQuestions.map((pq) => (
                <button
                  key={pq.num}
                  onClick={() => handleAskQuestion(pq.question)}
                  className="flex items-start gap-2.5 text-left bg-white hover:bg-emerald-50/60 border border-stone-200 hover:border-emerald-400 rounded-xl p-3 transition cursor-pointer"
                >
                  <span className="h-5 w-5 rounded bg-emerald-100 text-emerald-900 font-mono font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    Q{pq.num}
                  </span>
                  <span className="text-xs font-medium text-stone-800 leading-snug">{pq.question}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-white border border-stone-300 rounded-xl p-2 shadow-xs">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAskQuestion(chatInput)}
                placeholder="Ask in English or Hinglish, or paste a Hinglish review to classify..."
                className="flex-1 text-sm px-3 py-2 bg-transparent focus:outline-none text-stone-900"
              />
              <button
                onClick={() => handleAskQuestion(chatInput)}
                disabled={isThinking}
                className="p-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* JSON Record Modal */}
      {selectedRecord && (
        <div
          onClick={() => setSelectedRecord(null)}
          className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-stone-900">
                <FileJson className="w-4 h-4 text-emerald-800" /> Record {selectedRecord.id} (PII Anonymized)
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <pre className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-xs text-stone-800 overflow-x-auto max-h-96">
              {JSON.stringify(selectedRecord, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
