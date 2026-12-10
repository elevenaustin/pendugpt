/**
 * PenduClipper — Editorial Interactions, Language Gate/Switcher, Marquees & Checkout
 */

const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_inside: "Inside",
    nav_workflow: "Workflow",
    nav_stack: "Free Stack",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_cta: "Get Guide — ₹499",

    hero_eyebrow: "GTA 6 CLIPPING PLAYBOOK",
    hero_title: '<span class="title-line">Clip GTA 6 Faster.</span><span class="title-line"><em class="serif-italic">Zero Paid AI Tools.</em></span>',
    hero_subtitle: "A practical digital guide showing how to find viral GTA 6 clips, auto-caption, edit, and publish Shorts & Reels using only free AI tools—no monthly subscriptions.",
    hero_cta_primary: "Get the Guide — ₹499",
    hero_cta_secondary: "See What’s Inside",
    hero_price_now: "₹499 one-time",
    hero_price_access: "• Lifetime access",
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
    pr_right_badge: "Complete Guide",
    pr_save: "75% OFF",
    pr_one_time: "one-time",
    pr_r1: "Full GTA 6 Clipping Guide (PDF + Notion)",
    pr_r2: "Complete ₹0/month AI Tool Setup",
    pr_r3: "50+ Copy-Paste Hook & Script Prompts",
    pr_r4: "Free SRT Caption & Audio Workflow",
    pr_r5: "Lifetime Updates + 7-Day Guarantee",
    pr_cta: "Get Instant Access — ₹499",
    pr_trust: "UPI • GPay • PhonePe • Cards • Instant Delivery",
    pr_q: "Questions before buying?",
    pr_email: "Email Support",

    faq_heading: 'Frequently Asked <em class="serif-italic">Questions.</em>',
    faq1_q: "Are the AI tools in the guide actually free?",
    faq1_a: "Yes. Every tool covered—local Whisper, Gemini free tier, DaVinci Resolve, CapCut free tier, OBS, Audacity, and Edge TTS—works at ₹0/month with no paid subscriptions or API billing.",
    faq2_q: "What do I get right after paying ₹499?",
    faq2_a: "You receive immediate access to the full PDF playbook, Notion workflow board, prompt library, caption workflow, and monetization checklist via email and instant download.",
    faq3_q: "Does this work on a regular laptop or phone?",
    faq3_a: "Yes. The guide includes both a Windows/Mac workflow and a lightweight browser + mobile workflow so you don’t need an expensive PC.",
    faq4_q: "Will the guide be updated as GTA 6 launches?",
    faq4_a: "Yes. Your ₹499 purchase includes all future updates when new trailers, gameplay footage, and GTA 6 launch updates drop.",
    faq5_q: "What is your refund policy?",
    faq5_a: "If you go through the guide and it doesn’t give you a working ₹0 AI clipping setup, email support within 7 days for a full ₹499 refund.",

    ft_heading: 'Start clipping GTA 6 <em class="serif-italic">for ₹0/mo.</em>',
    ft_sub: "Get the complete playbook at the ₹499 launch price instead of ₹2,000, and build your Shorts & Reels workflow without paying monthly AI bills.",
    ft_card_eyebrow: "INSTANT ACCESS",
    ft_l1: "PDF Playbook + Notion Hub",
    ft_l2: "100% Free AI Tool Stack",
    ft_l3: "50+ Viral Hook Prompts",
    ft_l4: "Lifetime Updates Included",
    ft_buy: "Buy Now — ₹499",
    ft_guarantee: "7-Day Money-Back Guarantee • Instant Delivery",

    sub_refund: "Refund Policy",
    sub_support: "Support",
    sub_terms: "Terms",
    sub_privacy: "Privacy",
    sub_disclaimer: "Independent creator guide. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.",

    co_eyebrow: "CHECKOUT",
    co_title: "GTA 6 Clipping Guide",
    co_item: "Complete Guide + ₹0 AI Stack",
    co_sub: "PDF + Notion Hub + Prompt Pack",
    co_name_label: "Name",
    co_email_label: "Delivery Email",
    co_pay_label: "Payment Method",
    co_submit: "Pay ₹499 & Download",
    co_err: "Please enter your name and a valid delivery email address.",
  },

  pa: {
    nav_home: "ਹੋਮ",
    nav_inside: "ਅੰਦਰ ਕੀ ਹੈ",
    nav_workflow: "ਤਰੀਕਾ",
    nav_stack: "ਮੁਫ਼ਤ ਟੂਲ",
    nav_pricing: "ਕੀਮਤ",
    nav_faq: "ਸਵਾਲ-ਜਵਾਬ",
    nav_cta: "ਗਾਈਡ ਲਓ — ₹499",

    hero_eyebrow: "GTA 6 ਕਲਿੱਪਿੰਗ ਪਲੇਬੁੱਕ",
    hero_title: '<span class="title-line">GTA 6 ਕਲਿੱਪ ਬਣਾਓ ਤੇਜ਼।</span><span class="title-line"><em class="serif-italic">ਬਿਨਾਂ ਪੈਸੇ AI ਟੂਲਜ਼।</em></span>',
    hero_subtitle: "ਇੱਕ ਪੂਰੀ ਡਿਜੀਟਲ ਗਾਈਡ ਜੋ ਸਿਖਾਉਂਦੀ ਹੈ ਕਿ ਸਿਰਫ਼ ਮੁਫ਼ਤ AI ਟੂਲਜ਼ ਨਾਲ GTA 6 ਦੇ ਵਾਇਰਲ ਕਲਿੱਪ ਕਿਵੇਂ ਲੱਭਣੇ, ਕੈਪਸ਼ਨ ਲਾਉਣੇ, ਐਡਿਟ ਕਰਨੇ ਤੇ Shorts/Reels ਪਾਉਣੇ ਹਨ — ਕੋਈ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਨਹੀਂ।",
    hero_cta_primary: "ਗਾਈਡ ਖਰੀਦੋ — ₹499",
    hero_cta_secondary: "ਅੰਦਰ ਕੀ ਮਿਲੇਗਾ",
    hero_price_now: "₹499 ਇੱਕ ਵਾਰ",
    hero_price_access: "• ਲਾਈਫ਼ਟਾਈਮ ਐਕਸੈਸ",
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
    pr_right_badge: "ਪੂਰੀ ਗਾਈਡ",
    pr_save: "75% ਛੋਟ",
    pr_one_time: "ਇੱਕ ਵਾਰ",
    pr_r1: "ਪੂਰੀ GTA 6 ਕਲਿੱਪਿੰਗ ਗਾਈਡ (PDF + Notion)",
    pr_r2: "ਪੂਰਾ ₹0/ਮਹੀਨਾ AI ਟੂਲ ਸੈੱਟਅੱਪ",
    pr_r3: "50+ ਕਾਪੀ-ਪੇਸਟ ਹੁੱਕ ਤੇ ਸਕ੍ਰਿਪਟ ਪ੍ਰੋਂਪਟ",
    pr_r4: "ਮੁਫ਼ਤ SRT ਕੈਪਸ਼ਨ ਤੇ ਆਡੀਓ ਵਰਕਫ਼ਲੋ",
    pr_r5: "ਲਾਈਫ਼ਟਾਈਮ ਅਪਡੇਟ + 7-ਦਿਨ ਗਾਰੰਟੀ",
    pr_cta: "ਤੁਰੰਤ ਐਕਸੈਸ ਲਓ — ₹499",
    pr_trust: "UPI • GPay • PhonePe • ਕਾਰਡ • ਤੁਰੰਤ ਡਿਲੀਵਰੀ",
    pr_q: "ਖਰੀਦਣ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਸਵਾਲ?",
    pr_email: "ਸਪੋਰਟ ਨੂੰ ਈਮੇਲ ਕਰੋ",

    faq_heading: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ <em class="serif-italic">ਸਵਾਲ।</em>',
    faq1_q: "ਕੀ ਗਾਈਡ ਵਿੱਚ ਦੱਸੇ ਸਾਰੇ AI ਟੂਲ ਵਾਕਈ ਮੁਫ਼ਤ ਹਨ?",
    faq1_a: "ਹਾਂ। ਲੋਕਲ Whisper, Gemini ਮੁਫ਼ਤ ਟੀਅਰ, DaVinci Resolve, CapCut ਫ੍ਰੀ, OBS, Audacity ਅਤੇ Edge TTS — ਸਾਰੇ ₹0/ਮਹੀਨੇ ਵਿੱਚ ਬਿਨਾਂ ਕਿਸੇ ਪੇਡ ਪਲਾਨ ਦੇ ਚੱਲਦੇ ਹਨ।",
    faq2_q: "₹499 ਭਰਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਮੈਨੂੰ ਕੀ ਮਿਲੇਗਾ?",
    faq2_a: "ਤੁਹਾਨੂੰ ਤੁਰੰਤ ਪੂਰੀ PDF ਪਲੇਬੁੱਕ, Notion ਵਰਕਫ਼ਲੋ ਬੋਰਡ, ਪ੍ਰੋਂਪਟ ਲਾਇਬ੍ਰੇਰੀ, ਕੈਪਸ਼ਨ ਸੈੱਟਅੱਪ ਅਤੇ ਮੋਨੇਟਾਈਜ਼ੇਸ਼ਨ ਚੈੱਕਲਿਸਟ ਈਮੇਲ ਤੇ ਡਾਊਨਲੋਡ ਰਾਹੀਂ ਮਿਲ ਜਾਵੇਗੀ।",
    faq3_q: "ਕੀ ਇਹ ਆਮ ਲੈਪਟਾਪ ਜਾਂ ਫ਼ੋਨ ’ਤੇ ਚੱਲ ਜਾਂਦਾ ਹੈ?",
    faq3_a: "ਹਾਂ। ਗਾਈਡ ਵਿੱਚ Windows/Mac ਦੇ ਨਾਲ-ਨਾਲ ਹਲਕਾ ਬ੍ਰਾਊਜ਼ਰ ਤੇ ਮੋਬਾਈਲ ਵਰਕਫ਼ਲੋ ਵੀ ਸ਼ਾਮਲ ਹੈ।",
    faq4_q: "ਕੀ GTA 6 ਲਾਂਚ ਹੋਣ ’ਤੇ ਗਾਈਡ ਅਪਡੇਟ ਹੋਵੇਗੀ?",
    faq4_a: "ਹਾਂ। ₹499 ਵਾਲੀ ਇੱਕ ਵਾਰ ਦੀ ਖਰੀਦ ਵਿੱਚ ਨਵੇਂ ਟ੍ਰੇਲਰ, ਗੇਮਪਲੇ ਅਤੇ ਲਾਂਚ ਅਪਡੇਟਸ ਮੁਫ਼ਤ ਮਿਲਦੇ ਰਹਿਣਗੇ।",
    faq5_q: "ਤੁਹਾਡੀ ਰਿਫ਼ੰਡ ਪਾਲਿਸੀ ਕੀ ਹੈ?",
    faq5_a: "ਜੇ ਗਾਈਡ ਦੇਖਣ ਤੋਂ ਬਾਅਦ ਤੁਹਾਨੂੰ ₹0 AI ਕਲਿੱਪਿੰਗ ਸੈੱਟਅੱਪ ਨਾ ਮਿਲੇ, ਤਾਂ 7 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਸਪੋਰਟ ’ਤੇ ਈਮੇਲ ਕਰਕੇ ਪੂਰੇ ₹499 ਵਾਪਸ ਲੈ ਸਕਦੇ ਹੋ।",

    ft_heading: '₹0/ਮਹੀਨੇ ਵਿੱਚ GTA 6 <em class="serif-italic">ਕਲਿੱਪਿੰਗ ਸ਼ੁਰੂ ਕਰੋ।</em>',
    ft_sub: "₹2,000 ਦੀ ਬਜਾਏ ₹499 ਦੀ ਲਾਂਚ ਕੀਮਤ ’ਤੇ ਪੂਰੀ ਗਾਈਡ ਲਓ ਅਤੇ ਬਿਨਾਂ ਮਹੀਨਾਵਾਰ AI ਬਿੱਲਾਂ ਦੇ ਆਪਣਾ Shorts ਤੇ Reels ਸਿਸਟਮ ਬਣਾਓ।",
    ft_card_eyebrow: "ਤੁਰੰਤ ਐਕਸੈਸ",
    ft_l1: "PDF ਪਲੇਬੁੱਕ + Notion ਹੱਬ",
    ft_l2: "100% ਮੁਫ਼ਤ AI ਟੂਲ ਸਟੈਕ",
    ft_l3: "50+ ਵਾਇਰਲ ਹੁੱਕ ਪ੍ਰੋਂਪਟ",
    ft_l4: "ਲਾਈਫ਼ਟਾਈਮ ਅਪਡੇਟ ਸ਼ਾਮਲ",
    ft_buy: "ਹੁਣੇ ਖਰੀਦੋ — ₹499",
    ft_guarantee: "7-ਦਿਨ ਮਨੀ-ਬੈਕ ਗਾਰੰਟੀ • ਤੁਰੰਤ ਡਿਲੀਵਰੀ",

    sub_refund: "ਰਿਫ਼ੰਡ ਪਾਲਿਸੀ",
    sub_support: "ਸਪੋਰਟ",
    sub_terms: "ਸ਼ਰਤਾਂ",
    sub_privacy: "ਪ੍ਰਾਈਵੇਸੀ",
    sub_disclaimer: "ਇੱਕ ਆਜ਼ਾਦ ਕ੍ਰਿਏਟਰ ਗਾਈਡ। Rockstar Games ਜਾਂ Take-Two Interactive ਨਾਲ ਕੋਈ ਅਧਿਕਾਰਤ ਸਬੰਧ ਨਹੀਂ।",

    co_eyebrow: "ਚੈੱਕਆਊਟ",
    co_title: "GTA 6 ਕਲਿੱਪਿੰਗ ਗਾਈਡ",
    co_item: "ਪੂਰੀ ਗਾਈਡ + ₹0 AI ਸਟੈਕ",
    co_sub: "PDF + Notion ਹੱਬ + ਪ੍ਰੋਂਪਟ ਪੈਕ",
    co_name_label: "ਨਾਮ",
    co_email_label: "ਡਿਲੀਵਰੀ ਈਮੇਲ",
    co_pay_label: "ਭੁਗਤਾਨ ਤਰੀਕਾ",
    co_submit: "₹499 ਭਰੋ ਤੇ ਡਾਊਨਲੋਡ ਕਰੋ",
    co_err: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਅਤੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਭਰੋ।",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSystem();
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
let activeLang = "en";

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
   2. WAAPI Infinite Horizontal Marquees (Earning Cards & Free Tool Ticker)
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
   5. Mobile Earning Cards Carousel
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
   6. Active Nav Pill State on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavTracking() {
  const sectionIds = ["top", "services", "steps", "stack", "pricing", "faq"];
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
   7. Checkout Modal (INR 499)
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

    // Replace with your live Razorpay / Cashfree / Gumroad / Lemon Squeezy URL:
    // window.location.href = "https://rzp.io/l/your-payment-link";
    statusBox.innerHTML =
      `<strong>Order ready (${selectedMethod} — ₹499)</strong><br/>` +
      `Prepared for <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}). ` +
      `Connect your live Razorpay, Cashfree, or Gumroad link in <code>script.js</code> to process payments.`;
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
