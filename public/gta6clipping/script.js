/**
 * PenduClipper — Language Gate/Switcher, Animated Workflow, Student Reviews & ₹499 Join Checkout
 */

const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_workflow: "Workflow",
    nav_included: "Included",
    nav_reviews: "Reviews",
    nav_stack: "Free Stack",
    nav_pricing: "Pricing",
    nav_cta: "Join Now — ₹499",

    hero_eyebrow: "ZERO PAID AI TOOLS",
    hero_title: '<span class="title-line">GTA 6 Clipping Guide</span><span class="title-line"><em class="serif-italic">in Punjabi.</em></span>',
    hero_subtitle: "Learn step-by-step how to turn long GTA 6 YouTube videos into viral Shorts & Reels using 100% free AI tools—no monthly subscriptions.",
    hero_cta_primary: "Join Now — ₹499",
    hero_cta_secondary: "What’s Included",
    hero_price_now: "₹499 one-time payment",
    hero_price_access: "• Lifetime access",
    tools_label: "Built around 100% free creator & AI tools",

    wf_eyebrow: "COMPLETE WORKFLOW",
    wf_heading: 'A complete workflow to clip <em class="serif-italic">GTA 6</em> without paying monthly <em class="serif-italic">AI bills.</em>',
    s1_pill: "Step 01",
    s1_chip: "Copy",
    s1_meta: "Long GTA 6 YouTube Link Copied ✓",
    s1_title: "Copy a GTA 6 Long Video Link",
    s1_desc: "Pick any trending GTA 6 trailer, breakdown, or creator livestream on YouTube and copy its long video URL in one click.",

    s2_pill: "Step 02",
    s2_stream: "Making viral Shorts with ₹0 AI tools...",
    s2_r1: "Whisper + Gemini Viral Hooks",
    s2_free: "Free",
    s2_r2: "Auto-SRT + 9:16 Viral Short",
    s2_ready: "Ready",
    s2_title: "Use the Free Clipping Tool to Make Viral Shorts",
    s2_desc: "Use the free AI tools taught in the guide to auto-find viral moments, add animated SRT captions, and export 9:16 Shorts.",

    s3_pill: "Step 03",
    s3_title: "Upload the Clips and Earn Money",
    s3_desc: "Upload consistently on YouTube Shorts & Reels to earn USD payouts—even $100 equals ₹8,500+ INR with ₹0 spent on AI tools.",

    inc_eyebrow: "WHAT’S INCLUDED",
    inc_heading: 'Everything inside the<br /><em class="serif-italic">full ₹499 guide.</em>',
    inc1_t: "Full Punjabi Video Walkthroughs",
    inc1_d: "Clear step-by-step screen recordings in Punjabi showing every click from downloading free tools to exporting your first Short.",
    inc2_t: "Free Whisper & Gemini Hook Finder",
    inc2_d: "Exact setup to transcribe long GTA 6 streams locally for ₹0 and pull viral clip timestamps in minutes—no OpusClip needed.",
    inc3_t: "9:16 Retention Editing & SRT Captions",
    inc3_d: "Free DaVinci Resolve & CapCut workflow for punch-in zooms, dynamic pop-in subtitles, and crisp audio without paid plugins.",
    inc4_t: "50+ Copy-Paste GTA 6 Prompts",
    inc4_d: "Ready-to-use free AI prompts for 0.5-second scroll-stopper hooks, lore breakdowns, and clickable Shorts titles.",
    inc5_t: "Copyright & Monetization Checklist",
    inc5_d: "Practical transformation rules so your GTA 6 clips stay eligible for YouTube Shorts & Reels payouts without reused-content flags.",
    inc6_t: "Lifetime GTA 6 Launch Updates",
    inc6_d: "Free access to every future prompt pack and workflow update whenever Trailer 2 or GTA 6 launch footage drops.",

    rev_eyebrow: "PUNJABI STUDENT REVIEWS",
    rev_heading: 'Built for Punjabi creators,<br /><em class="serif-italic">trusted by students.</em>',
    rev1_q: "“I used to pay ₹2,400/month for an AI clipper before this. Watching the Punjabi walkthroughs helped me switch to free Whisper + CapCut in one evening and save every rupee.”",
    rev1_r: "Ludhiana • YouTube Shorts Creator",
    rev2_q: "“Everything is explained in simple Punjabi without confusing English jargon. I made my first 4 GTA 6 Reels from one trailer on my regular laptop with zero paid tools.”",
    rev2_r: "Amritsar • Instagram Reels Editor",
    rev3_q: "“The free SRT caption trick and hook prompts alone are worth way more than ₹499. My retention jumped and I didn’t spend anything on CapCut Pro or ChatGPT Plus.”",
    rev3_r: "Jalandhar • Gaming Clip Channel",
    rev4_q: "“Best ₹499 investment. The copyright-safe checklist gave me confidence to start posting GTA 6 breakdowns in Punjabi and English without worrying about reused-content flags.”",
    rev4_r: "Patiala • Short-Form Creator",

    st_eyebrow: "FREE TOOL STACK",
    st_heading: 'Skip the monthly<br /><em class="serif-italic">software bills.</em>',
    st_c1: "Task",
    st_c2: "Monthly Expense (Without Guide)",
    st_c3: "Free Tool Inside Guide",
    st_c4: "Your Cost",
    st_r1_t: "Finding Viral Clips",
    st_r1_f: "Whisper Local + Free Prompt",
    st_save_cell: "₹0 • Save ₹2,400",
    st_r2_t: "Hooks & Titles",
    st_r2_f: "Gemini Free Workflow",
    st_save_cell2: "₹0 • Save ₹1,750",
    st_r3_t: "Dynamic Captions",
    st_r3_f: "Free SRT + DaVinci / CapCut",
    st_save_cell3: "₹0 • Save ₹900",
    st_r4_t: "Voice & Audio",
    st_r4_f: "Edge TTS + Audacity",
    st_save_cell4: "₹0 • Save ₹1,800",
    st_sum_l: "Paid Tools Expense: ₹6,850+/month (₹82,200/year wasted)",
    st_sum_r: "You Save ₹6,850+/month — Pay ₹0/mo Forever",

    pr_eyebrow: "PRICING",
    pr_heading: 'Pay once.<br /><em class="serif-italic">Keep forever.</em>',
    pr_left_badge: "Paid AI Subscriptions",
    pr_burn_tag: "Recurring Burn",
    pr_left_period: "/every month",
    pr_l1: "₹82,200+ spent every year on AI tools",
    pr_l2: "Strict monthly export credit limits",
    pr_l3: "Paywalled captions & AI voices",
    pr_l4: "No Punjabi GTA 6 workflow",
    pr_burn_note: "Why burn ₹6,850/month before your channel even pays out?",
    pr_right_badge: "Full Punjabi Guide",
    pr_save: "Save ₹1,501 (75% OFF)",
    pr_one_time: "one-time payment",
    pr_r1: "Complete GTA 6 Guide in Punjabi + English",
    pr_r2: "100% Free AI Tool Stack (₹0/month forever)",
    pr_r3: "50+ Copy-Paste Viral Hook Prompts",
    pr_r4: "Free SRT Caption & Monetization Checklist",
    pr_r5: "Lifetime Updates + 7-Day Money-Back Guarantee",
    pr_save_note: "Pay ₹499 once today • Save ₹6,850+/month on AI tools",
    pr_cta: "Join Now — ₹499",
    pr_trust: "UPI • GPay • PhonePe • Cards • Instant Delivery",
    pr_q: "Questions before joining?",
    pr_email: "Email Support",

    faq_heading: 'Frequently Asked <em class="serif-italic">Questions.</em>',
    faq1_q: "Are the AI tools in the guide actually free?",
    faq1_a: "Yes. Every tool covered—local Whisper, Gemini free tier, DaVinci Resolve, CapCut free tier, OBS, Audacity, and Edge TTS—works at ₹0/month with no paid subscriptions or API billing.",
    faq2_q: "What do I get right after paying ₹499 once?",
    faq2_a: "You get instant lifetime access to the Punjabi video walkthroughs, complete PDF playbook, free AI tool setup, 50+ viral hook prompts, SRT caption templates, and the monetization checklist—with zero monthly charges.",
    faq3_q: "Does this work on a regular laptop or phone?",
    faq3_a: "Yes. The guide includes both a Windows/Mac workflow and a lightweight browser + mobile workflow so you don’t need an expensive PC.",
    faq4_q: "Will the guide be updated as GTA 6 launches?",
    faq4_a: "Yes. Your ₹499 one-time payment includes all future updates when new trailers, gameplay footage, and GTA 6 launch updates drop.",
    faq5_q: "What is your refund policy?",
    faq5_a: "If you go through the guide and it doesn’t give you a working ₹0 AI clipping setup, email support within 7 days for a full ₹499 refund.",

    ft_heading: 'Start clipping GTA 6 <em class="serif-italic">for ₹0/mo.</em>',
    ft_sub: "Join now at the ₹499 one-time price (slashed from ₹2,000) and build your GTA 6 Shorts & Reels engine without paying monthly AI bills.",
    ft_card_eyebrow: "ONE-TIME ACCESS",
    ft_l1: "Punjabi Video Walkthroughs + Guide",
    ft_l2: "100% Free AI Tool Stack (₹0/mo)",
    ft_l3: "50+ Viral Hook Prompts & SRT Guide",
    ft_l4: "Lifetime Updates Included",
    ft_buy: "Join Now — ₹499",
    ft_guarantee: "7-Day Money-Back Guarantee • Instant Delivery",

    sub_refund: "Refund Policy",
    sub_support: "Support",
    sub_terms: "Terms",
    sub_privacy: "Privacy",
    sub_disclaimer: "Independent creator guide. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.",

    co_eyebrow: "ONE-TIME CHECKOUT",
    co_title: "GTA 6 Clipping Guide in Punjabi",
    co_item: "Full Punjabi Guide + ₹0 AI Stack",
    co_sub: "Lifetime Access • Zero Monthly Fees",
    co_name_label: "Name",
    co_email_label: "Delivery Email",
    co_pay_label: "Payment Method",
    co_submit: "Join Now — Pay ₹499",
    co_err: "Please enter your name and a valid delivery email address.",
  },

  pa: {
    nav_home: "ਹੋਮ",
    nav_workflow: "ਤਰੀਕਾ",
    nav_included: "ਕੀ ਮਿਲੇਗਾ",
    nav_reviews: "ਰਿਵਿਊ",
    nav_stack: "ਮੁਫ਼ਤ ਟੂਲ",
    nav_pricing: "ਕੀਮਤ",
    nav_cta: "ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ — ₹499",

    hero_eyebrow: "ਬਿਨਾਂ ਪੈਸੇ AI ਟੂਲਜ਼",
    hero_title: '<span class="title-line">GTA 6 ਕਲਿੱਪਿੰਗ ਗਾਈਡ</span><span class="title-line"><em class="serif-italic">ਪੰਜਾਬੀ ਵਿੱਚ।</em></span>',
    hero_subtitle: "ਸਿੱਖੋ ਕਿ ਲੰਬੇ GTA 6 YouTube ਵੀਡੀਓਜ਼ ਤੋਂ 100% ਮੁਫ਼ਤ AI ਟੂਲਜ਼ ਨਾਲ ਵਾਇਰਲ Shorts ਤੇ Reels ਕਿਵੇਂ ਬਣਾਉਣੇ ਹਨ — ਕੋਈ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਨਹੀਂ।",
    hero_cta_primary: "ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ — ₹499",
    hero_cta_secondary: "ਗਾਈਡ ਵਿੱਚ ਕੀ ਹੈ",
    hero_price_now: "₹499 ਇੱਕ ਵਾਰ ਭੁਗਤਾਨ",
    hero_price_access: "• ਲਾਈਫ਼ਟਾਈਮ ਐਕਸੈਸ",
    tools_label: "100% ਮੁਫ਼ਤ ਕ੍ਰਿਏਟਰ ਅਤੇ AI ਟੂਲਜ਼ ’ਤੇ ਆਧਾਰਿਤ",

    wf_eyebrow: "ਪੂਰਾ ਵਰਕਫ਼ਲੋ",
    wf_heading: '<em class="serif-italic">GTA 6</em> ਕਲਿੱਪ ਕਰਨ ਦਾ ਪੂਰਾ ਸਿਸਟਮ, ਬਿਨਾਂ ਮਹੀਨਾਵਾਰ <em class="serif-italic">AI ਬਿੱਲਾਂ ਦੇ।</em>',
    s1_pill: "ਕਦਮ 01",
    s1_chip: "ਕਾਪੀ",
    s1_meta: "ਲੰਬਾ GTA 6 YouTube ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ ✓",
    s1_title: "ਲੰਬੇ GTA 6 ਵੀਡੀਓ ਦਾ ਲਿੰਕ ਕਾਪੀ ਕਰੋ",
    s1_desc: "YouTube ਤੋਂ ਕੋਈ ਵੀ ਟ੍ਰੈਂਡਿੰਗ GTA 6 ਟ੍ਰੇਲਰ, ਬ੍ਰੇਕਡਾਊਨ ਜਾਂ ਲਾਈਵ ਸਟ੍ਰੀਮ ਚੁਣੋ ਅਤੇ ਉਸ ਦਾ ਲਿੰਕ ਕਾਪੀ ਕਰੋ।",

    s2_pill: "ਕਦਮ 02",
    s2_stream: "₹0 AI ਟੂਲਜ਼ ਨਾਲ ਵਾਇਰਲ Shorts ਬਣ ਰਹੇ ਹਨ...",
    s2_r1: "Whisper + Gemini ਵਾਇਰਲ ਹੁੱਕਸ",
    s2_free: "ਮੁਫ਼ਤ",
    s2_r2: "ਆਟੋ-SRT + 9:16 ਵਾਇਰਲ Short",
    s2_ready: "ਤਿਆਰ",
    s2_title: "ਮੁਫ਼ਤ ਕਲਿੱਪਿੰਗ ਟੂਲ ਨਾਲ ਵਾਇਰਲ Shorts ਬਣਾਓ",
    s2_desc: "ਗਾਈਡ ਵਿੱਚ ਸਿਖਾਏ ਮੁਫ਼ਤ AI ਟੂਲਜ਼ ਵਰਤ ਕੇ ਵਾਇਰਲ ਹਿੱਸੇ ਲੱਭੋ, ਡਾਇਨਾਮਿਕ SRT ਕੈਪਸ਼ਨ ਲਗਾਓ ਤੇ 9:16 Shorts ਐਕਸਪੋਰਟ ਕਰੋ।",

    s3_pill: "ਕਦਮ 03",
    s3_title: "ਕਲਿੱਪ ਅਪਲੋਡ ਕਰੋ ਅਤੇ ਪੈਸੇ ਕਮਾਓ",
    s3_desc: "YouTube Shorts ਤੇ Reels ’ਤੇ ਰੋਜ਼ ਕਲਿੱਪ ਅਪਲੋਡ ਕਰਕੇ USD ਵਿੱਚ ਕਮਾਈ ਕਰੋ — ਪਹਿਲੇ $100 ਵੀ ₹8,500+ INR ਬਣਦੇ ਹਨ।",

    inc_eyebrow: "ਗਾਈਡ ਵਿੱਚ ਕੀ ਮਿਲੇਗਾ",
    inc_heading: 'ਪੂਰੀ ₹499 ਗਾਈਡ ਵਿੱਚ<br /><em class="serif-italic">ਸ਼ਾਮਲ ਸਭ ਕੁਝ।</em>',
    inc1_t: "ਪੰਜਾਬੀ ਵਿੱਚ ਪੂਰੇ ਵੀਡੀਓ ਵਾਕਥਰੂ",
    inc1_d: "ਮੁਫ਼ਤ ਟੂਲ ਡਾਊਨਲੋਡ ਕਰਨ ਤੋਂ ਲੈ ਕੇ ਪਹਿਲਾ Short ਐਕਸਪੋਰਟ ਕਰਨ ਤੱਕ ਪੰਜਾਬੀ ਵਿੱਚ ਆਸਾਨ ਸਕ੍ਰੀਨ-ਰਿਕਾਰਡਿੰਗ ਗਾਈਡ।",
    inc2_t: "ਮੁਫ਼ਤ Whisper ਤੇ Gemini ਹੁੱਕ ਫ਼ਾਈਂਡਰ",
    inc2_d: "₹0 ਵਿੱਚ ਲੰਬੇ GTA 6 ਵੀਡੀਓ ਟ੍ਰਾਂਸਕ੍ਰਾਈਬ ਕਰਕੇ ਮਿੰਟਾਂ ਵਿੱਚ ਵਾਇਰਲ ਟਾਈਮਸਟੈਂਪ ਕੱਢਣ ਦਾ ਪੂਰਾ ਸੈੱਟਅੱਪ।",
    inc3_t: "9:16 ਰਿਟੈਂਸ਼ਨ ਐਡਿਟਿੰਗ ਤੇ SRT ਕੈਪਸ਼ਨ",
    inc3_d: "ਬਿਨਾਂ CapCut Pro ਜਾਂ ਪੇਡ ਪਲੱਗਇਨ ਦੇ ਪੰਚ-ਜ਼ੂਮ, ਡਾਇਨਾਮਿਕ ਸਬਟਾਈਟਲ ਅਤੇ ਸਾਫ਼ ਆਡੀਓ ਸੈੱਟਅੱਪ।",
    inc4_t: "50+ ਕਾਪੀ-ਪੇਸਟ GTA 6 ਪ੍ਰੋਂਪਟ",
    inc4_d: "0.5-ਸਕਿੰਟ ਸਕ੍ਰੌਲ-ਸਟੌਪਰ ਹੁੱਕਸ, ਕਹਾਣੀ ਬ੍ਰੇਕਡਾਊਨ ਤੇ ਕਲਿੱਕ ਹੋਣ ਵਾਲੇ ਟਾਈਟਲਾਂ ਲਈ ਤਿਆਰ ਪ੍ਰੋਂਪਟ।",
    inc5_t: "ਕਾਪੀਰਾਈਟ ਤੇ ਮੋਨੇਟਾਈਜ਼ੇਸ਼ਨ ਚੈੱਕਲਿਸਟ",
    inc5_d: "Reused-content ਤੋਂ ਬਚ ਕੇ YouTube Shorts ਤੇ Reels ਤੋਂ ਸੁਰੱਖਿਅਤ ਕਮਾਈ ਕਰਨ ਦੇ ਨਿਯਮ।",
    inc6_t: "ਲਾਈਫ਼ਟਾਈਮ GTA 6 ਲਾਂਚ ਅਪਡੇਟਸ",
    inc6_d: "Trailer 2 ਜਾਂ GTA 6 ਲਾਂਚ ’ਤੇ ਆਉਣ ਵਾਲੇ ਹਰ ਨਵੇਂ ਪ੍ਰੋਂਪਟ ਪੈਕ ਤੇ ਵਰਕਫ਼ਲੋ ਦਾ ਮੁਫ਼ਤ ਅਪਡੇਟ।",

    rev_eyebrow: "ਪੰਜਾਬੀ ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਰਿਵਿਊ",
    rev_heading: 'ਪੰਜਾਬੀ ਕ੍ਰਿਏਟਰਾਂ ਲਈ ਬਣਾਈ,<br /><em class="serif-italic">ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਭਰੋਸਾ।</em>',
    rev1_q: "“ਪਹਿਲਾਂ ਮੈਂ AI ਕਲਿੱਪਰ ਲਈ ₹2,400/ਮਹੀਨਾ ਭਰਦਾ ਸੀ। ਪੰਜਾਬੀ ਵੀਡੀਓ ਗਾਈਡ ਦੇਖ ਕੇ ਇੱਕੋ ਸ਼ਾਮ ਵਿੱਚ ਮੁਫ਼ਤ Whisper + CapCut ’ਤੇ ਸ਼ਿਫ਼ਟ ਹੋ ਗਿਆ।”",
    rev1_r: "ਲੁਧਿਆਣਾ • YouTube Shorts ਕ੍ਰਿਏਟਰ",
    rev2_q: "“ਹਰ ਗੱਲ ਬਹੁਤ ਸੌਖੀ ਪੰਜਾਬੀ ਵਿੱਚ ਸਮਝਾਈ ਹੈ। ਮੈਂ ਆਪਣੇ ਆਮ ਲੈਪਟਾਪ ’ਤੇ ਬਿਨਾਂ ਕੋਈ ਪੈਸੇ ਖ਼ਰਚੇ ਇੱਕ ਟ੍ਰੇਲਰ ਤੋਂ 4 GTA 6 Reels ਬਣਾ ਲਈਆਂ।”",
    rev2_r: "ਅੰਮ੍ਰਿਤਸਰ • Instagram Reels ਐਡਿਟਰ",
    rev3_q: "“ਸਿਰਫ਼ ਮੁਫ਼ਤ SRT ਕੈਪਸ਼ਨ ਵਾਲੀ ਟ੍ਰਿਕ ਤੇ ਹੁੱਕ ਪ੍ਰੋਂਪਟ ਹੀ ₹499 ਤੋਂ ਕਿਤੇ ਵੱਧ ਕੀਮਤੀ ਹਨ। ਮੇਰੀ ਰਿਟੈਂਸ਼ਨ ਵੱਧ ਗਈ ਤੇ CapCut Pro ਨਹੀਂ ਲੈਣਾ ਪਿਆ।”",
    rev3_r: "ਜਲੰਧਰ • ਗੇਮਿੰਗ ਕਲਿੱਪ ਚੈਨਲ",
    rev4_q: "“₹499 ਦੀ ਸਭ ਤੋਂ ਵਧੀਆ ਇਨਵੈਸਟਮੈਂਟ। ਕਾਪੀਰਾਈਟ ਚੈੱਕਲਿਸਟ ਨਾਲ ਬਿਨਾਂ ਡਰੇ GTA 6 ਕਲਿੱਪ ਪੋਸਟ ਕਰਨ ਦਾ ਭਰੋਸਾ ਮਿਲਿਆ।”",
    rev4_r: "ਪਟਿਆਲਾ • ਸ਼ਾਰਟ-ਫ਼ਾਰਮ ਕ੍ਰਿਏਟਰ",

    st_eyebrow: "ਮੁਫ਼ਤ ਟੂਲ ਸਟੈਕ",
    st_heading: 'ਮਹੀਨਾਵਾਰ ਸੌਫ਼ਟਵੇਅਰ<br /><em class="serif-italic">ਬਿੱਲ ਬੰਦ ਕਰੋ।</em>',
    st_c1: "ਕੰਮ",
    st_c2: "ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ (ਗਾਈਡ ਤੋਂ ਬਿਨਾਂ)",
    st_c3: "ਗਾਈਡ ਵਿੱਚ ਮੁਫ਼ਤ ਟੂਲ",
    st_c4: "ਤੁਹਾਡਾ ਖ਼ਰਚ",
    st_r1_t: "ਵਾਇਰਲ ਕਲਿੱਪ ਲੱਭਣਾ",
    st_r1_f: "Whisper ਲੋਕਲ + ਮੁਫ਼ਤ ਪ੍ਰੋਂਪਟ",
    st_save_cell: "₹0 • ₹2,400 ਬਚਤ",
    st_r2_t: "ਹੁੱਕਸ ਤੇ ਟਾਈਟਲ",
    st_r2_f: "Gemini ਮੁਫ਼ਤ ਵਰਕਫ਼ਲੋ",
    st_save_cell2: "₹0 • ₹1,750 ਬਚਤ",
    st_r3_t: "ਡਾਇਨਾਮਿਕ ਕੈਪਸ਼ਨ",
    st_r3_f: "ਮੁਫ਼ਤ SRT + DaVinci / CapCut",
    st_save_cell3: "₹0 • ₹900 ਬਚਤ",
    st_r4_t: "ਵੌਇਸ ਤੇ ਆਡੀਓ",
    st_r4_f: "Edge TTS + Audacity",
    st_save_cell4: "₹0 • ₹1,800 ਬਚਤ",
    st_sum_l: "ਪੇਡ ਟੂਲਜ਼ ਖ਼ਰਚ: ₹6,850+/ਮਹੀਨਾ (₹82,200/ਸਾਲ ਬਰਬਾਦ)",
    st_sum_r: "ਤੁਹਾਡੀ ਬਚਤ ₹6,850+/ਮਹੀਨਾ — ਹਮੇਸ਼ਾ ਲਈ ₹0/ਮਹੀਨਾ",

    pr_eyebrow: "ਕੀਮਤ",
    pr_heading: 'ਇੱਕ ਵਾਰ ਭਰੋ।<br /><em class="serif-italic">ਹਮੇਸ਼ਾ ਲਈ ਰੱਖੋ।</em>',
    pr_left_badge: "ਪੇਡ AI ਸਬਸਕ੍ਰਿਪਸ਼ਨ",
    pr_burn_tag: "ਹਰ ਮਹੀਨੇ ਖ਼ਰਚ",
    pr_left_period: "/ਹਰ ਮਹੀਨੇ",
    pr_l1: "ਹਰ ਸਾਲ AI ਟੂਲਜ਼ ’ਤੇ ₹82,200+ ਖ਼ਰਚ",
    pr_l2: "ਐਕਸਪੋਰਟ ਉੱਤੇ ਮਹੀਨਾਵਾਰ ਲਿਮਿਟ",
    pr_l3: "ਕੈਪਸ਼ਨ ਤੇ ਵੌਇਸ ਲਈ ਵਾਧੂ ਪੈਸੇ",
    pr_l4: "ਕੋਈ ਪੰਜਾਬੀ GTA 6 ਗਾਈਡ ਨਹੀਂ",
    pr_burn_note: "ਚੈਨਲ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਮਹੀਨੇ ₹6,850 ਕਿਉਂ ਖਰਚਣੇ?",
    pr_right_badge: "ਪੂਰੀ ਪੰਜਾਬੀ ਗਾਈਡ",
    pr_save: "₹1,501 ਬਚਾਓ (75% ਛੋਟ)",
    pr_one_time: "ਇੱਕ ਵਾਰ ਭੁਗਤਾਨ",
    pr_r1: "ਪੰਜਾਬੀ + ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਪੂਰੀ GTA 6 ਗਾਈਡ",
    pr_r2: "100% ਮੁਫ਼ਤ AI ਟੂਲ ਸਟੈਕ (ਹਮੇਸ਼ਾ ₹0/ਮਹੀਨਾ)",
    pr_r3: "50+ ਕਾਪੀ-ਪੇਸਟ ਵਾਇਰਲ ਹੁੱਕ ਪ੍ਰੋਂਪਟ",
    pr_r4: "ਮੁਫ਼ਤ SRT ਕੈਪਸ਼ਨ ਤੇ ਮੋਨੇਟਾਈਜ਼ੇਸ਼ਨ ਚੈੱਕਲਿਸਟ",
    pr_r5: "ਲਾਈਫ਼ਟਾਈਮ ਅਪਡੇਟ + 7-ਦਿਨ ਮਨੀ-ਬੈਕ ਗਾਰੰਟੀ",
    pr_save_note: "ਅੱਜ ਸਿਰਫ਼ ₹499 ਇੱਕ ਵਾਰ ਭਰੋ • ਹਰ ਮਹੀਨੇ ₹6,850+ ਬਚਾਓ",
    pr_cta: "ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ — ₹499",
    pr_trust: "UPI • GPay • PhonePe • ਕਾਰਡ • ਤੁਰੰਤ ਡਿਲੀਵਰੀ",
    pr_q: "ਸ਼ਾਮਲ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਸਵਾਲ?",
    pr_email: "ਸਪੋਰਟ ਨੂੰ ਈਮੇਲ ਕਰੋ",

    faq_heading: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ <em class="serif-italic">ਸਵਾਲ।</em>',
    faq1_q: "ਕੀ ਗਾਈਡ ਵਿੱਚ ਦੱਸੇ ਸਾਰੇ AI ਟੂਲ ਵਾਕਈ ਮੁਫ਼ਤ ਹਨ?",
    faq1_a: "ਹਾਂ। ਲੋਕਲ Whisper, Gemini ਮੁਫ਼ਤ ਟੀਅਰ, DaVinci Resolve, CapCut ਫ੍ਰੀ, OBS, Audacity ਅਤੇ Edge TTS — ਸਾਰੇ ₹0/ਮਹੀਨੇ ਵਿੱਚ ਬਿਨਾਂ ਕਿਸੇ ਪੇਡ ਪਲਾਨ ਦੇ ਚੱਲਦੇ ਹਨ।",
    faq2_q: "ਇੱਕ ਵਾਰ ₹499 ਭਰਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਮੈਨੂੰ ਕੀ ਮਿਲੇਗਾ?",
    faq2_a: "ਤੁਹਾਨੂੰ ਤੁਰੰਤ ਪੰਜਾਬੀ ਵੀਡੀਓ ਵਾਕਥਰੂ, ਪੂਰੀ PDF ਪਲੇਬੁੱਕ, ਮੁਫ਼ਤ AI ਟੂਲ ਸੈੱਟਅੱਪ, 50+ ਹੁੱਕ ਪ੍ਰੋਂਪਟ, SRT ਟੈਂਪਲੇਟ ਤੇ ਮੋਨੇਟਾਈਜ਼ੇਸ਼ਨ ਚੈੱਕਲਿਸਟ ਲਾਈਫ਼ਟਾਈਮ ਲਈ ਮਿਲ ਜਾਵੇਗੀ।",
    faq3_q: "ਕੀ ਇਹ ਆਮ ਲੈਪਟਾਪ ਜਾਂ ਫ਼ੋਨ ’ਤੇ ਚੱਲ ਜਾਂਦਾ ਹੈ?",
    faq3_a: "ਹਾਂ। ਗਾਈਡ ਵਿੱਚ Windows/Mac ਦੇ ਨਾਲ-ਨਾਲ ਹਲਕਾ ਬ੍ਰਾਊਜ਼ਰ ਤੇ ਮੋਬਾਈਲ ਵਰਕਫ਼ਲੋ ਵੀ ਸ਼ਾਮਲ ਹੈ।",
    faq4_q: "ਕੀ GTA 6 ਲਾਂਚ ਹੋਣ ’ਤੇ ਗਾਈਡ ਅਪਡੇਟ ਹੋਵੇਗੀ?",
    faq4_a: "ਹਾਂ। ₹499 ਵਾਲੇ ਇੱਕ ਵਾਰ ਭੁਗਤਾਨ ਵਿੱਚ ਨਵੇਂ ਟ੍ਰੇਲਰ, ਗੇਮਪਲੇ ਅਤੇ ਲਾਂਚ ਅਪਡੇਟਸ ਮੁਫ਼ਤ ਮਿਲਦੇ ਰਹਿਣਗੇ।",
    faq5_q: "ਤੁਹਾਡੀ ਰਿਫ਼ੰਡ ਪਾਲਿਸੀ ਕੀ ਹੈ?",
    faq5_a: "ਜੇ ਗਾਈਡ ਦੇਖਣ ਤੋਂ ਬਾਅਦ ਤੁਹਾਨੂੰ ₹0 AI ਕਲਿੱਪਿੰਗ ਸੈੱਟਅੱਪ ਨਾ ਮਿਲੇ, ਤਾਂ 7 ਦਿਨਾਂ ਅੰਦਰ ਸਪੋਰਟ ’ਤੇ ਈਮੇਲ ਕਰਕੇ ਪੂਰੇ ₹499 ਵਾਪਸ ਲੈ ਸਕਦੇ ਹੋ।",

    ft_heading: '₹0/ਮਹੀਨੇ ਵਿੱਚ GTA 6 <em class="serif-italic">ਕਲਿੱਪਿੰਗ ਸ਼ੁਰੂ ਕਰੋ।</em>',
    ft_sub: "₹2,000 ਦੀ ਬਜਾਏ ₹499 ਦੀ ਇੱਕ-ਵਾਰ ਕੀਮਤ ’ਤੇ ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ ਅਤੇ ਬਿਨਾਂ ਮਹੀਨਾਵਾਰ AI ਬਿੱਲਾਂ ਦੇ ਆਪਣਾ Shorts ਤੇ Reels ਸਿਸਟਮ ਬਣਾਓ।",
    ft_card_eyebrow: "ਇੱਕ-ਵਾਰ ਐਕਸੈਸ",
    ft_l1: "ਪੰਜਾਬੀ ਵੀਡੀਓ ਵਾਕਥਰੂ + ਗਾਈਡ",
    ft_l2: "100% ਮੁਫ਼ਤ AI ਟੂਲ ਸਟੈਕ (₹0/ਮਹੀਨਾ)",
    ft_l3: "50+ ਵਾਇਰਲ ਹੁੱਕ ਪ੍ਰੋਂਪਟ ਤੇ SRT ਗਾਈਡ",
    ft_l4: "ਲਾਈਫ਼ਟਾਈਮ ਅਪਡੇਟ ਸ਼ਾਮਲ",
    ft_buy: "ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ — ₹499",
    ft_guarantee: "7-ਦਿਨ ਮਨੀ-ਬੈਕ ਗਾਰੰਟੀ • ਤੁਰੰਤ ਡਿਲੀਵਰੀ",

    sub_refund: "ਰਿਫ਼ੰਡ ਪਾਲਿਸੀ",
    sub_support: "ਸਪੋਰਟ",
    sub_terms: "ਸ਼ਰਤਾਂ",
    sub_privacy: "ਪ੍ਰਾਈਵੇਸੀ",
    sub_disclaimer: "ਇੱਕ ਆਜ਼ਾਦ ਕ੍ਰਿਏਟਰ ਗਾਈਡ। Rockstar Games ਜਾਂ Take-Two Interactive ਨਾਲ ਕੋਈ ਅਧਿਕਾਰਤ ਸਬੰਧ ਨਹੀਂ।",

    co_eyebrow: "ਇੱਕ-ਵਾਰ ਚੈੱਕਆਊਟ",
    co_title: "GTA 6 ਕਲਿੱਪਿੰਗ ਗਾਈਡ (ਪੰਜਾਬੀ)",
    co_item: "ਪੂਰੀ ਪੰਜਾਬੀ ਗਾਈਡ + ₹0 AI ਸਟੈਕ",
    co_sub: "ਲਾਈਫ਼ਟਾਈਮ ਐਕਸੈਸ • ਕੋਈ ਮਹੀਨਾਵਾਰ ਫ਼ੀਸ ਨਹੀਂ",
    co_name_label: "ਨਾਮ",
    co_email_label: "ਡਿਲੀਵਰੀ ਈਮੇਲ",
    co_pay_label: "ਭੁਗਤਾਨ ਤਰੀਕਾ",
    co_submit: "ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ — ₹499 ਭਰੋ",
    co_err: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਅਤੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਭਰੋ।",
  },
};

