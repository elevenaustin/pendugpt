/**
 * PenduGPT — GTA 6 Clipping Guide Configuration
 *
 * VIDEO LINKS (Google Drive):
 * Paste your Google Drive share link (e.g. "https://drive.google.com/file/d/FILE_ID/view")
 * or file ID into `driveUrl` for each part below.
 * When `driveUrl` is blank, the local fallback MP4 plays so previews work offline.
 */
window.SITE_CONFIG = {
  brand: {
    first: "Pendu",
    second: "GPT",
    fullName: "PenduGPT",
    copyrightOwner: "PenduGPT",
    domainLabel: "pendugpt.com",
    domainUrl: "https://pendugpt.com",
    logoImg: "assets/pendugpt-logo.jpg",
    supportWhatsapp: "917717526430",
    supportWhatsappDisplay: "+91 77175 26430",
    whatsappHref:
      "https://wa.me/917717526430?text=Hi%20PenduGPT%2C%20I%20have%20a%20question%20about%20the%20GTA%206%20Clipping%20Guide",
  },

  razorpay: {
    keyId: "rzp_live_TjWspxG8PkRKlr",
    amountPaise: 49900, // ₹499 one-time
    currency: "INR",
    priceDisplay: "₹499",
    strikePriceDisplay: "₹2,000",
    name: "PenduGPT",
    description: "GTA 6 Clipping Guide — One-Time Fee (No Paid AI Tools After This)",
  },

  meta: {
    title: "GTA 6 Clipping Guide — PenduGPT",
    description:
      "Watch Part 01 free with your name & mobile number and learn the complete 6-part GTA 6 clipping system using 100% free AI tools.",
  },

  hero: {
    badge: "FREE PART 01 CLASS · FULL 6-PART GUIDE",
    headlinePrefix: "Master ",
    headlineHighlight: "GTA 6 clipping",
    headlineSuffix: " with free AI tools.",
    lead:
      "Enter your name and mobile number to watch Part 01 (Introduction) free right now. Your progress saves automatically so you always pick up where you left off.",
    points: [
      "Part 01 (Introduction) is free — just enter your name & mobile",
      "Auto-saved progress so you always resume where you left off",
      "Full 6-part workflow (Setup, Method A, B & Free AI) — ₹0 AI tools",
    ],
    meta: {
      duration: "Part 01 Free · 6 modules",
      guarantee: "Auto-saved progress",
      studentsCount: "1,048+",
      studentsLabel: "creators",
    },
    thumbPoster: "assets/gta6-thumbnail.jpg",
    thumbDuration: "6 PARTS",
  },

  stats: [
    { value: "Part 01", label: "free class after quick form" },
    { value: "6 Parts", label: "complete GTA 6 video guide" },
    { value: "2 Methods", label: "Method A & Method B covered" },
    { value: "₹0/mo", label: "for AI clipping tools" },
  ],

  curriculum: {
    pill: "FULL GUIDE CONTENT",
    heading: "Everything inside the 6-part guide",
    subtext:
      "Start with Part 01 (Introduction) free, then continue through Clipping Tool Setup, Method A (Parts 1 & 2), Method B, and Free AI Tools.",
    ctaLabel: "Watch Part 01 — Free",
    freeClassExpectedSec: 21, // Used if Part 01 uses a cross-origin Google Drive iframe
    steps: [
      {
        part: "Part 01",
        file: "Part - 01 (Introduction) .mp4",
        title: "Introduction",
        desc: "Overview of the GTA 6 clipping workflow, channel structure, and how to earn using free AI tools.",
        isFree: true,
        youtubeId: "q1kHVPHUshI",
        driveUrl: "",
        fallbackVideo: "assets/gta6-clipping-guide-16x9.mp4",
        startAt: 0,
      },
      {
        part: "Part 02",
        file: "Part - 02 (Clipping Tool Setup).mp4",
        title: "Clipping Tool Setup",
        desc: "Step-by-step installation and configuration of your clipping environment on PC or mobile.",
        isFree: false,
        driveUrl: "",
        fallbackVideo: "assets/gta6-clipping-guide-16x9.mp4",
        startAt: 0,
      },
      {
        part: "Part 03",
        file: "Part - 03 (Method A Part 1).mp4",
        title: "Method A — Part 1",
        desc: "Sourcing high-retention GTA 6 moments, framing 9:16 vertical cuts, and structuring viral hooks.",
        isFree: false,
        driveUrl: "",
        fallbackVideo: "assets/gta6-clipping-guide-16x9.mp4",
        startAt: 0,
      },
      {
        part: "Part 04",
        file: "Part - 04 (Method A Part -2).mp4",
        title: "Method A — Part 2",
        desc: "Finishing edits, dynamic captions, pacing tweaks, and exporting crisp clips ready for Shorts & Reels.",
        isFree: false,
        driveUrl: "",
        fallbackVideo: "assets/gta6-clipping-guide-16x9.mp4",
        startAt: 0,
      },
      {
        part: "Part 05",
        file: "Part - 05 (Method B) .mp4",
        title: "Method B",
        desc: "Alternative fast-turnaround clipping workflow designed for speed, volume, and consistent daily uploads.",
        isFree: false,
        driveUrl: "",
        fallbackVideo: "assets/gta6-clipping-guide-16x9.mp4",
        startAt: 0,
      },
      {
        part: "Part 06",
        file: "Part - 06 (How to use Ai tools for free) .mp4",
        title: "How to use AI tools for free",
        desc: "Exact stack and tricks to run AI clipping, auto-captions, and scripts for ₹0/month with zero paid subscriptions.",
        isFree: false,
        driveUrl: "",
        fallbackVideo: "assets/gta6-clipping-guide-16x9.mp4",
        startAt: 0,
        isGoal: true,
        goalBadge: "🎯 Free AI Stack",
      },
    ],
  },

  reviews: {
    pill: "CREATOR REVIEWS",
    heading: "Built for creators, trusted by students",
    subtext: "Creators who switched from expensive monthly AI subscriptions to the PenduGPT GTA 6 clipping workflow.",
    items: [
      {
        name: "Harjot Singh",
        role: "Ludhiana · YouTube Shorts Creator",
        avatar: "assets/student-3.jpg",
        quote:
          "I used to pay ₹2,400/month for an AI clipper before this. Following the Part 02 & Part 06 setup helped me switch to free tools in one evening and save every rupee.",
      },
      {
        name: "Simranpreet Kaur",
        role: "Amritsar · Instagram Reels Editor",
        avatar: "assets/student-1.jpg",
        quote:
          "Method A and Method B are broken down so clearly without confusing jargon. I made my first 4 GTA 6 Reels on my regular laptop with zero paid tools.",
      },
      {
        name: "Gurpreet Singh",
        role: "Jalandhar · Gaming Clip Channel",
        avatar: "assets/student-2.jpg",
        quote:
          "Part 06 alone saved me thousands every month. My retention jumped and I didn't spend anything on CapCut Pro or ChatGPT Plus.",
      },
      {
        name: "Navjot Kaur",
        role: "Patiala · Short-Form Creator",
        avatar: "assets/student-4.jpg",
        quote:
          "Super clean step-by-step system. Having both Method A and Method B made it easy to stay consistent with GTA 6 Shorts every single day.",
      },
    ],
  },

  teacher: {
    pill: "YOUR BRAND · PENDUGPT",
    name: "PenduGPT",
    bio: "We teach creators how to clip, edit, and scale GTA 6 short-form channels using 100% free AI tools — skipping ₹6,850+/month in recurring software bills.",
  },

  faq: {
    pill: "QUESTIONS",
    heading: "Frequently asked",
    bottomPrompt: "Still have a question?",
    bottomLinkLabel: "WhatsApp +91 77175 26430",
    items: [
      {
        q: "How do I watch the free Part 01 class?",
        a: "Enter your Name and Mobile Number in the form at the top and click Watch Free Class. Part 01 opens immediately and saves your progress automatically.",
        open: true,
      },
      {
        q: "How do I unlock the next classes (Parts 02 to 06)?",
        a: "Watch Part 01 first to unlock access to Parts 02–06 (Clipping Tool Setup, Method A, Method B, and the ₹0 Free AI Tools stack).",
      },
      {
        q: "Will my video progress be saved if I close the browser?",
        a: "Yes. Your active lesson and timestamp are saved to your mobile number automatically so you can resume right where you left off.",
      },
      {
        q: "Are the AI tools inside the guide actually free?",
        a: "Yes. Every workflow uses ₹0/month free AI tools — no paid AI tools or monthly subscriptions needed.",
      },
    ],
  },

  bottomCta: {
    heading: "Start Part 01 free right now.",
    subtext: "Enter your name and mobile number to watch the intro class free and save your progress automatically.",
    ctaLabel: "Watch Part 01 Free",
  },

  player: {
    posterSrc: "assets/gta6-thumbnail.jpg",
    title: "PenduGPT — GTA 6 Clipping Guide (6 Parts)",
    offerTitle: "Unlock All Remaining Classes — ₹499 One-Time",
    offerSubtitle:
      "One-time fee (slashed from ₹2,000) to unlock Parts 02–06 instantly. No paid AI tools or any extra payment after this — 100% free AI stack forever.",
    offerCta: "Pay ₹499 One-Time with Razorpay",
  },
};
