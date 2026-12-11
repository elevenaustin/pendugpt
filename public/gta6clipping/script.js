/**
 * PenduClipper — Crashcourse Classroom, Bilingual EN/PA Switcher & ₹49 Trial Checkout
 */

const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_workflow: "Workflow",
    nav_classroom: "Classroom",
    nav_stack: "Free Stack",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_cta: "Start ₹49 Trial",

    hero_eyebrow: "GTA 6 AI CLIPPING CRASHCOURSE",
    hero_title: '<span class="title-line">Clip GTA 6 Faster.</span><span class="title-line"><em class="serif-italic">Zero Paid AI Tools.</em></span>',
    hero_subtitle: "A practical crashcourse showing how to find viral GTA 6 clips, auto-caption, edit, and earn in Dollars using only free AI tools. Start your 24-hour Module 1 trial for ₹49.",
    hero_cta_primary: "Start 24h Trial — ₹49",
    hero_cta_secondary: "Preview Classroom",
    hero_price_now: "₹49 today (24h trial)",
    hero_price_access: "• ₹450 once after 24h (Total ₹499)",
    tools_label: "Built around 100% free creator & AI tools",

    inside_heading: 'A complete workflow to clip <em class="serif-italic">GTA 6</em> without paying monthly <em class="serif-italic">AI bills.</em>',
    ch1_title: "Free Moment & Hook Discovery",
    ch1_desc: "Stop scrubbing long livestreams by hand or paying for OpusClip. Auto-transcribe trailers, creator VODs, and breakdowns locally for free, then pull exact high-retention clip timestamps in minutes.",
    ch1_p1: "Local Whisper Setup",
    ch1_p2: "Hook Extraction Prompts",
    ch1_p3: "Zero API Keys Needed",

    ch2_title: "Retention Editing & Captions",
    ch2_desc: "Cut clean 9:16 Shorts with punch-in zooms, free dynamic SRT subtitles, and crisp audio polish—without hitting CapCut Pro paywalls or paying for ElevenLabs.",
    ch2_p1: "Free SRT Caption Method",
    ch2_p2: "Free Voice & SFX Chain",
    ch2_p3: "PC & Mobile Workflows",

    ch3_title: "Packaging & Safe Monetization",
    ch3_desc: "Re-uploading raw clips gets flagged as reused content. Follow our transformation checklist, title formulas, and daily batching routine so your channel grows cleanly.",
    ch3_p1: "Reused-Content Checklist",
    ch3_p2: "Title & Hook Templates",
    ch3_p3: "Daily Batching SOP",

    wf_eyebrow: "COMPLETE WORKFLOW",
    wf_heading: 'Three steps to clip,<br /><em class="serif-italic">and earn in Dollars.</em>',
    s1_pill: "Step 01",
    s1_chip: "Copy",
    s1_meta: "GTA 6 Trailer / Breakdown Link Copied ✓",
    s1_title: "Copy GTA 6 Link from YouTube",
    s1_desc: "Pick any trending GTA 6 trailer, breakdown, or creator stream on YouTube and copy its video link in one click.",

    s2_pill: "Step 02",
    s2_stream: "Generating clips with ₹0 AI stack...",
    s2_r1: "Whisper + Gemini Hooks",
    s2_free: "Free",
    s2_r2: "Auto-SRT + 9:16 Cut",
    s2_ready: "Ready",
    s2_title: "Use Free AI Tools to Make Clips",
    s2_desc: "Run our step-by-step free AI tools inside the guide to auto-find viral moments, add dynamic captions, and export 9:16 Shorts.",

    s3_pill: "Step 03",
    s3_title: "Start Clipping & Earn in Dollars",
    s3_desc: "Publish daily on Shorts & Reels to earn USD payouts—even your first $100 translates to ₹8,500+ INR with zero AI tool cost.",

    cr_eyebrow: "CRASHCOURSE CLASSROOM",
    cr_heading: 'Try Module 1 for ₹49,<br /><em class="serif-italic">unlock the rest in 24h.</em>',
    cr_portal_name: "PenduClipper Classroom • GTA 6 Crashcourse",
    cr_progress: "1 / 4 Modules Open in Trial",
    cr_status_preview: "24h Trial • ₹49",
    cr_status_active: "Trial Active • Module 1 Open",
    cr_tag_trial: "₹49 Trial Open",
    cr_tag_locked: "🔒 After 24h (₹450)",
    cr_m1_badge: "MODULE 01 • UNLOCKED IN ₹49 TRIAL",
    cr_m1_title: "YouTube Link + Free AI Clip Finder",
    cr_m1_desc: "Start right away during your 24-hour ₹49 trial: copy any GTA 6 YouTube link and run our ₹0 Whisper + Gemini setup to pull your first viral clip timestamps.",
    cr_m2_title: "9:16 Retention Editing & Free Captions",
    cr_m3_title: "Safe Monetization & Dollar Payouts",
    cr_m4_title: "50+ Hook Prompts & Vice Presets",
    cr_banner_trial: "Module 1 unlocks immediately for ₹49. Modules 2–4 unlock once ₹450 settles after 24 hours—or cancel inside 24h and pay ₹0 more.",

    fmt_eyebrow: "CLIP ANGLES",
    fmt_heading: 'Formats that hold<br /><em class="serif-italic">attention.</em>',
    f1_title: "Frame-by-Frame Easter Eggs",
    f1_desc: "Zoom-in breakdowns of Vice Beach details, signage, and hidden background events in trailers.",
    f2_title: "GTA 5 vs. GTA 6 Comparisons",
    f2_desc: "Split-screen water, crowd, and lighting comparisons paired with crisp callout captions.",
    f3_title: "Leonida Map & Real Miami",
    f3_desc: "Side-by-side real Florida landmarks vs. in-game locations that naturally drive comments.",
    f4_title: "Story & Character Theories",
    f4_desc: "Tight 30–45 second Lucia & Jason breakdowns scripted with free AI and clean voiceovers.",
    f5_title: "Streamer Reaction Cuts",
    f5_desc: "Pull peak reaction moments from long creator VODs automatically without manual scrubbing.",
    f6_title: "Rapid News & Trailer Drops",
    f6_desc: "15-minute turnaround templates so your Shorts go live while Rockstar news is still trending.",

    st_eyebrow: "FREE TOOL STACK",
    st_heading: 'Skip the monthly<br /><em class="serif-italic">software bills.</em>',
    st_c1: "Task",
    st_c2: "Paid Subscriptions",
    st_c3: "Inside This Guide",
    st_c4: "Monthly Cost",
    st_r1_t: "Finding Viral Clips",
    st_r1_f: "Whisper Local + Free Prompt",
    st_r2_t: "Hooks & Titles",
    st_r2_f: "Gemini Free Workflow",
    st_r3_t: "Dynamic Captions",
    st_r3_f: "Free SRT + DaVinci / CapCut",
    st_r4_t: "Voice & Audio",
    st_r4_f: "Edge TTS + Audacity",
    st_sum_l: 'Typical Monthly Cost: <span style="text-decoration:line-through;color:var(--muted)">₹6,850+/mo</span>',
    st_sum_r: "Your Stack Cost: ₹0/month",

    pr_eyebrow: "PRICING",
    pr_heading: 'Pay once.<br /><em class="serif-italic">Keep forever.</em>',
    pr_left_badge: "Paid AI Route",
    pr_left_period: "/every month",
    pr_l1: "Recurring clipper subscriptions",
    pr_l2: "Credit limits on exports",
    pr_l3: "Paywalled captions & voices",
    pr_l4: "No GTA 6 niche playbook",
    pr_right_badge: "24h Trial + Full Access",
    pr_save: "75% OFF",
    pr_one_time: "today (then ₹450 once after 24h)",
    pr_r1: "Instant Module 1 Access for ₹49 (24-Hour Trial)",
    pr_r2: "₹450 One-Time Auto-Pay After 24h (Total ₹499)",
    pr_r3: "Unlocks Modules 2, 3 & 50+ Prompt Vault",
    pr_r4: "100% Free AI Tool Stack (₹0/mo Recurring)",
    pr_r5: "Cancel Anytime Within 24h • Lifetime Updates",
    pr_cta: "Start 24h Trial — ₹49",
    pr_trust: "UPI Autopay • Card Mandate • Cancel in 24h",
    pr_q: "Questions before buying?",
    pr_email: "Email Support",

    faq_heading: 'Frequently Asked <em class="serif-italic">Questions.</em>',
    faq1_q: "Are the AI tools in the guide actually free?",
    faq1_a: "Yes. Every tool covered—local Whisper, Gemini free tier, DaVinci Resolve, CapCut free tier, OBS, Audacity, and Edge TTS—works at ₹0/month with no paid subscriptions or API billing.",
    faq2_q: "How does the ₹49 trial and ₹450 Autopay work?",
    faq2_a: "You pay ₹49 today to unlock Module 1 for 24 hours via UPI Autopay or Card Mandate. After 24 hours, the remaining ₹450 is deducted once (total ₹499) to unlock Modules 2, 3, and the Prompt Vault—with no monthly fees after that. You can cancel anytime within 24 hours before ₹450 is charged.",
    faq3_q: "Does this work on a regular laptop or phone?",
    faq3_a: "Yes. The guide includes both a Windows/Mac workflow and a lightweight browser + mobile workflow so you don’t need an expensive PC.",
    faq4_q: "Will the guide be updated as GTA 6 launches?",
    faq4_a: "Yes. Your enrollment includes all future updates when new trailers, gameplay footage, and GTA 6 launch updates drop.",
    faq5_q: "What is your refund policy?",
    faq5_a: "Cancel anytime within 24 hours before the ₹450 auto-debit runs, or email support within 7 days if the workflow doesn’t work for you.",

    ft_heading: 'Start clipping GTA 6 <em class="serif-italic">for ₹0/mo.</em>',
    ft_sub: "Start your 24-hour Module 1 trial for ₹49 today (instead of ₹2,000), then settle ₹450 once after 24 hours for full crashcourse access.",
    ft_card_eyebrow: "24-HOUR TRIAL ACCESS",
    ft_l1: "Module 1 Unlocks Immediately (₹49)",
    ft_l2: "₹450 One-Time Auto-Pay After 24h",
    ft_l3: "Modules 2–4 & 50+ Viral Prompts",
    ft_l4: "Cancel in 24h • No Monthly Fee",
    ft_buy: "Start 24h Trial — ₹49",
    ft_guarantee: "Total ₹499 after 24h • Cancel Anytime Before Trial Ends",

    sub_refund: "Refund Policy",
    sub_support: "Support",
    sub_terms: "Terms",
    sub_privacy: "Privacy",
    sub_disclaimer: "Independent creator crashcourse. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.",

    co_eyebrow: "24-HOUR TRIAL CHECKOUT",
    co_title: "GTA 6 Clipping Crashcourse",
    co_item: "Module 1 Trial Today + Full Access After 24h",
    co_sub: "One-time ₹450 settlement after 24h • No monthly fee",
    co_due_now: "Due today (unlocks Module 1)",
    co_due_later: "Auto-debit once after 24h (unlocks Modules 2–4)",
    co_total_course: "Total crashcourse price (vs ₹2,000)",
    co_name_label: "Name",
    co_email_label: "Delivery Email",
    co_pay_label: "Autopay Mandate Method",
    co_consent: "I authorize ₹49 today for 24-hour Module 1 trial access and a single ₹450 auto-debit after 24 hours unless cancelled.",
    co_submit: "Activate ₹49 Trial & Unlock Module 1",
    co_err: "Please enter your name, a valid email, and accept the 24h trial mandate.",
  },

  pa: {
    nav_home: "ਹੋਮ",
    nav_workflow: "ਤਰੀਕਾ",
    nav_classroom: "ਕਲਾਸਰੂਮ",
    nav_stack: "ਮੁਫ਼ਤ ਟੂਲ",
    nav_pricing: "ਕੀਮਤ",
    nav_faq: "ਸਵਾਲ-ਜਵਾਬ",
    nav_cta: "₹49 ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ",

    hero_eyebrow: "GTA 6 AI ਕਲਿੱਪਿੰਗ ਕ੍ਰੈਸ਼ਕੋਰਸ",
    hero_title: '<span class="title-line">GTA 6 ਕਲਿੱਪ ਬਣਾਓ ਤੇਜ਼।</span><span class="title-line"><em class="serif-italic">ਬਿਨਾਂ ਪੈਸੇ AI ਟੂਲਜ਼।</em></span>',
    hero_subtitle: "ਇੱਕ ਪ੍ਰੈਕਟੀਕਲ ਕ੍ਰੈਸ਼ਕੋਰਸ ਜੋ ਸਿਖਾਉਂਦਾ ਹੈ ਕਿ ਸਿਰਫ਼ ਮੁਫ਼ਤ AI ਟੂਲਜ਼ ਨਾਲ GTA 6 ਦੇ ਵਾਇਰਲ ਕਲਿੱਪ ਕਿਵੇਂ ਬਣਾਉਣੇ ਅਤੇ ਡਾਲਰਾਂ ਵਿੱਚ ਕਮਾਉਣਾ ਹੈ। ਸਿਰਫ਼ ₹49 ਵਿੱਚ 24-ਘੰਟੇ ਦਾ Module 1 ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ।",
    hero_cta_primary: "24h ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ — ₹49",
    hero_cta_secondary: "ਕਲਾਸਰੂਮ ਦੇਖੋ",
    hero_price_now: "ਅੱਜ ₹49 (24h ਟ੍ਰਾਇਲ)",
    hero_price_access: "• 24h ਬਾਅਦ ₹450 ਇੱਕ ਵਾਰ (ਕੁੱਲ ₹499)",
    tools_label: "100% ਮੁਫ਼ਤ ਕ੍ਰਿਏਟਰ ਅਤੇ AI ਟੂਲਜ਼ ’ਤੇ ਆਧਾਰਿਤ",

    inside_heading: '<em class="serif-italic">GTA 6</em> ਕਲਿੱਪ ਕਰਨ ਦਾ ਪੂਰਾ ਸਿਸਟਮ, ਬਿਨਾਂ ਮਹੀਨਾਵਾਰ <em class="serif-italic">AI ਬਿੱਲਾਂ ਦੇ।</em>',
    ch1_title: "ਮੁਫ਼ਤ ਵਾਇਰਲ ਮੋਮੈਂਟ ਤੇ ਹੁੱਕ ਖੋਜ",
    ch1_desc: "ਲੰਬੀਆਂ ਸਟ੍ਰੀਮਾਂ ਹੱਥੀਂ ਦੇਖਣ ਜਾਂ OpusClip ਨੂੰ ਪੈਸੇ ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ। ਟ੍ਰੇਲਰ ਤੇ VODs ਨੂੰ ਆਪਣੇ ਸਿਸਟਮ ’ਤੇ ਮੁਫ਼ਤ ਟ੍ਰਾਂਸਕ੍ਰਾਈਬ ਕਰੋ ਅਤੇ ਮਿੰਟਾਂ ਵਿੱਚ ਵਾਇਰਲ ਕਲਿੱਪ ਟਾਈਮਸਟੈਂਪ ਕੱਢੋ।",
    ch1_p1: "ਲੋਕਲ Whisper ਸੈੱਟਅੱਪ",
    ch1_p2: "ਹੁੱਕ ਕੱਢਣ ਵਾਲੇ ਪ੍ਰੋਂਪਟ",
    ch1_p3: "ਕੋਈ API Key ਨਹੀਂ ਚਾਹੀਦੀ",

    ch2_title: "ਰਿਟੈਂਸ਼ਨ ਐਡਿਟਿੰਗ ਤੇ ਕੈਪਸ਼ਨ",
    ch2_desc: "ਪੰਚ-ਜ਼ੂਮ, ਮੁਫ਼ਤ ਡਾਇਨਾਮਿਕ SRT ਸਬਟਾਈਟਲ ਤੇ ਸਾਫ਼ ਆਡੀਓ ਨਾਲ 9:16 Shorts ਬਣਾਓ — ਬਿਨਾਂ CapCut Pro ਜਾਂ ElevenLabs ਨੂੰ ਪੈਸੇ ਦਿੱਤੇ।",
    ch2_p1: "ਮੁਫ਼ਤ SRT ਕੈਪਸ਼ਨ ਤਰੀਕਾ",
    ch2_p2: "ਮੁਫ਼ਤ ਵੌਇਸ ਤੇ SFX ਚੇਨ",
    ch2_p3: "PC ਅਤੇ ਮੋਬਾਈਲ ਵਰਕਫ਼ਲੋ",

    ch3_title: "ਪੈਕੇਜਿੰਗ ਤੇ ਸੁਰੱਖਿਅਤ ਕਮਾਈ",
    ch3_desc: "ਸਿੱਧੇ ਕਲਿੱਪ ਪਾਉਣ ਨਾਲ reused-content ਆ ਸਕਦਾ ਹੈ। ਸਾਡੀ ਟ੍ਰਾਂਸਫ਼ਾਰਮੇਸ਼ਨ ਚੈੱਕਲਿਸਟ, ਟਾਈਟਲ ਫ਼ਾਰਮੂਲੇ ਤੇ ਰੋਜ਼ਾਨਾ ਬੈਚਿੰਗ ਨਾਲ ਚੈਨਲ ਸੁਰੱਖਿਅਤ ਵਧਾਓ।",
    ch3_p1: "Reused-Content ਚੈੱਕਲਿਸਟ",
    ch3_p2: "ਟਾਈਟਲ ਤੇ ਹੁੱਕ ਟੈਂਪਲੇਟ",
    ch3_p3: "ਰੋਜ਼ਾਨਾ ਬੈਚਿੰਗ SOP",

    wf_eyebrow: "ਪੂਰਾ ਵਰਕਫ਼ਲੋ",
    wf_heading: 'ਤਿੰਨ ਆਸਾਨ ਕਦਮ,<br /><em class="serif-italic">ਤੇ ਡਾਲਰਾਂ ਵਿੱਚ ਕਮਾਈ।</em>',
    s1_pill: "ਕਦਮ 01",
    s1_chip: "ਕਾਪੀ",
    s1_meta: "GTA 6 YouTube ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ ✓",
    s1_title: "YouTube ਤੋਂ GTA 6 ਵੀਡੀਓ ਦਾ ਲਿੰਕ ਕਾਪੀ ਕਰੋ",
    s1_desc: "YouTube ਤੋਂ ਕੋਈ ਵੀ ਟ੍ਰੈਂਡਿੰਗ GTA 6 ਟ੍ਰੇਲਰ, ਬ੍ਰੇਕਡਾਊਨ ਜਾਂ ਕ੍ਰਿਏਟਰ ਸਟ੍ਰੀਮ ਚੁਣੋ ਅਤੇ ਇੱਕ ਕਲਿੱਕ ਵਿੱਚ ਉਸ ਦਾ ਲਿੰਕ ਕਾਪੀ ਕਰੋ।",

    s2_pill: "ਕਦਮ 02",
    s2_stream: "₹0 AI ਸਟੈਕ ਨਾਲ ਕਲਿੱਪ ਬਣ ਰਹੇ ਹਨ...",
    s2_r1: "Whisper + Gemini ਹੁੱਕਸ",
    s2_free: "ਮੁਫ਼ਤ",
    s2_r2: "ਆਟੋ-SRT + 9:16 ਕੱਟ",
    s2_ready: "ਤਿਆਰ",
    s2_title: "ਗਾਈਡ ਵਾਲੇ ਮੁਫ਼ਤ AI ਟੂਲਜ਼ ਨਾਲ ਕਲਿੱਪ ਬਣਾਓ",
    s2_desc: "ਗਾਈਡ ਵਿੱਚ ਦੱਸੇ ਮੁਫ਼ਤ AI ਟੂਲਜ਼ ਵਰਤ ਕੇ ਵਾਇਰਲ ਹਿੱਸੇ ਲੱਭੋ, ਆਟੋ-ਕੈਪਸ਼ਨ ਲਗਾਓ ਅਤੇ 9:16 Shorts ਤਿਆਰ ਕਰੋ।",

    s3_pill: "ਕਦਮ 03",
    s3_title: "ਕਲਿੱਪਿੰਗ ਸ਼ੁਰੂ ਕਰੋ ਤੇ ਡਾਲਰਾਂ ਵਿੱਚ ਕਮਾਓ",
    s3_desc: "Shorts ਤੇ Reels ’ਤੇ ਰੋਜ਼ ਕਲਿੱਪ ਪਾ ਕੇ USD ਵਿੱਚ ਕਮਾਈ ਸ਼ੁਰੂ ਕਰੋ — ਪਹਿਲੇ $100 ਵੀ ਲਗਭਗ ₹8,500+ INR ਬਣਦੇ ਹਨ, ਬਿਨਾਂ ਕਿਸੇ AI ਖ਼ਰਚੇ ਦੇ।",

    cr_eyebrow: "ਕ੍ਰੈਸ਼ਕੋਰਸ ਕਲਾਸਰੂਮ",
    cr_heading: '₹49 ਵਿੱਚ Module 1 ਅਜ਼ਮਾਓ,<br /><em class="serif-italic">ਬਾਕੀ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਖੁੱਲ੍ਹੇਗਾ।</em>',
    cr_portal_name: "PenduClipper ਕਲਾਸਰੂਮ • GTA 6 ਕ੍ਰੈਸ਼ਕੋਰਸ",
    cr_progress: "ਟ੍ਰਾਇਲ ਵਿੱਚ 1 / 4 ਮਾਡਿਊਲ ਖੁੱਲ੍ਹੇ",
    cr_status_preview: "24h ਟ੍ਰਾਇਲ • ₹49",
    cr_status_active: "ਟ੍ਰਾਇਲ ਚਾਲੂ • Module 1 ਖੁੱਲ੍ਹਾ",
    cr_tag_trial: "₹49 ਟ੍ਰਾਇਲ ਖੁੱਲ੍ਹਾ",
    cr_tag_locked: "🔒 24h ਬਾਅਦ (₹450)",
    cr_m1_badge: "MODULE 01 • ₹49 ਟ੍ਰਾਇਲ ਵਿੱਚ ਖੁੱਲ੍ਹਾ",
    cr_m1_title: "YouTube ਲਿੰਕ + ਮੁਫ਼ਤ AI ਕਲਿੱਪ ਖੋਜ",
    cr_m1_desc: "₹49 ਦੇ 24-ਘੰਟੇ ਟ੍ਰਾਇਲ ਵਿੱਚ ਤੁਰੰਤ ਸ਼ੁਰੂ ਕਰੋ: GTA 6 YouTube ਲਿੰਕ ਕਾਪੀ ਕਰੋ ਤੇ ₹0 Whisper + Gemini ਨਾਲ ਪਹਿਲੇ ਵਾਇਰਲ ਕਲਿੱਪ ਕੱਢੋ।",
    cr_m2_title: "9:16 ਰਿਟੈਂਸ਼ਨ ਐਡਿਟਿੰਗ ਤੇ ਕੈਪਸ਼ਨ",
    cr_m3_title: "ਸੁਰੱਖਿਅਤ ਕਮਾਈ ਤੇ ਡਾਲਰ ਪੇਆਊਟ",
    cr_m4_title: "50+ ਹੁੱਕ ਪ੍ਰੋਂਪਟ ਤੇ ਪ੍ਰੀਸੈੱਟ",
    cr_banner_trial: "₹49 ਵਿੱਚ Module 1 ਤੁਰੰਤ ਖੁੱਲ੍ਹਦਾ ਹੈ। Modules 2–4 24 ਘੰਟਿਆਂ ਬਾਅਦ ₹450 ਕੱਟਣ ’ਤੇ ਖੁੱਲ੍ਹਦੇ ਹਨ — ਜਾਂ 24h ਅੰਦਰ ਰੱਦ ਕਰੋ।",

    fmt_eyebrow: "ਕਲਿੱਪ ਐਂਗਲ",
    fmt_heading: 'ਉਹ ਫ਼ਾਰਮੈਟ ਜੋ ਵਿਊਅਰ<br /><em class="serif-italic">ਨੂੰ ਰੋਕ ਕੇ ਰੱਖਣ।</em>',
    f1_title: "ਫ਼੍ਰੇਮ-ਬਾਈ-ਫ਼੍ਰੇਮ ਈਸਟਰ ਐੱਗਜ਼",
    f1_desc: "Vice Beach ਦੇ ਲੁਕੇ ਵੇਰਵਿਆਂ, ਬੋਰਡਾਂ ਤੇ ਟ੍ਰੇਲਰ ਦੀਆਂ ਖਾਸ ਝਲਕੀਆਂ ’ਤੇ ਜ਼ੂਮ-ਇਨ ਬ੍ਰੇਕਡਾਊਨ।",
    f2_title: "GTA 5 ਬਨਾਮ GTA 6 ਤੁਲਨਾ",
    f2_desc: "ਪਾਣੀ, ਭੀੜ ਤੇ ਲਾਈਟਿੰਗ ਦੀ ਸਪਲਿਟ-ਸਕ੍ਰੀਨ ਤੁਲਨਾ ਸਾਫ਼ ਕਾਲਆਊਟ ਕੈਪਸ਼ਨਾਂ ਨਾਲ।",
    f3_title: "Leonida ਮੈਪ ਤੇ ਅਸਲੀ ਮਿਆਮੀ",
    f3_desc: "ਅਸਲੀ ਫ਼ਲੋਰਿਡਾ ਥਾਵਾਂ ਤੇ ਗੇਮ ਲੋਕੇਸ਼ਨਾਂ ਦੀ ਤੁਲਨਾ ਜੋ ਕੁਦਰਤੀ ਤੌਰ ’ਤੇ ਕਮੈਂਟ ਲਿਆਉਂਦੀ ਹੈ।",
    f4_title: "ਕਹਾਣੀ ਤੇ ਕਿਰਦਾਰਾਂ ਦੀਆਂ ਥਿਊਰੀਆਂ",
    f4_desc: "ਮੁਫ਼ਤ AI ਸਕ੍ਰਿਪਟ ਤੇ ਸਾਫ਼ ਵੌਇਸਓਵਰ ਨਾਲ 30–45 ਸਕਿੰਟ ਦੇ Lucia ਤੇ Jason ਕਲਿੱਪ।",
    f5_title: "ਸਟ੍ਰੀਮਰ ਰਿਐਕਸ਼ਨ ਕੱਟਸ",
    f5_desc: "ਲੰਬੀਆਂ ਸਟ੍ਰੀਮਾਂ ਵਿੱਚੋਂ ਬਿਨਾਂ ਹੱਥੀਂ ਲੱਭੇ ਸਭ ਤੋਂ ਵਧੀਆ ਰਿਐਕਸ਼ਨ ਹਿੱਸੇ ਆਟੋਮੈਟਿਕ ਕੱਢੋ।",
    f6_title: "ਤੇਜ਼ ਨਿਊਜ਼ ਤੇ ਟ੍ਰੇਲਰ ਡ੍ਰੌਪਸ",
    f6_desc: "15-ਮਿੰਟ ਵਾਲੇ ਟੈਂਪਲੇਟ ਤਾਂ ਜੋ Rockstar ਦੀ ਖ਼ਬਰ ਟ੍ਰੈਂਡ ਹੁੰਦੇ ਹੀ ਤੁਹਾਡਾ Short ਲਾਈਵ ਹੋਵੇ।",

    st_eyebrow: "ਮੁਫ਼ਤ ਟੂਲ ਸਟੈਕ",
    st_heading: 'ਮਹੀਨਾਵਾਰ ਸੌਫ਼ਟਵੇਅਰ<br /><em class="serif-italic">ਬਿੱਲ ਬੰਦ ਕਰੋ।</em>',
    st_c1: "ਕੰਮ",
    st_c2: "ਪੇਡ ਸਬਸਕ੍ਰਿਪਸ਼ਨ",
    st_c3: "ਇਸ ਗਾਈਡ ਵਿੱਚ",
    st_c4: "ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ",
    st_r1_t: "ਵਾਇਰਲ ਕਲਿੱਪ ਲੱਭਣਾ",
    st_r1_f: "Whisper ਲੋਕਲ + ਮੁਫ਼ਤ ਪ੍ਰੋਂਪਟ",
    st_r2_t: "ਹੁੱਕਸ ਤੇ ਟਾਈਟਲ",
    st_r2_f: "Gemini ਮੁਫ਼ਤ ਵਰਕਫ਼ਲੋ",
    st_r3_t: "ਡਾਇਨਾਮਿਕ ਕੈਪਸ਼ਨ",
    st_r3_f: "ਮੁਫ਼ਤ SRT + DaVinci / CapCut",
    st_r4_t: "ਵੌਇਸ ਤੇ ਆਡੀਓ",
    st_r4_f: "Edge TTS + Audacity",
    st_sum_l: 'ਆਮ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ: <span style="text-decoration:line-through;color:var(--muted)">₹6,850+/ਮਹੀਨਾ</span>',
    st_sum_r: "ਤੁਹਾਡਾ ਸਟੈਕ ਖ਼ਰਚ: ₹0/ਮਹੀਨਾ",

    pr_eyebrow: "ਕੀਮਤ",
    pr_heading: 'ਇੱਕ ਵਾਰ ਭਰੋ।<br /><em class="serif-italic">ਹਮੇਸ਼ਾ ਲਈ ਰੱਖੋ।</em>',
    pr_left_badge: "ਪੇਡ AI ਰਸਤਾ",
    pr_left_period: "/ਹਰ ਮਹੀਨੇ",
    pr_l1: "ਹਰ ਮਹੀਨੇ ਕਲਿੱਪਰ ਸਬਸਕ੍ਰਿਪਸ਼ਨ",
    pr_l2: "ਐਕਸਪੋਰਟ ਉੱਤੇ ਕ੍ਰੈਡਿਟ ਲਿਮਿਟ",
    pr_l3: "ਕੈਪਸ਼ਨ ਤੇ ਵੌਇਸ ਲਈ ਵਾਧੂ ਪੈਸੇ",
    pr_l4: "GTA 6 ਲਈ ਕੋਈ ਖਾਸ ਗਾਈਡ ਨਹੀਂ",
    pr_right_badge: "24h ਟ੍ਰਾਇਲ + ਪੂਰਾ ਕੋਰਸ",
    pr_save: "75% ਛੋਟ",
    pr_one_time: "ਅੱਜ (24h ਬਾਅਦ ₹450 ਇੱਕ ਵਾਰ)",
    pr_r1: "₹49 ਵਿੱਚ ਤੁਰੰਤ Module 1 (24-ਘੰਟੇ ਟ੍ਰਾਇਲ)",
    pr_r2: "24h ਬਾਅਦ ₹450 ਇੱਕ-ਵਾਰ ਆਟੋ-ਪੇ (ਕੁੱਲ ₹499)",
    pr_r3: "Modules 2, 3 ਤੇ 50+ ਪ੍ਰੋਂਪਟ ਵਾਲਟ ਖੁੱਲ੍ਹੇਗਾ",
    pr_r4: "100% ਮੁਫ਼ਤ AI ਟੂਲ ਸਟੈਕ (₹0 ਮਹੀਨਾਵਾਰ)",
    pr_r5: "24h ਅੰਦਰ ਕਿਸੇ ਵੀ ਵੇਲੇ ਰੱਦ ਕਰੋ • ਲਾਈਫ਼ਟਾਈਮ ਅਪਡੇਟ",
    pr_cta: "24h ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ — ₹49",
    pr_trust: "UPI ਆਟੋਪੇ • ਕਾਰਡ ਮੈਂਡੇਟ • 24h ਵਿੱਚ ਰੱਦ ਕਰਨ ਦੀ ਸਹੂਲਤ",
    pr_q: "ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਸਵਾਲ?",
    pr_email: "ਸਪੋਰਟ ਨੂੰ ਈਮੇਲ ਕਰੋ",

    faq_heading: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ <em class="serif-italic">ਸਵਾਲ।</em>',
    faq1_q: "ਕੀ ਗਾਈਡ ਵਿੱਚ ਦੱਸੇ ਸਾਰੇ AI ਟੂਲ ਵਾਕਈ ਮੁਫ਼ਤ ਹਨ?",
    faq1_a: "ਹਾਂ। ਲੋਕਲ Whisper, Gemini ਮੁਫ਼ਤ ਟੀਅਰ, DaVinci Resolve, CapCut ਫ੍ਰੀ, OBS, Audacity ਅਤੇ Edge TTS — ਸਾਰੇ ₹0/ਮਹੀਨੇ ਵਿੱਚ ਬਿਨਾਂ ਕਿਸੇ ਪੇਡ ਪਲਾਨ ਦੇ ਚੱਲਦੇ ਹਨ।",
    faq2_q: "₹49 ਟ੍ਰਾਇਲ ਅਤੇ ₹450 ਆਟੋਪੇ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ?",
    faq2_a: "ਅੱਜ ਤੁਸੀਂ UPI Autopay ਜਾਂ Card Mandate ਰਾਹੀਂ ₹49 ਦੇ ਕੇ 24 ਘੰਟਿਆਂ ਲਈ Module 1 ਖੋਲ੍ਹਦੇ ਹੋ। 24 ਘੰਟੇ ਪੂਰੇ ਹੋਣ ਤੋਂ ਬਾਅਦ ਬਾਕੀ ₹450 ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਕੱਟਦੇ ਹਨ (ਕੁੱਲ ₹499) ਅਤੇ Modules 2, 3 ਤੇ ਪ੍ਰੋਂਪਟ ਵਾਲਟ ਖੁੱਲ੍ਹ ਜਾਂਦੇ ਹਨ। 24 ਘੰਟਿਆਂ ਅੰਦਰ ਰੱਦ ਕਰਨ ’ਤੇ ₹450 ਨਹੀਂ ਕੱਟਣਗੇ।",
    faq3_q: "ਕੀ ਇਹ ਆਮ ਲੈਪਟਾਪ ਜਾਂ ਫ਼ੋਨ ’ਤੇ ਚੱਲ ਜਾਂਦਾ ਹੈ?",
    faq3_a: "ਹਾਂ। ਗਾਈਡ ਵਿੱਚ Windows/Mac ਦੇ ਨਾਲ-ਨਾਲ ਹਲਕਾ ਬ੍ਰਾਊਜ਼ਰ ਤੇ ਮੋਬਾਈਲ ਵਰਕਫ਼ਲੋ ਵੀ ਸ਼ਾਮਲ ਹੈ।",
    faq4_q: "ਕੀ GTA 6 ਲਾਂਚ ਹੋਣ ’ਤੇ ਗਾਈਡ ਅਪਡੇਟ ਹੋਵੇਗੀ?",
    faq4_a: "ਹਾਂ। ਤੁਹਾਡੀ ਐਨਰੋਲਮੈਂਟ ਵਿੱਚ ਨਵੇਂ ਟ੍ਰੇਲਰ, ਗੇਮਪਲੇ ਅਤੇ ਲਾਂਚ ਅਪਡੇਟਸ ਮੁਫ਼ਤ ਮਿਲਦੇ ਰਹਿਣਗੇ।",
    faq5_q: "ਤੁਹਾਡੀ ਰਿਫ਼ੰਡ ਪਾਲਿਸੀ ਕੀ ਹੈ?",
    faq5_a: "24 ਘੰਟਿਆਂ ਦੇ ਅੰਦਰ ₹450 ਕੱਟਣ ਤੋਂ ਪਹਿਲਾਂ ਕਦੇ ਵੀ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ, ਜਾਂ 7 ਦਿਨਾਂ ਅੰਦਰ ਸਪੋਰਟ ’ਤੇ ਈਮੇਲ ਕਰ ਸਕਦੇ ਹੋ।",

    ft_heading: '₹0/ਮਹੀਨੇ ਵਿੱਚ GTA 6 <em class="serif-italic">ਕਲਿੱਪਿੰਗ ਸ਼ੁਰੂ ਕਰੋ।</em>',
    ft_sub: "ਅੱਜ ₹49 ਵਿੱਚ 24-ਘੰਟੇ ਦਾ Module 1 ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ (₹2,000 ਦੀ ਬਜਾਏ), ਅਤੇ ਪੂਰੇ ਕ੍ਰੈਸ਼ਕੋਰਸ ਲਈ 24h ਬਾਅਦ ₹450 ਇੱਕ ਵਾਰ ਦਿਓ।",
    ft_card_eyebrow: "24-ਘੰਟੇ ਟ੍ਰਾਇਲ ਐਕਸੈਸ",
    ft_l1: "Module 1 ਤੁਰੰਤ ਖੁੱਲ੍ਹਦਾ ਹੈ (₹49)",
    ft_l2: "24h ਬਾਅਦ ₹450 ਇੱਕ-ਵਾਰ ਆਟੋ-ਪੇ",
    ft_l3: "Modules 2–4 ਤੇ 50+ ਵਾਇਰਲ ਪ੍ਰੋਂਪਟ",
    ft_l4: "24h ਵਿੱਚ ਰੱਦ ਕਰੋ • ਕੋਈ ਮਹੀਨਾਵਾਰ ਫ਼ੀਸ ਨਹੀਂ",
    ft_buy: "24h ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ — ₹49",
    ft_guarantee: "24h ਬਾਅਦ ਕੁੱਲ ₹499 • ਟ੍ਰਾਇਲ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕਦੇ ਵੀ ਰੱਦ ਕਰੋ",

    sub_refund: "ਰਿਫ਼ੰਡ ਪਾਲਿਸੀ",
    sub_support: "ਸਪੋਰਟ",
    sub_terms: "ਸ਼ਰਤਾਂ",
    sub_privacy: "ਪ੍ਰਾਈਵੇਸੀ",
    sub_disclaimer: "ਇੱਕ ਆਜ਼ਾਦ ਕ੍ਰਿਏਟਰ ਕ੍ਰੈਸ਼ਕੋਰਸ। Rockstar Games ਜਾਂ Take-Two Interactive ਨਾਲ ਕੋਈ ਅਧਿਕਾਰਤ ਸਬੰਧ ਨਹੀਂ।",

    co_eyebrow: "24-ਘੰਟੇ ਟ੍ਰਾਇਲ ਚੈੱਕਆਊਟ",
    co_title: "GTA 6 ਕਲਿੱਪਿੰਗ ਕ੍ਰੈਸ਼ਕੋਰਸ",
    co_item: "ਅੱਜ Module 1 ਟ੍ਰਾਇਲ + 24h ਬਾਅਦ ਪੂਰਾ ਕੋਰਸ",
    co_sub: "24h ਬਾਅਦ ₹450 ਇੱਕ-ਵਾਰ • ਕੋਈ ਮਹੀਨਾਵਾਰ ਫ਼ੀਸ ਨਹੀਂ",
    co_due_now: "ਅੱਜ ਭੁਗਤਾਨ (Module 1 ਖੁੱਲ੍ਹੇਗਾ)",
    co_due_later: "24h ਬਾਅਦ ਇੱਕ-ਵਾਰ ਆਟੋ-ਪੇ (Modules 2–4)",
    co_total_course: "ਕੁੱਲ ਕ੍ਰੈਸ਼ਕੋਰਸ ਕੀਮਤ (ਬਨਾਮ ₹2,000)",
    co_name_label: "ਨਾਮ",
    co_email_label: "ਡਿਲੀਵਰੀ ਈਮੇਲ",
    co_pay_label: "ਆਟੋਪੇ ਮੈਂਡੇਟ ਤਰੀਕਾ",
    co_consent: "ਮੈਂ ਅੱਜ 24-ਘੰਟੇ ਦੇ Module 1 ਟ੍ਰਾਇਲ ਲਈ ₹49 ਅਤੇ 24 ਘੰਟਿਆਂ ਬਾਅਦ ₹450 ਇੱਕ-ਵਾਰ ਆਟੋ-ਡੈਬਿਟ ਦੀ ਮਨਜ਼ੂਰੀ ਦਿੰਦਾ/ਦਿੰਦੀ ਹਾਂ (ਰੱਦ ਨਾ ਕਰਨ ’ਤੇ)।",
    co_submit: "₹49 ਟ੍ਰਾਇਲ ਸ਼ੁਰੂ ਕਰੋ ਤੇ Module 1 ਖੋਲ੍ਹੋ",
    co_err: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ, ਸਹੀ ਈਮੇਲ ਭਰੋ ਅਤੇ ਟ੍ਰਾਇਲ ਮੈਂਡੇਟ ਦੀ ਸਹਿਮਤੀ ਦਿਓ।",
  },
};