let activeLang = "en";

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSystem();
  initWordReveals();
  initFadeReveals();
  initHorizontalMarquees();
  initFaqAccordions();
  initMobileNav();
  initActiveNavTracking();
  initCheckoutModal();
});

/* --------------------------------------------------------------------------
   0. Bilingual Language Gate + Persistent Top-Right Switcher (EN / ਪੰਜਾਬੀ)
   -------------------------------------------------------------------------- */
function initLanguageSystem() {
  const gate = document.getElementById("lang-gate");
  const chooseBtns = document.querySelectorAll("[data-choose-lang]");
  const switchBtns = document.querySelectorAll("[data-set-lang]");

  const saved = window.localStorage.getItem("penduclipper_lang");
  if (saved === "en" || saved === "pa") {
    applyLanguage(saved, false);
  } else if (gate) {
    gate.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  chooseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.chooseLang === "pa" ? "pa" : "en";
      applyLanguage(lang, true);
      if (gate) {
        gate.setAttribute("hidden", "");
        document.body.style.overflow = "";
      }
    });
  });

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.setLang === "pa" ? "pa" : "en";
      applyLanguage(lang, true);
    });
  });
}

function applyLanguage(lang, persist) {
  activeLang = lang;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang === "pa" ? "pa" : "en";

  if (persist) {
    window.localStorage.setItem("penduclipper_lang", lang);
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.setLang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
      if (el.hasAttribute("data-reveal-words")) {
        prepareWordRevealElement(el, true);
      }
    }
  });
}

