/**
 * PenduClipper — Dual-Language Video (Play Once with Music), All-Country Phone -> Razorpay -> WhatsApp & Sales Toast
 */

const RAZORPAY_KEY_ID = "rzp_live_TjWspxG8PkRKlr";
const SUPPORT_WHATSAPP = "917717526430";

const COUNTRY_CODES = [
  ["+91", "🇮🇳 India (+91)"],
  ["+1", "🇨🇦 Canada (+1)"],
  ["+1", "🇺🇸 United States (+1)"],
  ["+44", "🇬🇧 United Kingdom (+44)"],
  ["+61", "🇦🇺 Australia (+61)"],
  ["+971", "🇦🇪 UAE (+971)"],
  ["+64", "🇳🇿 New Zealand (+64)"],
  ["+65", "🇸🇬 Singapore (+65)"],
  ["+49", "🇩🇪 Germany (+49)"],
  ["+33", "🇫🇷 France (+33)"],
  ["+39", "🇮🇹 Italy (+39)"],
  ["+34", "🇪🇸 Spain (+34)"],
  ["+93", "🇦🇫 Afghanistan (+93)"],
  ["+355", "🇦🇱 Albania (+355)"],
  ["+213", "🇩🇿 Algeria (+213)"],
  ["+376", "🇦🇩 Andorra (+376)"],
  ["+244", "🇦🇴 Angola (+244)"],
  ["+54", "🇦🇷 Argentina (+54)"],
  ["+374", "🇦🇲 Armenia (+374)"],
  ["+43", "🇦🇹 Austria (+43)"],
  ["+994", "🇦🇿 Azerbaijan (+994)"],
  ["+973", "🇧🇭 Bahrain (+973)"],
  ["+880", "🇧🇩 Bangladesh (+880)"],
  ["+375", "🇧🇾 Belarus (+375)"],
  ["+32", "🇧🇪 Belgium (+32)"],
  ["+501", "🇧🇿 Belize (+501)"],
  ["+229", "🇧🇯 Benin (+229)"],
  ["+975", "🇧🇹 Bhutan (+975)"],
  ["+591", "🇧🇴 Bolivia (+591)"],
  ["+387", "🇧🇦 Bosnia & Herzegovina (+387)"],
  ["+267", "🇧🇼 Botswana (+267)"],
  ["+55", "🇧🇷 Brazil (+55)"],
  ["+673", "🇧🇳 Brunei (+673)"],
  ["+359", "🇧🇬 Bulgaria (+359)"],
  ["+226", "🇧🇫 Burkina Faso (+226)"],
  ["+257", "🇧🇮 Burundi (+257)"],
  ["+855", "🇰🇭 Cambodia (+855)"],
  ["+237", "🇨🇲 Cameroon (+237)"],
  ["+238", "🇨🇻 Cape Verde (+238)"],
  ["+236", "🇨🇫 Central African Republic (+236)"],
  ["+235", "🇹🇩 Chad (+235)"],
  ["+56", "🇨🇱 Chile (+56)"],
  ["+86", "🇨🇳 China (+86)"],
  ["+57", "🇨🇴 Colombia (+57)"],
  ["+269", "🇰🇲 Comoros (+269)"],
  ["+242", "🇨🇬 Congo (+242)"],
  ["+506", "🇨🇷 Costa Rica (+506)"],
  ["+385", "🇭🇷 Croatia (+385)"],
  ["+53", "🇨🇺 Cuba (+53)"],
  ["+357", "🇨🇾 Cyprus (+357)"],
  ["+420", "🇨🇿 Czech Republic (+420)"],
  ["+45", "🇩🇰 Denmark (+45)"],
  ["+253", "🇩🇯 Djibouti (+253)"],
  ["+593", "🇪🇨 Ecuador (+593)"],
  ["+20", "🇪🇬 Egypt (+20)"],
  ["+503", "🇸🇻 El Salvador (+503)"],
  ["+372", "🇪🇪 Estonia (+372)"],
  ["+251", "🇪🇹 Ethiopia (+251)"],
  ["+679", "🇫🇯 Fiji (+679)"],
  ["+358", "🇫🇮 Finland (+358)"],
  ["+241", "🇬🇦 Gabon (+241)"],
  ["+220", "🇬🇲 Gambia (+220)"],
  ["+995", "🇬🇪 Georgia (+995)"],
  ["+233", "🇬🇭 Ghana (+233)"],
  ["+30", "🇬🇷 Greece (+30)"],
  ["+502", "🇬🇹 Guatemala (+502)"],
  ["+224", "🇬🇳 Guinea (+224)"],
  ["+592", "🇬🇾 Guyana (+592)"],
  ["+509", "🇭🇹 Haiti (+509)"],
  ["+504", "🇭🇳 Honduras (+504)"],
  ["+852", "🇭🇰 Hong Kong (+852)"],
  ["+36", "🇭🇺 Hungary (+36)"],
  ["+354", "🇮🇸 Iceland (+354)"],
  ["+62", "🇮🇩 Indonesia (+62)"],
  ["+98", "🇮🇷 Iran (+98)"],
  ["+964", "🇮🇶 Iraq (+964)"],
  ["+353", "🇮🇪 Ireland (+353)"],
  ["+972", "🇮🇱 Israel (+972)"],
  ["+81", "🇯🇵 Japan (+81)"],
  ["+962", "🇯🇴 Jordan (+962)"],
  ["+7", "🇰🇿 Kazakhstan (+7)"],
  ["+254", "🇰🇪 Kenya (+254)"],
  ["+965", "🇰🇼 Kuwait (+965)"],
  ["+996", "🇰🇬 Kyrgyzstan (+996)"],
  ["+856", "🇱🇦 Laos (+856)"],
  ["+371", "🇱🇻 Latvia (+371)"],
  ["+961", "🇱🇧 Lebanon (+961)"],
  ["+266", "🇱🇸 Lesotho (+266)"],
  ["+231", "🇱🇷 Liberia (+231)"],
  ["+218", "🇱🇾 Libya (+218)"],
  ["+423", "🇱🇮 Liechtenstein (+423)"],
  ["+370", "🇱🇹 Lithuania (+370)"],
  ["+352", "🇱🇺 Luxembourg (+352)"],
  ["+853", "🇲🇴 Macau (+853)"],
  ["+261", "🇲🇬 Madagascar (+261)"],
  ["+265", "🇲🇼 Malawi (+265)"],
  ["+60", "🇲🇾 Malaysia (+60)"],
  ["+960", "🇲🇻 Maldives (+960)"],
  ["+223", "🇲🇱 Mali (+223)"],
  ["+356", "🇲🇹 Malta (+356)"],
  ["+222", "🇲🇷 Mauritania (+222)"],
  ["+230", "🇲🇺 Mauritius (+230)"],
  ["+52", "🇲🇽 Mexico (+52)"],
  ["+373", "🇲🇩 Moldova (+373)"],
  ["+377", "🇲🇨 Monaco (+377)"],
  ["+976", "🇲🇳 Mongolia (+976)"],
  ["+382", "🇲🇪 Montenegro (+382)"],
  ["+212", "🇲🇦 Morocco (+212)"],
  ["+258", "🇲🇿 Mozambique (+258)"],
  ["+95", "🇲🇲 Myanmar (+95)"],
  ["+264", "🇳🇦 Namibia (+264)"],
  ["+977", "🇳🇵 Nepal (+977)"],
  ["+31", "🇳🇱 Netherlands (+31)"],
  ["+505", "🇳🇮 Nicaragua (+505)"],
  ["+227", "🇳🇪 Niger (+227)"],
  ["+234", "🇳🇬 Nigeria (+234)"],
  ["+47", "🇳🇴 Norway (+47)"],
  ["+968", "🇴🇲 Oman (+968)"],
  ["+92", "🇵🇰 Pakistan (+92)"],
  ["+507", "🇵🇦 Panama (+507)"],
  ["+675", "🇵🇬 Papua New Guinea (+675)"],
  ["+595", "🇵🇾 Paraguay (+595)"],
  ["+51", "🇵🇪 Peru (+51)"],
  ["+63", "🇵🇭 Philippines (+63)"],
  ["+48", "🇵🇱 Poland (+48)"],
  ["+351", "🇵🇹 Portugal (+351)"],
  ["+974", "🇶🇦 Qatar (+974)"],
  ["+40", "🇷🇴 Romania (+40)"],
  ["+7", "🇷🇺 Russia (+7)"],
  ["+250", "🇷🇼 Rwanda (+250)"],
  ["+966", "🇸🇦 Saudi Arabia (+966)"],
  ["+221", "🇸🇳 Senegal (+221)"],
  ["+381", "🇷🇸 Serbia (+381)"],
  ["+248", "🇸🇨 Seychelles (+248)"],
  ["+232", "🇸🇱 Sierra Leone (+232)"],
  ["+421", "🇸🇰 Slovakia (+421)"],
  ["+386", "🇸🇮 Slovenia (+386)"],
  ["+252", "🇸🇴 Somalia (+252)"],
  ["+27", "🇿🇦 South Africa (+27)"],
  ["+82", "🇰🇷 South Korea (+82)"],
  ["+94", "🇱🇰 Sri Lanka (+94)"],
  ["+249", "🇸🇩 Sudan (+249)"],
  ["+597", "🇸🇷 Suriname (+597)"],
  ["+46", "🇸🇪 Sweden (+46)"],
  ["+41", "🇨🇭 Switzerland (+41)"],
  ["+963", "🇸🇾 Syria (+963)"],
  ["+886", "🇹🇼 Taiwan (+886)"],
  ["+992", "🇹🇯 Tajikistan (+992)"],
  ["+255", "🇹🇿 Tanzania (+255)"],
  ["+66", "🇹🇭 Thailand (+66)"],
  ["+228", "🇹🇬 Togo (+228)"],
  ["+216", "🇹🇳 Tunisia (+216)"],
  ["+90", "🇹🇷 Turkey (+90)"],
  ["+993", "🇹🇲 Turkmenistan (+993)"],
  ["+256", "🇺🇬 Uganda (+256)"],
  ["+380", "🇺🇦 Ukraine (+380)"],
  ["+598", "🇺🇾 Uruguay (+598)"],
  ["+998", "🇺🇿 Uzbekistan (+998)"],
  ["+58", "🇻🇪 Venezuela (+58)"],
  ["+84", "🇻🇳 Vietnam (+84)"],
  ["+967", "🇾🇪 Yemen (+967)"],
  ["+260", "🇿🇲 Zambia (+260)"],
  ["+263", "🇿🇼 Zimbabwe (+263)"],
];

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
    vid_play: "Watch Guide Video",
    vid_unmute: "🔊 Tap for Music & Sound",
    under_1: "Complete Punjabi Clipping Guide",
    under_2: "PC, Laptop & Mobile Friendly",
    under_3: "Instant Access After ₹499 Payment",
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
    inc1_t: "Complete Guide on Clipping in Punjabi",
    inc1_d: "Clear step-by-step video lessons in simple Punjabi covering everything from picking GTA 6 clips to scaling views.",
    inc2_t: "Free AI Tool Setup in PC or Laptop",
    inc2_d: "Exact walkthrough to install and run free local AI clipping, transcription, and editing tools on Windows or Mac for ₹0.",
    inc3_t: "Use Free Clipping Tool in Mobile",
    inc3_d: "Full mobile workflow so you can clip, auto-caption, and export viral GTA 6 Shorts straight from your phone.",
    inc4_t: "How to Find & Join Campaigns",
    inc4_d: "Step-by-step guide to discovering active creator clipping campaigns, qualifying fast, and getting paid per view.",
    inc5_t: "How to Earn Without Campaigns",
    inc5_d: "Build your own Shorts & Reels revenue stream independently through creator funds, sponsorships, and digital funnels.",
    inc6_t: "24/7 Support for AI Tools Setup",
    inc6_d: "Stuck installing a free AI tool or setting up captions? Get dedicated 24/7 WhatsApp support whenever you need help.",
    inc7_t: "Lifetime Access to the Guide",
    inc7_d: "Pay ₹499 once and keep permanent access—including every future GTA 6 Trailer 2 and launch-day update.",
    inc8_t: "Instant Access After Payment",
    inc8_d: "Right after Razorpay payment completes, you are redirected to WhatsApp with your receipt for immediate delivery.",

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
    co_mobile_label: "WhatsApp / Phone Number",
    co_submit: "Proceed to Pay ₹499",
    co_retry_title: "Payment window closed before completion",
    co_retry_sub: "No amount was charged. Click below to open the payment page again.",
    co_retry_btn: "Do Payment Again — ₹499",
    co_err: "Please enter a valid phone number (10 digits for India).",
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
    vid_play: "ਗਾਈਡ ਵੀਡੀਓ ਦੇਖੋ",
    vid_unmute: "🔊 ਆਵਾਜ਼ ਤੇ ਮਿਊਜ਼ਿਕ ਨਾਲ ਚਲਾਓ",
    under_1: "ਪੰਜਾਬੀ ਵਿੱਚ ਪੂਰੀ ਕਲਿੱਪਿੰਗ ਗਾਈਡ",
    under_2: "PC, ਲੈਪਟਾਪ ਤੇ ਮੋਬਾਈਲ ’ਤੇ ਚੱਲੇ",
    under_3: "₹499 ਭੁਗਤਾਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਐਕਸੈਸ",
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
    inc1_t: "ਪੰਜਾਬੀ ਵਿੱਚ ਕਲਿੱਪਿੰਗ ਦੀ ਪੂਰੀ ਗਾਈਡ",
    inc1_d: "GTA 6 ਕਲਿੱਪ ਚੁਣਨ ਤੋਂ ਲੈ ਕੇ ਵਿਊਜ਼ ਵਧਾਉਣ ਤੱਕ ਸੌਖੀ ਪੰਜਾਬੀ ਵਿੱਚ ਪੂਰੀ ਸਟੈੱਪ-ਬਾਈ-ਸਟੈੱਪ ਵੀਡੀਓ ਗਾਈਡ।",
    inc2_t: "PC ਜਾਂ ਲੈਪਟਾਪ ਵਿੱਚ ਮੁਫ਼ਤ AI ਟੂਲ ਸੈੱਟਅੱਪ",
    inc2_d: "Windows ਜਾਂ Mac ’ਤੇ ₹0 ਵਿੱਚ ਮੁਫ਼ਤ ਲੋਕਲ AI ਕਲਿੱਪਿੰਗ ਤੇ ਐਡਿਟਿੰਗ ਟੂਲਜ਼ ਇੰਸਟਾਲ ਕਰਨ ਦਾ ਪੂਰਾ ਤਰੀਕਾ।",
    inc3_t: "ਮੋਬਾਈਲ ’ਤੇ ਮੁਫ਼ਤ ਕਲਿੱਪਿੰਗ ਟੂਲ ਦੀ ਵਰਤੋਂ",
    inc3_d: "ਪੂਰਾ ਮੋਬਾਈਲ ਵਰਕਫ਼ਲੋ ਤਾਂ ਜੋ ਤੁਸੀਂ ਸਿੱਧਾ ਫ਼ੋਨ ਤੋਂ ਹੀ GTA 6 ਦੇ ਵਾਇਰਲ Shorts ਬਣਾ ਸਕੋ।",
    inc4_t: "ਕੈਂਪੇਨ ਕਿਵੇਂ ਲੱਭਣੇ ਤੇ ਜੁਆਇਨ ਕਰਨੇ",
    inc4_d: "ਐਕਟਿਵ ਕ੍ਰਿਏਟਰ ਕਲਿੱਪਿੰਗ ਕੈਂਪੇਨ ਲੱਭਣ, ਜਲਦੀ ਅਪਰੂਵ ਹੋਣ ਤੇ ਪ੍ਰਤੀ-ਵਿਊ ਕਮਾਈ ਕਰਨ ਦਾ ਪੂਰਾ ਤਰੀਕਾ।",
    inc5_t: "ਕੈਂਪੇਨ ਤੋਂ ਬਿਨਾਂ ਕਮਾਈ ਕਿਵੇਂ ਕਰਨੀ",
    inc5_d: "ਕ੍ਰਿਏਟਰ ਫ਼ੰਡ, ਸਪਾਂਸਰਸ਼ਿਪ ਤੇ ਡਿਜੀਟਲ ਫ਼ਨਲ ਰਾਹੀਂ ਆਪਣੇ Shorts/Reels ਚੈਨਲ ਤੋਂ ਸੁਤੰਤਰ ਕਮਾਈ ਕਰੋ।",
    inc6_t: "AI ਟੂਲਜ਼ ਸੈੱਟਅੱਪ ਲਈ 24/7 ਸਪੋਰਟ",
    inc6_d: "ਕੋਈ ਵੀ ਮੁਫ਼ਤ AI ਟੂਲ ਇੰਸਟਾਲ ਕਰਨ ਵਿੱਚ ਦਿੱਕਤ ਆਵੇ ਤਾਂ 24/7 WhatsApp ਸਪੋਰਟ ਹਮੇਸ਼ਾ ਤਿਆਰ ਹੈ।",
    inc7_t: "ਗਾਈਡ ਦਾ ਲਾਈਫ਼ਟਾਈਮ ਐਕਸੈਸ",
    inc7_d: "₹499 ਇੱਕ ਵਾਰ ਭਰੋ ਤੇ ਹਮੇਸ਼ਾ ਲਈ ਐਕਸੈਸ ਰੱਖੋ — ਆਉਣ ਵਾਲੇ GTA 6 ਲਾਂਚ ਅਪਡੇਟਸ ਸਮੇਤ।",
    inc8_t: "ਭੁਗਤਾਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਐਕਸੈਸ",
    inc8_d: "Razorpay ਭੁਗਤਾਨ ਪੂਰਾ ਹੁੰਦਿਆਂ ਹੀ ਰਸੀਦ ਸਮੇਤ WhatsApp ’ਤੇ ਰੀਡਾਇਰੈਕਟ ਹੋ ਕੇ ਤੁਰੰਤ ਐਕਸੈਸ ਮਿਲਦਾ ਹੈ।",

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
    co_mobile_label: "WhatsApp / ਫ਼ੋਨ ਨੰਬਰ",
    co_submit: "₹499 ਭੁਗਤਾਨ ਲਈ ਅੱਗੇ ਵਧੋ",
    co_retry_title: "ਭੁਗਤਾਨ ਪੂਰਾ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਵਿੰਡੋ ਬੰਦ ਹੋ ਗਈ",
    co_retry_sub: "ਕੋਈ ਪੈਸੇ ਨਹੀਂ ਕੱਟੇ ਗਏ। ਭੁਗਤਾਨ ਪੇਜ ਦੁਬਾਰਾ ਖੋਲ੍ਹਣ ਲਈ ਹੇਠਾਂ ਕਲਿੱਕ ਕਰੋ।",
    co_retry_btn: "ਦੁਬਾਰਾ ਭੁਗਤਾਨ ਕਰੋ — ₹499",
    co_err: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫ਼ੋਨ ਨੰਬਰ ਭਰੋ (ਭਾਰਤ ਲਈ 10 ਅੰਕ)।",
  },
};