const CLASSROOM_MODULES = {
  en: {
    m1: {
      unlocked: true,
      badge: "MODULE 01 • UNLOCKED IN ₹49 TRIAL",
      title: "YouTube Link + Free AI Clip Finder",
      desc: "Start right away during your 24-hour ₹49 trial: copy any GTA 6 YouTube link and run our ₹0 Whisper + Gemini setup to pull your first viral clip timestamps.",
      lessons: [
        ["1.1 Picking High-CTR GTA 6 YouTube Videos", "06:20 • Open"],
        ["1.2 Installing Free Local Whisper (₹0)", "09:45 • Open"],
        ["1.3 Gemini Free Viral Hook Extractor Prompt", "08:10 • Open"],
        ["1.4 Exporting Your First 3 Raw GTA 6 Cuts", "07:30 • Open"],
      ],
    },
    m2: {
      unlocked: false,
      badge: "MODULE 02 • LOCKED UNTIL ₹450 SETTLEMENT (24H)",
      title: "9:16 Retention Editing & Free Captions",
      desc: "Unlocks automatically after your 24-hour trial settles (₹450 once). Covers punch-zoom pacing, dynamic SRT captions, and free audio chains.",
      lessons: [
        ["2.1 9:16 Reframing & 2-Second Pattern Interrupts", "11:15 • 🔒 Locked"],
        ["2.2 Free Animated SRT Captions (No CapCut Pro)", "10:40 • 🔒 Locked"],
        ["2.3 Edge TTS & Audacity Crisp Voice Chain", "08:50 • 🔒 Locked"],
      ],
    },
    m3: {
      unlocked: false,
      badge: "MODULE 03 • LOCKED UNTIL ₹450 SETTLEMENT (24H)",
      title: "Safe Monetization & Dollar Payouts",
      desc: "Unlocks automatically after your 24-hour trial settles (₹450 once). Avoid reused-content demonetization and build your USD Shorts/Reels schedule.",
      lessons: [
        ["3.1 Reused-Content Shield Checklist", "09:10 • 🔒 Locked"],
        ["3.2 Shorts & Reels Algorithm Packaging", "12:05 • 🔒 Locked"],
        ["3.3 Scaling From $100 USD+ Payouts", "08:30 • 🔒 Locked"],
      ],
    },
    m4: {
      unlocked: false,
      badge: "MODULE 04 • LOCKED UNTIL ₹450 SETTLEMENT (24H)",
      title: "50+ Hook Prompts & Vice Presets",
      desc: "Unlocks automatically after your 24-hour trial settles (₹450 once). Copy-paste hook library, LUTs, SFX pack, and GTA 6 launch updates.",
      lessons: [
        ["4.1 50+ Viral GTA 6 Opening Hook Vault", "Vault • 🔒 Locked"],
        ["4.2 Free Caption Styles & Sound Effects Pack", "Download • 🔒 Locked"],
        ["4.3 Lifetime GTA 6 Launch Update Feed", "Included • 🔒 Locked"],
      ],
    },
  },
  pa: {
    m1: {
      unlocked: true,
      badge: "MODULE 01 • ₹49 ਟ੍ਰਾਇਲ ਵਿੱਚ ਖੁੱਲ੍ਹਾ",
      title: "YouTube ਲਿੰਕ + ਮੁਫ਼ਤ AI ਕਲਿੱਪ ਖੋਜ",
      desc: "₹49 ਦੇ 24-ਘੰਟੇ ਟ੍ਰਾਇਲ ਵਿੱਚ ਤੁਰੰਤ ਸ਼ੁਰੂ ਕਰੋ: GTA 6 YouTube ਲਿੰਕ ਕਾਪੀ ਕਰੋ ਤੇ ₹0 Whisper + Gemini ਨਾਲ ਪਹਿਲੇ ਵਾਇਰਲ ਕਲਿੱਪ ਕੱਢੋ।",
      lessons: [
        ["1.1 High-CTR GTA 6 YouTube ਵੀਡੀਓ ਚੁਣਨਾ", "06:20 • ਖੁੱਲ੍ਹਾ"],
        ["1.2 ਮੁਫ਼ਤ ਲੋਕਲ Whisper (₹0) ਇੰਸਟਾਲ ਕਰਨਾ", "09:45 • ਖੁੱਲ੍ਹਾ"],
        ["1.3 Gemini ਫ੍ਰੀ ਵਾਇਰਲ ਹੁੱਕ ਪ੍ਰੋਂਪਟ", "08:10 • ਖੁੱਲ੍ਹਾ"],
        ["1.4 ਪਹਿਲੇ 3 GTA 6 ਕਲਿੱਪ ਐਕਸਪੋਰਟ ਕਰਨਾ", "07:30 • ਖੁੱਲ੍ਹਾ"],
      ],
    },
    m2: {
      unlocked: false,
      badge: "MODULE 02 • 24h ਬਾਅਦ ₹450 ’ਤੇ ਖੁੱਲ੍ਹੇਗਾ",
      title: "9:16 ਰਿਟੈਂਸ਼ਨ ਐਡਿਟਿੰਗ ਤੇ ਕੈਪਸ਼ਨ",
      desc: "24 ਘੰਟਿਆਂ ਬਾਅਦ ₹450 ਸੈੱਟਲ ਹੋਣ ’ਤੇ ਆਪਣੇ ਆਪ ਖੁੱਲ੍ਹਦਾ ਹੈ। ਇਸ ਵਿੱਚ ਪੰਚ-ਜ਼ੂਮ, ਡਾਇਨਾਮਿਕ SRT ਕੈਪਸ਼ਨ ਤੇ ਮੁਫ਼ਤ ਆਡੀਓ ਸੈੱਟਅੱਪ ਹੈ।",
      lessons: [
        ["2.1 9:16 ਰੀਫ਼੍ਰੇਮਿੰਗ ਤੇ 2-ਸਕਿੰਟ ਪੈਟਰਨ ਕੱਟ", "11:15 • 🔒 ਬੰਦ"],
        ["2.2 ਮੁਫ਼ਤ ਐਨੀਮੇਟਡ SRT ਕੈਪਸ਼ਨ (ਬਿਨਾਂ CapCut Pro)", "10:40 • 🔒 ਬੰਦ"],
        ["2.3 Edge TTS ਤੇ Audacity ਸਾਫ਼ ਵੌਇਸ ਚੇਨ", "08:50 • 🔒 ਬੰਦ"],
      ],
    },
    m3: {
      unlocked: false,
      badge: "MODULE 03 • 24h ਬਾਅਦ ₹450 ’ਤੇ ਖੁੱਲ੍ਹੇਗਾ",
      title: "ਸੁਰੱਖਿਅਤ ਕਮਾਈ ਤੇ ਡਾਲਰ ਪੇਆਊਟ",
      desc: "24 ਘੰਟਿਆਂ ਬਾਅਦ ₹450 ਸੈੱਟਲ ਹੋਣ ’ਤੇ ਖੁੱਲ੍ਹਦਾ ਹੈ। Reused-content ਤੋਂ ਬਚ ਕੇ USD Shorts/Reels ਕਮਾਈ ਸਿਸਟਮ ਬਣਾਓ।",
      lessons: [
        ["3.1 Reused-Content ਸੁਰੱਖਿਆ ਚੈੱਕਲਿਸਟ", "09:10 • 🔒 ਬੰਦ"],
        ["3.2 Shorts ਤੇ Reels ਐਲਗੋਰਿਦਮ ਪੈਕੇਜਿੰਗ", "12:05 • 🔒 ਬੰਦ"],
        ["3.3 $100 USD+ ਪੇਆਊਟ ਤੱਕ ਸਕੇਲ ਕਰਨਾ", "08:30 • 🔒 ਬੰਦ"],
      ],
    },
    m4: {
      unlocked: false,
      badge: "MODULE 04 • 24h ਬਾਅਦ ₹450 ’ਤੇ ਖੁੱਲ੍ਹੇਗਾ",
      title: "50+ ਹੁੱਕ ਪ੍ਰੋਂਪਟ ਤੇ ਪ੍ਰੀਸੈੱਟ",
      desc: "24 ਘੰਟਿਆਂ ਬਾਅਦ ₹450 ਸੈੱਟਲ ਹੋਣ ’ਤੇ ਖੁੱਲ੍ਹਦਾ ਹੈ। ਕਾਪੀ-ਪੇਸਟ ਹੁੱਕ ਵਾਲਟ, SFX ਪੈਕ ਤੇ GTA 6 ਲਾਂਚ ਅਪਡੇਟਸ।",
      lessons: [
        ["4.1 50+ ਵਾਇਰਲ GTA 6 ਹੁੱਕ ਵਾਲਟ", "ਵਾਲਟ • 🔒 ਬੰਦ"],
        ["4.2 ਮੁਫ਼ਤ ਕੈਪਸ਼ਨ ਸਟਾਈਲ ਤੇ SFX ਪੈਕ", "ਡਾਊਨਲੋਡ • 🔒 ਬੰਦ"],
        ["4.3 ਲਾਈਫ਼ਟਾਈਮ GTA 6 ਲਾਂਚ ਅਪਡੇਟ", "ਸ਼ਾਮਲ • 🔒 ਬੰਦ"],
      ],
    },
  },
};