/* --------------------------------------------------------------------------
   1. Word-by-Word Staggered Scroll Reveals
   -------------------------------------------------------------------------- */
function prepareWordRevealElement(heading, forceVisible = false) {
  const reducedMotion = forceVisible || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let wordIndex = 0;

  function wrapTextNodes(node, extraClass = "") {
    const children = Array.from(node.childNodes);
    children.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = child.textContent.split(/(\s+)/);
        const fragment = document.createDocumentFragment();

        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement("span");
            span.className = extraClass ? `reveal-word ${extraClass}` : "reveal-word";
            span.style.setProperty("--word-delay", `${0.12 + wordIndex * 0.045}s`);
            span.textContent = part;
            if (reducedMotion) span.classList.add("is-visible");
            fragment.appendChild(span);
            wordIndex += 1;
          }
        });

        node.replaceChild(fragment, child);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
        const isSerif = child.classList.contains("serif-italic");
        wrapTextNodes(child, isSerif ? "serif-italic" : "");
        if (isSerif) {
          child.classList.remove("serif-italic");
        }
      }
    });
  }

  wrapTextNodes(heading);
  return reducedMotion;
}

function initWordReveals() {
  const headings = document.querySelectorAll("[data-reveal-words]");

  headings.forEach((heading) => {
    const reducedMotion = prepareWordRevealElement(heading, false);
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal-word").forEach((w) => {
              w.classList.add("is-visible");
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(heading);
  });
}