let activeLang = "en";
let videoControlsApi = null;

document.addEventListener("DOMContentLoaded", () => {
  videoControlsApi = initHeroVideo();
  initLanguageSystem();
  initCountryCodes();
  initWordReveals();
  initFadeReveals();
  initHorizontalMarquees();
  initFaqAccordions();
  initMobileNav();
  initActiveNavTracking();
  initCheckoutModal();
  initSalesToast();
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
    applyLanguage(saved, false, false);
  } else if (gate) {
    gate.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  chooseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.chooseLang === "pa" ? "pa" : "en";
      applyLanguage(lang, true, true);
      if (gate) {
        gate.setAttribute("hidden", "");
        document.body.style.overflow = "";
      }
    });
  });

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.setLang === "pa" ? "pa" : "en";
      applyLanguage(lang, true, true);
    });
  });
}

function applyLanguage(lang, persist, playWithSoundGesture = false) {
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

  videoControlsApi?.setLanguageVideo(lang, playWithSoundGesture);
}

/* --------------------------------------------------------------------------
   1. Hero Video: Language-Matched Source, Play Once With Music -> Pause -> Click Play
   -------------------------------------------------------------------------- */
function initHeroVideo() {
  const video = document.getElementById("hero-video");
  const source = document.getElementById("hero-video-src");
  const overlay = document.getElementById("video-overlay-ctrl");
  const playBtn = document.getElementById("video-play-btn");
  const soundBtn = document.getElementById("video-sound-btn");
  if (!video || !source || !overlay || !playBtn) return null;

  const baseAssetPrefix = (document.querySelector('link[rel="icon"]')?.getAttribute("href") || "assets/punjab-logo.png")
    .replace(/punjab-logo\.png.*$/, "");

  let currentVideoKey = "";
  let userTriggered = false;

  function getMediaForLang(lang) {
    if (lang === "en") {
      return {
        src: `${baseAssetPrefix}gta6-clipping-guide-16x9-hi.mp4`,
        poster: `${baseAssetPrefix}gta6-clipping-guide-16x9-hi-cover.jpg`,
      };
    }
    return {
      src: `${baseAssetPrefix}gta6-clipping-guide-16x9.mp4`,
      poster: `${baseAssetPrefix}gta6-clipping-guide-16x9-cover.jpg`,
    };
  }

  function tryPlayOnce(withSoundGesture) {
    video.loop = false;
    video.controls = false;
    video.currentTime = 0;

    if (withSoundGesture) {
      video.muted = false;
      video.volume = 1;
      overlay.setAttribute("hidden", "");
      if (soundBtn) soundBtn.setAttribute("hidden", "");
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          video.muted = true;
          video.play().then(() => {
            if (soundBtn) soundBtn.removeAttribute("hidden");
          }).catch(() => {
            overlay.removeAttribute("hidden");
          });
        });
      }
    } else {
      // On reload without a click gesture, try unmuted first; fallback cleanly to muted + sound badge
      video.muted = false;
      video.volume = 1;
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          video.muted = true;
          video.play().then(() => {
            if (soundBtn) soundBtn.removeAttribute("hidden");
          }).catch(() => {
            overlay.removeAttribute("hidden");
          });
        });
      }
    }
  }

  function setLanguageVideo(lang, fromUserGesture) {
    const media = getMediaForLang(lang);
    const changed = currentVideoKey !== media.src;
    if (changed) {
      currentVideoKey = media.src;
      video.poster = media.poster;
      source.src = media.src;
      video.load();
    }

    // Only auto-start on initial load or when user explicitly picks/switches language
    const gateVisible = !document.getElementById("lang-gate")?.hasAttribute("hidden");
    if (!gateVisible || fromUserGesture) {
      tryPlayOnce(fromUserGesture);
    }
  }

  // Pause automatically when the single initial play finishes; wait for explicit button click
  video.addEventListener("ended", () => {
    video.pause();
    video.controls = false;
    if (soundBtn) soundBtn.setAttribute("hidden", "");
    overlay.removeAttribute("hidden");
  });

  function startUserPlayback() {
    userTriggered = true;
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;
    video.controls = true;
    overlay.setAttribute("hidden", "");
    if (soundBtn) soundBtn.setAttribute("hidden", "");
    video.play().catch(() => {});
  }

  playBtn.addEventListener("click", startUserPlayback);
  soundBtn?.addEventListener("click", startUserPlayback);

  return { setLanguageVideo };
}