let activeLang = "en";
let activeModuleKey = "m1";
let trialActive = false;

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSystem();
  initClassroomPortal();
  initWordReveals();
  initFadeReveals();
  initHorizontalMarquees();
  initFaqAccordions();
  initMobileNav();
  initMobileCarousel();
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

  renderClassroomStage();
}

/* --------------------------------------------------------------------------
   1. Skool / IDigitalPreneur Classroom Portal (Module 1 Trial Gating)
   -------------------------------------------------------------------------- */
function initClassroomPortal() {
  const tabs = document.querySelectorAll("[data-module-tab]");
  if (!tabs.length) return;

  if (window.localStorage.getItem("penduclipper_trial") === "active") {
    trialActive = true;
    updateTrialStatusBadge();
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeModuleKey = tab.dataset.moduleTab || "m1";
      tabs.forEach((t) => {
        const isSel = t === tab;
        t.classList.toggle("is-active", isSel);
        t.setAttribute("aria-selected", String(isSel));
      });
      renderClassroomStage();
    });
  });

  renderClassroomStage();
}

function updateTrialStatusBadge() {
  const pill = document.getElementById("cr-status-pill");
  const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
  if (!pill) return;
  pill.textContent = trialActive ? dict.cr_status_active : dict.cr_status_preview;
}