function initFadeReveals() {
  const items = document.querySelectorAll(".reveal-fade");
  if (!items.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   2. WAAPI Infinite Horizontal Marquee (Free Tool Ticker)
   -------------------------------------------------------------------------- */
function initHorizontalMarquees() {
  const containers = document.querySelectorAll("[data-marquee-speed]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  containers.forEach((container) => {
    const track = container.querySelector(".marquee-track");
    if (!track) return;

    const baseItems = Array.from(track.children);
    if (!baseItems.length) return;

    for (let copy = 0; copy < 2; copy += 1) {
      baseItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
    }

    const speed = Number(container.dataset.marqueeSpeed) || 32;
    const hoverFactor = Number(container.dataset.hoverFactor) || 0.5;
    const direction = container.dataset.direction || "left";

    let anim = null;

    function startAnimation() {
      if (anim) anim.cancel();

      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const singleSetWidth =
        baseItems.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) +
        gap * baseItems.length;

      if (singleSetWidth <= 0) return;

      const fromX = direction === "right" ? -singleSetWidth : 0;
      const toX = direction === "right" ? 0 : -singleSetWidth;
      const durationMs = (singleSetWidth / speed) * 1000;

      anim = track.animate(
        [
          { transform: `translate3d(${fromX}px, 0, 0)` },
          { transform: `translate3d(${toX}px, 0, 0)` },
        ],
        {
          duration: durationMs,
          iterations: Infinity,
          easing: "linear",
        }
      );
    }

    container.addEventListener("mouseenter", () => {
      if (anim) anim.playbackRate = hoverFactor;
    });

    container.addEventListener("mouseleave", () => {
      if (anim) anim.playbackRate = 1;
    });

    const visObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!anim) return;
          if (entry.isIntersecting && !document.hidden) {
            anim.play();
          } else {
            anim.pause();
          }
        });
      },
      { threshold: 0.01 }
    );

    visObserver.observe(container);

    window.addEventListener("load", startAnimation);
    window.addEventListener("resize", debounce(startAnimation, 200));
    startAnimation();
  });
}