/* --------------------------------------------------------------------------
   2. Populate All Country Codes
   -------------------------------------------------------------------------- */
function initCountryCodes() {
  const select = document.getElementById("buyer-code");
  if (!select) return;
  select.innerHTML = COUNTRY_CODES.map(
    ([code, label]) => `<option value="${code}">${escapeHtml(label)}</option>`
  ).join("");
  select.value = "+91";
}

/* --------------------------------------------------------------------------
   3. Word-by-Word Staggered Scroll Reveals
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
   4. WAAPI Infinite Horizontal Marquee (Free Tool Ticker)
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
   5. FAQ Accordion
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
   6. Mobile Navigation Drawer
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
   7. Active Nav Pill State on Scroll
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
   8. Phone-Only Join Modal -> Clear Razorpay Page -> Retry Button -> WhatsApp
   -------------------------------------------------------------------------- */
function initCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("checkout-close");
  const openBtns = document.querySelectorAll("[data-open-checkout]");
  const form = document.getElementById("checkout-form");
  const submitBtn = document.getElementById("checkout-submit-btn");
  const retryBox = document.getElementById("checkout-retry-box");
  const retryBtn = document.getElementById("checkout-retry-btn");
  const statusBox = document.getElementById("checkout-status");

  if (!modal || !form) return;

  let lastPhone = { code: "+91", rawMobile: "" };

  function openModal() {
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    statusBox.setAttribute("hidden", "");
    document.getElementById("buyer-mobile")?.focus();
  }

  function closeModal() {
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      retryBox?.setAttribute("hidden", "");
      submitBtn?.removeAttribute("hidden");
      openModal();
    });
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

  function buildWhatsAppConfirmationUrl({ phone, paymentId }) {
    const timeStr = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

    const msg =
      `✅ *PenduClipper — GTA 6 Clipping Guide Payment Confirmed* ✅\n\n` +
      `📱 *WhatsApp / Phone Number:* ${phone}\n` +
      `💳 *Amount Paid:* ₹499 (One-Time Offer — Slashed from ₹2,000)\n` +
      `🆔 *Razorpay Payment ID:* ${paymentId}\n` +
      `📅 *Date & Time:* ${timeStr}\n` +
      `📚 *Product:* GTA 6 Clipping Guide (${activeLang === "pa" ? "Punjabi" : "English"}) + Free AI Tools Stack\n\n` +
      `Please send my instant guide access and 24/7 AI setup support link!`;

    return `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  }

  function showPaymentRetry(reasonText) {
    openModal();
    if (retryBox) {
      const subEl = document.getElementById("checkout-retry-sub");
      if (subEl && reasonText) subEl.textContent = reasonText;
      retryBox.removeAttribute("hidden");
    }
    submitBtn?.setAttribute("hidden", "");
  }

  function handlePaymentSuccess(details) {
    openModal();
    retryBox?.setAttribute("hidden", "");
    submitBtn?.setAttribute("hidden", "");
    const waUrl = buildWhatsAppConfirmationUrl(details);

    statusBox.innerHTML =
      `<strong>Payment Confirmed (${escapeHtml(details.paymentId)})!</strong><br/>` +
      `Redirecting you to WhatsApp with your receipt for instant guide delivery...` +
      `<a class="wa-btn" href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp Confirmation</a>`;
    statusBox.removeAttribute("hidden");

    window.setTimeout(() => {
      window.location.href = waUrl;
    }, 1500);
  }

  function launchRazorpay(code, rawMobile) {
    if (typeof window.Razorpay !== "function") {
      statusBox.textContent = "Unable to load Razorpay payment page. Please check your internet connection and retry.";
      statusBox.removeAttribute("hidden");
      return;
    }

    const fullPhone = `${code}${rawMobile}`;
    const displayPhone = `${code} ${rawMobile}`;

    // Hide our checkout backdrop so Razorpay's payment page displays clearly on top
    closeModal();

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: 49900,
      currency: "INR",
      name: "PenduClipper",
      description: "GTA 6 Clipping Guide (One-Time ₹499)",
      image: document.querySelector('link[rel="icon"]')?.href || "assets/punjab-logo.png",
      prefill: {
        contact: fullPhone,
      },
      notes: {
        product: "PenduClipper GTA 6 Clipping Guide",
        whatsapp: displayPhone,
        language: activeLang,
      },
      theme: {
        color: "#3b82f6",
        backdrop_color: "rgba(5, 8, 16, 0.88)",
      },
      config: {
        display: {
          blocks: {
            upi: {
              name: "Instant UPI & QR (GPay / PhonePe / Paytm / BHIM)",
              instruments: [
                {
                  method: "upi",
                  flows: ["intent", "qr", "collect"],
                  apps: ["phonepe", "google_pay", "paytm", "bhim"],
                },
              ],
            },
            cards_and_more: {
              name: "Cards, NetBanking & Wallets",
              instruments: [
                { method: "card" },
                { method: "netbanking" },
                { method: "wallet" },
              ],
            },
          },
          sequence: ["block.upi", "block.cards_and_more"],
          preferences: { show_default_blocks: true },
        },
      },
      modal: {
        confirm_close: false,
        backdropclose: true,
        escape: true,
        handleback: true,
        ondismiss: () => {
          const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
          showPaymentRetry(dict.co_retry_sub);
        },
      },
      handler: (response) => {
        const payId = response?.razorpay_payment_id || `pay_${Date.now().toString(36)}`;
        handlePaymentSuccess({
          phone: displayPhone,
          paymentId: payId,
        });
      },
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        const reason = resp?.error?.description || "Payment was not completed. Click below to try again.";
        showPaymentRetry(reason);
      });
      rzp.open();
    } catch (err) {
      showPaymentRetry("Could not open the Razorpay payment page. Click below to try again.");
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("buyer-code")?.value || "+91";
    const rawMobile = (document.getElementById("buyer-mobile")?.value || "").replace(/\D/g, "");
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;

    const valid = code === "+91" ? rawMobile.length === 10 : rawMobile.length >= 7 && rawMobile.length <= 15;
    if (!valid) {
      statusBox.textContent = dict.co_err;
      statusBox.removeAttribute("hidden");
      return;
    }

    statusBox.setAttribute("hidden", "");
    lastPhone = { code, rawMobile };
    launchRazorpay(code, rawMobile);
  });

  retryBtn?.addEventListener("click", () => {
    if (lastPhone.rawMobile) {
      launchRazorpay(lastPhone.code, lastPhone.rawMobile);
    } else {
      retryBox?.setAttribute("hidden", "");
      submitBtn?.removeAttribute("hidden");
    }
  });
}

/* --------------------------------------------------------------------------
   9. Random Non-Repeated Buyer Notification Popup Toast
   -------------------------------------------------------------------------- */
function initSalesToast() {
  const toast = document.getElementById("sales-toast");
  const initialsEl = document.getElementById("sales-toast-initials");
  const nameEl = document.getElementById("sales-toast-name");
  const metaEl = document.getElementById("sales-toast-meta");
  const timeEl = document.getElementById("sales-toast-time");
  const closeBtn = document.getElementById("sales-toast-close");
  if (!toast || !nameEl) return;

  const buyers = [
    { name: "Gurwinder Singh", city: "Ludhiana", initials: "GS" },
    { name: "Harpreet Kaur", city: "Amritsar", initials: "HK" },
    { name: "Manpreet Singh", city: "Mohali", initials: "MS" },
    { name: "Jasleen Kaur", city: "Patiala", initials: "JK" },
    { name: "Amritpal Singh", city: "Jalandhar", initials: "AS" },
    { name: "Simranjit Kaur", city: "Bathinda", initials: "SK" },
    { name: "Dilpreet Singh", city: "Chandigarh", initials: "DS" },
    { name: "Sukhmanpreet Kaur", city: "Brampton", initials: "SK" },
    { name: "Arshdeep Singh", city: "Surrey", initials: "AS" },
    { name: "Komalpreet Kaur", city: "Moga", initials: "KK" },
    { name: "Prabhjot Singh", city: "Hoshiarpur", initials: "PS" },
    { name: "Navdeep Kaur", city: "Sangrur", initials: "NK" },
  ];

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let deck = shuffle(buyers);
  let idx = 0;
  let dismissed = false;
  let hideTimer = null;
  let loopTimer = null;

  closeBtn?.addEventListener("click", () => {
    dismissed = true;
    toast.classList.remove("is-visible");
    clearTimeout(hideTimer);
    clearTimeout(loopTimer);
  });

  function showNext() {
    if (dismissed) return;
    if (idx >= deck.length) {
      deck = shuffle(buyers);
      idx = 0;
    }

    const buyer = deck[idx];
    idx += 1;
    const mins = Math.floor(Math.random() * 14) + 2;

    if (initialsEl) initialsEl.textContent = buyer.initials;
    nameEl.textContent = `${buyer.name} • ${buyer.city}`;
    if (metaEl) {
      metaEl.textContent =
        activeLang === "pa"
          ? "GTA 6 ਕਲਿੱਪਿੰਗ ਗਾਈਡ ਵਿੱਚ ਸ਼ਾਮਲ (₹499)"
          : "Joined GTA 6 Clipping Guide (₹499)";
    }
    if (timeEl) {
      timeEl.textContent = activeLang === "pa" ? `${mins} ਮਿੰਟ ਪਹਿਲਾਂ` : `${mins} mins ago`;
    }

    toast.classList.add("is-visible");
    hideTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      loopTimer = window.setTimeout(showNext, 7500);
    }, 4800);
  }

  loopTimer = window.setTimeout(showNext, 4500);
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