function renderClassroomStage() {
  const modules = CLASSROOM_MODULES[activeLang] || CLASSROOM_MODULES.en;
  const mod = modules[activeModuleKey] || modules.m1;

  const badgeEl = document.getElementById("cr-stage-badge");
  const titleEl = document.getElementById("cr-stage-title");
  const descEl = document.getElementById("cr-stage-desc");
  const listEl = document.getElementById("cr-lesson-list");

  if (badgeEl) badgeEl.textContent = mod.badge;
  if (titleEl) titleEl.textContent = mod.title;
  if (descEl) descEl.textContent = mod.desc;

  if (listEl) {
    listEl.innerHTML = mod.lessons
      .map(([name, dur]) => {
        const cls = mod.unlocked ? "lesson-item" : "lesson-item is-locked";
        return `<li class="${cls}"><span>${escapeHtml(name)}</span><span class="lesson-dur">${escapeHtml(dur)}</span></li>`;
      })
      .join("");
  }

  updateTrialStatusBadge();
}

/* --------------------------------------------------------------------------
   2. Word-by-Word Staggered Scroll Reveals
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
   3. WAAPI Infinite Horizontal Marquees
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

    const speed = Number(container.dataset.marqueeSpeed) || 38;
    const hoverFactor = Number(container.dataset.hoverFactor) || 0.4;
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
   4. FAQ Accordion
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
   5. Mobile Navigation Drawer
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
   6. Mobile Earning Cards Carousel
   -------------------------------------------------------------------------- */