/* --------------------------------------------------------------------------
   3. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordions() {
  const triggers = document.querySelectorAll(".faq-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;

      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

/* --------------------------------------------------------------------------
   4. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  function setOpen(open) {
    btn.setAttribute("aria-expanded", String(open));
    if (open) {
      drawer.removeAttribute("hidden");
    } else {
      drawer.setAttribute("hidden", "");
    }
  }

  btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   5. Active Nav Pill State on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavTracking() {
  const sectionIds = ["top", "services", "included", "reviews", "stack", "pricing"];
  const navLinks = document.querySelectorAll("[data-nav]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* --------------------------------------------------------------------------
   6. One-Time ₹499 Join Now Checkout Modal
   -------------------------------------------------------------------------- */
function initCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("checkout-close");
  const openBtns = document.querySelectorAll("[data-open-checkout]");
  const form = document.getElementById("checkout-form");
  const statusBox = document.getElementById("checkout-status");
  const payBtns = document.querySelectorAll("[data-pay-method]");

  if (!modal || !form) return;

  let selectedMethod = "UPI / GPay";

  function openModal() {
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    statusBox.setAttribute("hidden", "");
    document.getElementById("buyer-name")?.focus();
  }

  function closeModal() {
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  openBtns.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hasAttribute("hidden")) {
      closeModal();
    }
  });

  payBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      payBtns.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selectedMethod = btn.dataset.payMethod || "UPI / GPay";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("buyer-name")?.value || "").trim();
    const email = (document.getElementById("buyer-email")?.value || "").trim();
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;

    if (!name || !email || !email.includes("@")) {
      statusBox.textContent = dict.co_err;
      statusBox.removeAttribute("hidden");
      return;
    }

    // Replace with your live Razorpay Payment Link / Checkout URL:
    // window.location.href = "https://rzp.io/l/your-payment-link";
    statusBox.innerHTML =
      `<strong>Order ready (${selectedMethod} — ₹499 one-time)</strong><br/>` +
      `Prepared for <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}). ` +
      `Connect your live Razorpay / Cashfree / Gumroad payment link in <code>script.js</code> to complete checkout.`;
    statusBox.removeAttribute("hidden");
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function debounce(fn, wait) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