function initMobileCarousel() {
  const track = document.getElementById("mobile-carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (!track || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.children);
  let index = 0;

  function updateCarousel() {
    if (!slides.length) return;
    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 14;
    track.style.transform = `translate3d(-${index * (slideWidth + gap)}px, 0, 0)`;
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateCarousel();
  });

  window.addEventListener("resize", debounce(updateCarousel, 150));
}

/* --------------------------------------------------------------------------
   7. Active Nav Pill State on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavTracking() {
  const sectionIds = ["top", "steps", "classroom", "stack", "pricing", "faq"];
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
   8. ₹49 Trial + ₹450 Autopay Mandate Checkout Modal
   -------------------------------------------------------------------------- */
function initCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("checkout-close");
  const openBtns = document.querySelectorAll("[data-open-checkout]");
  const form = document.getElementById("checkout-form");
  const statusBox = document.getElementById("checkout-status");
  const payBtns = document.querySelectorAll("[data-pay-method]");

  if (!modal || !form) return;

  let selectedMethod = "UPI Autopay";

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
      selectedMethod = btn.dataset.payMethod || "UPI Autopay";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("buyer-name")?.value || "").trim();
    const email = (document.getElementById("buyer-email")?.value || "").trim();
    const consent = Boolean(document.getElementById("mandate-consent")?.checked);
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;

    if (!name || !email || !email.includes("@") || !consent) {
      statusBox.textContent = dict.co_err;
      statusBox.removeAttribute("hidden");
      return;
    }

    // Activate local Module 1 trial preview state
    trialActive = true;
    window.localStorage.setItem("penduclipper_trial", "active");
    updateTrialStatusBadge();

    // For live ₹49 upfront + ₹450 auto-debit after 24h via Razorpay Subscriptions / UPI Autopay,
    // call your backend API endpoint (with RAZORPAY_KEY_SECRET) to create a Subscription
    // (start_at = +24h, upfront ₹49 addon, total_count = 1 @ ₹450) and open Razorpay Checkout.
    statusBox.innerHTML =
      `<strong>Trial Preview Activated (${selectedMethod} — ₹49 today, ₹450 after 24h)</strong><br/>` +
      `Module 1 is now marked open for <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}). ` +
      `Modules 2–4 remain locked until 24h settlement. Connect a Razorpay Subscriptions backend endpoint to process real UPI Autopay / Card e-Mandates.`;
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
