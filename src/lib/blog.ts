export interface BlogSection { heading: string; paragraphs: string[]; bullets?: string[] }
export interface BlogPost {
  slug: string; title: string; description: string; lang: "bn" | "en";
  category: string; date: string; readingMinutes: number; keywords: string[];
  image: string; imageAlt: string;
  intro: string; sections: BlogSection[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "facebook-ads-creative-targeting-bangla-guide",
    image: "/images/blog/facebook-ads-creative-targeting.jpg",
    imageAlt: "Smartphone on a tripod recording a product video creative for a Facebook Ads campaign",
    title: "Facebook Ads-এ টার্গেটিং আর আগের মতো কাজ করে না: এখন ক্রিয়েটিভই টার্গেটিং",
    description: "Meta-র Advantage+ যুগে interest targeting দিয়ে আগের মতো রেজাল্ট আসে না কেন, আর বাংলাদেশের e-commerce ব্যবসায়ীরা কীভাবে ভালো video creative দিয়ে সঠিক ক্রেতার কাছে পৌঁছাবেন — সহজ বাংলায় বাস্তব গাইড।",
    lang: "bn", category: "Facebook Ads", date: "2026-12-30", readingMinutes: 8,
    keywords: ["facebook ads creative targeting", "meta advantage+ audience bangladesh", "ফেসবুক অ্যাডস টার্গেটিং", "ad creative bangladesh", "facebook ads expert bangladesh"],
    intro: "“আগে interest দিয়ে টার্গেট করলেই সেল আসত, এখন আসে না কেন?” — ২০২৬ সালে বাংলাদেশের প্রায় প্রতিটা f-commerce ব্যবসায়ীর মুখে এই প্রশ্ন। উত্তরটা অস্বস্তিকর কিন্তু সত্যি: Meta এখন নিজেই সিদ্ধান্ত নেয় আপনার ad কাকে দেখাবে। আপনি interest বেছে দিলেও সেটা এখন শুধু একটা পরামর্শ, বাধ্যতামূলক নির্দেশ নয়। তাহলে আপনার হাতে আসল নিয়ন্ত্রণ কোথায়? আপনার creative-এ — অর্থাৎ ad-এর ভিডিও, ছবি আর কথায়। এই গাইডে বুঝিয়ে বলছি কী বদলেছে, আর ছোট বাজেটে কীভাবে এই বদলের সুবিধা নেবেন।",
    sections: [
      { heading: "আসলে কী বদলেছে Meta Ads-এ?", paragraphs: ["আগে Ads Manager-এ interest, behaviour, বয়স, এলাকা — সবকিছু খুঁটিয়ে বেছে দেওয়া যেত, আর Meta মোটামুটি সেই গণ্ডির মধ্যেই ad দেখাত। এখন Advantage+ audience চালু থাকলে আপনার দেওয়া interest শুধু শুরুর ইঙ্গিত হিসেবে কাজ করে। Meta-র AI দেখে কে আপনার ad-এ থামছে, ক্লিক করছে, অর্ডার করছে — তারপর সেই ধরনের মানুষের কাছেই বেশি করে ad পৌঁছে দেয়, আপনার বেছে দেওয়া interest-এর বাইরেও।", "এর মানে এই নয় যে টার্গেটিং একদম মরে গেছে। এলাকা (কোথায় ডেলিভারি দিতে পারবেন), সর্বনিম্ন বয়স, আর নিজের পুরনো ক্রেতাদের বাদ দেওয়ার মতো সেটিং এখনো শক্তভাবে কাজ করে। দুর্বল হয়ে গেছে শুধু interest-এর উপর অতিরিক্ত ভরসা। দশটা ছোট ছোট ad set বানিয়ে প্রতিটায় আলাদা interest দেওয়ার পুরনো কৌশল এখন বাজেটকে টুকরো করে ফেলে, আর প্রতিটা টুকরো এত ছোট হয় যে Meta শিখতেই পারে না।"] },
      { heading: "ক্রিয়েটিভই কেন এখন টার্গেটিং?", paragraphs: ["ভাবুন তো: একই পণ্যের দুটো ad। একটায় শুধু পণ্যের ছবি আর “অর্ডার করুন” লেখা। আরেকটায় একজন মানুষ ক্যামেরার সামনে নিজের সমস্যার কথা বলছে — “রান্নাঘরে পেঁয়াজ কাটতে গিয়ে চোখে পানি আসে?” — তারপর পণ্যটা ব্যবহার করে দেখাচ্ছে। দ্বিতীয় ad-টা নিজে নিজেই বেছে নেয় কে থামবে: যার এই সমস্যা আছে, সেই থামবে; যার নেই, সে স্ক্রল করে চলে যাবে। এটাই “creative is the targeting” — আপনার ভিডিওর প্রথম তিন সেকেন্ডই ঠিক করে দেয় কোন ধরনের মানুষ আপনার ক্রেতা হবে।", "Meta-র AI এই সংকেতগুলোই পড়ে। যে ad-এ সঠিক মানুষ থামে, দেখে, ক্লিক করে আর অর্ডার করে — AI সেই ad-কে আরও বেশি সঠিক মানুষের কাছে পৌঁছে দেয়। উল্টোদিকে, ভুল মানুষকে আকর্ষণ করে এমন creative (যেমন অতিরঞ্জিত দাবি বা শুধু সস্তা দামের লোভ) সস্তা ক্লিক আনতে পারে, কিন্তু অর্ডার আনে না।"] },
      { heading: "বাংলাদেশের বাজারে কাজ করে এমন creative-এর সূত্র", paragraphs: ["বড় বাজেট বা স্টুডিও লাগবে না। মোবাইলে তোলা, আসল মানুষের মুখে বাংলায় বলা ভিডিও বাংলাদেশের ক্রেতার কাছে এখনো সবচেয়ে বেশি বিশ্বাস পায়। আমি audit-এ যে কাঠামোটা বারবার কাজ করতে দেখি:"], bullets: ["প্রথম ২–৩ সেকেন্ডে সমস্যাটা বলুন — লোগো বা দোকানের নাম দিয়ে শুরু করবেন না। মানুষ নিজের সমস্যা শুনলেই থামে।", "পণ্যটা হাতে নিয়ে ব্যবহার করে দেখান — আসল সাইজ, আসল কাজ। COD ক্রেতার সবচেয়ে বড় ভয় হলো “ছবির মতো হবে তো?”", "দাম আর ডেলিভারি চার্জ ভিডিওতেই পরিষ্কার বলুন — দাম লুকালে কৌতূহলী ক্লিক আসে, ক্রেতা আসে না, ক্যানসেল বাড়ে।", "শব্দ ছাড়া দেখলেও যেন বোঝা যায় — বড়, পরিষ্কার বাংলা caption দিন, কারণ অনেকেই mute করে ভিডিও দেখেন।", "শেষে একটাই নির্দেশ দিন — “অর্ডার করতে নিচের বাটনে ক্লিক করুন” অথবা WhatsApp নম্বর। দুটো-তিনটে নির্দেশ দিলে মানুষ কোনোটাই করে না।"] },
      { heading: "একটা ad নয়, কয়েকটা আলাদা কোণ পরীক্ষা করুন", paragraphs: ["একই ভিডিওর সামান্য বদলানো সংস্করণ নয় — আলাদা আলাদা কোণ (angle) পরীক্ষা করুন। যেমন একটা ভিডিও সমস্যা-সমাধান নিয়ে, একটা দাম/অফার নিয়ে, একটা আসল ক্রেতার অভিজ্ঞতা নিয়ে, আর একটা প্রতিদ্বন্দ্বী পণ্যের সাথে তুলনা নিয়ে। প্রতিটা কোণ আলাদা ধরনের মানুষকে টানে, আর Meta নিজেই বেছে নেয় কোনটা আপনার ব্যবসার জন্য সবচেয়ে লাভজনক।", "ছোট বাজেটে নিয়মটা সহজ রাখুন: একটা campaign, একটা বড় ad set, তার ভেতরে ৩–৪টা আলাদা creative। অন্তত ৩–৪ দিন হাত না দিয়ে চালান, তারপর cost per purchase আর ডেলিভারি হওয়া অর্ডারের সংখ্যা দেখে সিদ্ধান্ত নিন। প্রতিদিন বদলালে Meta প্রতিবার নতুন করে শেখা শুরু করে, আর আপনি কখনোই জানতে পারেন না কোনটা আসলে কাজ করছিল।"] },
      { heading: "তবু টার্গেটিংয়ে যেগুলো এখনো গুরুত্বপূর্ণ", paragraphs: ["Creative-এর উপর জোর দেওয়া মানে সেটিংস অবহেলা করা নয়। এই কয়টা জিনিস ঠিক না থাকলে ভালো creative-ও টাকা নষ্ট করে:"], bullets: ["সঠিক event-এ optimize করুন — সেলের জন্য Purchase, শুধু ক্লিক বা Add to Cart নয়।", "Pixel আর Conversions API (CAPI) ঠিকমতো সেটআপ রাখুন, যাতে সেল হলে Meta সেটা জানতে পারে আর শিখতে পারে।", "এলাকা শুধু সেখানেই রাখুন যেখানে ডেলিভারি দিতে পারবেন, আর সাম্প্রতিক ক্রেতাদের বাদ দিন যাতে একই মানুষকে বারবার ad না দেখায়।", "Landing page-এ দাম, ডেলিভারি চার্জ আর অর্ডার ফর্ম পরিষ্কার রাখুন — creative মানুষকে দরজা পর্যন্ত আনে, পেজটাই তাকে ভেতরে ঢোকায়।"] },
      { heading: "শেষ কথা", paragraphs: ["টার্গেটিংয়ের পুরনো দিন ফিরে আসবে না, আর সেটা খারাপ খবরও নয়। এখন জেতে সেই ব্যবসায়ী, যে নিজের ক্রেতাকে সবচেয়ে ভালো চেনে আর তার ভাষায়, তার সমস্যা নিয়ে কথা বলতে পারে। Interest-এর তালিকা খোঁজায় সময় কম দিয়ে সেই সময়টা একটা ভালো ভিডিও বানানোয় দিন — বাংলাদেশের বাজারে এখন এটাই সবচেয়ে লাভজনক বিনিয়োগ।", "আপনার ad account-এ creative, টার্গেটিং আর tracking ঠিকমতো কাজ করছে কিনা নিশ্চিত না হলে, আমি বিনামূল্যে audit করে দেখে দিই কোথায় টাকা নষ্ট হচ্ছে।"] },
    ],
    faqs: [
      { q: "Interest targeting কি একদম বন্ধ করে দেব?", a: "একদম বন্ধ নয়। নতুন account-এ ২–৩টা প্রাসঙ্গিক interest শুরুর ইঙ্গিত হিসেবে দিতে পারেন, কিন্তু তার উপর ভরসা করে অনেকগুলো ছোট ad set বানাবেন না। একটা বড় ad set আর কয়েকটা আলাদা creative — এটাই এখন কার্যকর কাঠামো।" },
      { q: "ভালো creative বানাতে কি দামি ক্যামেরা লাগবে?", a: "না। মোবাইলে, জানালার আলোয়, আসল মানুষের মুখে বাংলায় বলা ভিডিও বাংলাদেশের ক্রেতার কাছে বেশি বিশ্বাসযোগ্য। জরুরি হলো প্রথম তিন সেকেন্ডে সমস্যাটা বলা, পণ্য ব্যবহার করে দেখানো, আর দাম পরিষ্কার বলা।" },
      { q: "কয়টা creative দিয়ে শুরু করব?", a: "৩–৪টা আলাদা কোণের creative দিয়ে শুরু করুন — সমস্যা-সমাধান, অফার, ক্রেতার অভিজ্ঞতা, তুলনা। অন্তত ৩–৪ দিন না বদলে চালিয়ে cost per purchase দেখুন।" },
      { q: "Advantage+ চালু রাখলে কি ভুল মানুষের কাছে ad যাবে?", a: "শুরুর দিকে কিছু অপচয় হতে পারে, কারণ Meta পরীক্ষা করে শেখে। কিন্তু সঠিক Purchase event আর ভালো creative থাকলে AI দ্রুত সঠিক মানুষের দিকে সরে যায়। ভুল event-এ optimize করলে অবশ্য ভুল মানুষই আসবে — সেটা আগে ঠিক করুন।" },
    ],
    related: [
      { label: "Facebook Ads Expert in Bangladesh", href: "/facebook-ads-expert-bangladesh" },
      { label: "Free ad account audit", href: "/free-audit" },
      { label: "Landing page design in Bangladesh", href: "/landing-page-design-bangladesh" },
      { label: "বাংলাদেশে Facebook Ads-এর খরচ কত?", href: "/blog/facebook-ads-cost-bangladesh-bangla-guide" },
    ],
  },
  {
    slug: "facebook-ads-cost-bangladesh-bangla-guide",
    image: "/images/blog/facebook-ads-cost-bangladesh.jpg",
    imageAlt: "Bangladeshi digital marketer in Dhaka office reviewing Facebook Ads budget and campaign cost on a laptop",
    title: "বাংলাদেশে Facebook Ads-এর খরচ কত? বাজেট ঠিক করার বাস্তব গাইড",
    description: "বাংলাদেশে Facebook/Meta ads চালাতে আসলে কত বাজেট লাগে, cost per result কীভাবে হিসাব করবেন, আর ছোট বাজেটে কোন ভুলগুলো এড়াবেন — বাস্তব অভিজ্ঞতা থেকে সহজ বাংলায় গাইড।",
    lang: "bn", category: "Facebook Ads", date: "2026-12-29", readingMinutes: 7,
    keywords: ["facebook ads cost bangladesh", "ফেসবুক অ্যাডস খরচ", "meta ads budget bangladesh", "facebook ads expert bangladesh"],
    intro: "“ভাই, দিনে কত টাকা বাজেট দিলে সেল আসবে?” — বাংলাদেশের প্রায় প্রতিটা e-commerce আর f-commerce ব্যবসায়ীর প্রথম প্রশ্ন এটাই। সোজা উত্তর হলো: নির্দিষ্ট কোনো সংখ্যা নেই। খরচ নির্ভর করে আপনার পণ্যের দাম, margin, audience আর landing page কতটা ভালো তার উপর। এই গাইডে আমি দেখাব কীভাবে নিজের হিসাব নিজে বের করবেন, যাতে অন্যের কথায় বাজেট নষ্ট না হয়।",
    sections: [
      { heading: "আগে নিজের হিসাবটা বের করুন", paragraphs: ["বাজেট ঠিক করার আগে তিনটা সংখ্যা জানা জরুরি: পণ্যের বিক্রয়মূল্য, সব খরচ বাদে প্রতি অর্ডারে লাভ (margin), আর ডেলিভারি সফল হওয়ার হার। COD ব্যবসায় অর্ডার মানেই টাকা নয় — ক্যানসেল আর রিটার্ন বাদ দিলে আসল লাভ অনেক কমে যায়।", "উদাহরণ: পণ্য ৯৯৯ টাকা, সব খরচ বাদে লাভ ৩০০ টাকা, আর ১০টা অর্ডারের ৭টা ডেলিভারি হয়। তাহলে প্রতি অর্ডারে আপনি সর্বোচ্চ প্রায় ২১০ টাকা পর্যন্ত ad খরচ সহ্য করতে পারবেন লোকসান ছাড়া। এই সংখ্যাটাই আপনার cost per purchase-এর সীমা। এর বেশি খরচ হলে ad যতই “ভালো” দেখাক, ব্যবসা লোকসানে যাবে।"] },
      { heading: "ছোট বাজেটে কী হয়, কী হয় না", paragraphs: ["দিনে ৩–৫ ডলার বাজেটেও সেল আসতে পারে, যদি পণ্য আর অফার ঠিক থাকে। কিন্তু ছোট বাজেটে Meta-র algorithm শিখতে সময় নেয়, আর একদিনের রেজাল্ট দেখে সিদ্ধান্ত নেওয়া যায় না। অন্তত ৩–৪ দিন একই সেটআপ চালিয়ে তারপর বিচার করুন।", "আরেকটা বাস্তবতা: বাজেট বাড়ালেই সেল সমান হারে বাড়ে না। দিনে ৪ ডলারে ৩টা সেল এলে ৪০ ডলারে ৩০টা আসবে — এমন গ্যারান্টি কেউ দিতে পারে না। Audience সীমিত হলে খরচ বাড়ে, রেজাল্ট বাড়ে ধীরে।"] },
      { heading: "খরচ বাড়িয়ে দেয় যেসব ভুল", paragraphs: ["আমার audit-এ বারবার একই ভুলগুলো দেখি:"], bullets: ["Purchase-এর বদলে Add to Cart বা Traffic-এর জন্য optimize করা — Meta তখন ক্লিক করা মানুষ খোঁজে, কেনা মানুষ নয়।", "Pixel/CAPI ঠিকমতো সেটআপ না থাকা — সেল হলেও Meta জানতে পারে না, ফলে শেখা হয় না।", "Landing page-এ দাম লুকানো বা অর্ডার ফর্ম কঠিন হওয়া — ক্লিক আসে, অর্ডার আসে না।", "প্রতিদিন campaign বদলে ফেলা — algorithm প্রতিবার নতুন করে শেখা শুরু করে।", "একটা মাত্র creative দিয়ে মাসের পর মাস চালানো — মানুষ একই ad দেখতে দেখতে বিরক্ত হয়।"] },
      { heading: "তাহলে শুরু করবেন কত দিয়ে?", paragraphs: ["নতুন পণ্য পরীক্ষা করতে দিনে ৩–৫ ডলার দিয়ে ৩–৪ দিন চালান। Cost per purchase আপনার margin-এর সীমার মধ্যে থাকলে ধীরে ধীরে বাজেট বাড়ান — একবারে দ্বিগুণ নয়, ২০–৩০% করে। আর সীমার বাইরে গেলে বাজেট বাড়ানোর আগে অফার, creative আর landing page ঠিক করুন।", "মনে রাখবেন, ads হলো গুণক — ভালো অফারকে বড় করে, খারাপ অফারের লোকসানও বড় করে। তাই খরচের হিসাবটা আগে, বাজেট পরে।"] },
    ],
    faqs: [
      { q: "দিনে ৫ ডলারে কি সেল আসবে?", a: "আসতে পারে, যদি পণ্য, অফার আর landing page ঠিক থাকে। তবে গ্যারান্টি দেওয়া যায় না — ৩–৪ দিন চালিয়ে cost per purchase দেখে সিদ্ধান্ত নিন।" },
      { q: "Boost post আর Ads Manager-এর মধ্যে পার্থক্য কী?", a: "Boost মূলত engagement-এর জন্য। সেলের জন্য Ads Manager-এ Sales campaign, Purchase event আর সঠিক audience দরকার।" },
      { q: "বাজেট বাড়ালে সেল কি সমান হারে বাড়ে?", a: "না। Audience সীমিত হলে খরচ বাড়ে কিন্তু রেজাল্ট ধীরে বাড়ে। ধাপে ধাপে ২০–৩০% করে বাড়ানো নিরাপদ।" },
    ],
    related: [
      { label: "Facebook Ads Expert in Bangladesh", href: "/facebook-ads-expert-bangladesh" },
      { label: "Free ad account audit", href: "/free-audit" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  {
    slug: "meta-capi-setup-guide-deduplication-match-quality",
    image: "/images/blog/meta-capi-setup.jpg",
    imageAlt: "Bangladeshi developer in a bright Sylhet office setting up Meta Conversions API server-side tracking on a laptop",
    title: "Meta CAPI Setup Guide: Deduplication and Event Match Quality Explained",
    description: "A practical Meta Conversions API (CAPI) guide for e-commerce: browser vs server events, event_id deduplication, Event Match Quality, and when Purchase should actually fire.",
    lang: "en", category: "Tracking & CAPI", date: "2026-12-29", readingMinutes: 8,
    keywords: ["meta capi setup", "conversions api deduplication", "event match quality", "server side tracking expert"],
    intro: "If your Meta ads feel like they got worse after iOS privacy changes, the problem is often not your creative — it is your tracking. The Conversions API (CAPI) sends events from your server directly to Meta, so purchases are recorded even when the browser blocks them. This guide explains the parts that actually matter, in plain language.",
    sections: [
      { heading: "Browser pixel vs server events", paragraphs: ["The Meta Pixel runs in the visitor's browser. Ad blockers, iOS App Tracking Transparency and browser restrictions can stop it from firing, so Meta never learns that a purchase happened. CAPI sends the same event from your server, which is far more reliable.", "Best practice is not either/or — run both. The browser event is fast and rich in context; the server event is dependable. Meta then deduplicates them so one order is not counted twice."] },
      { heading: "Deduplication: the event_id rule", paragraphs: ["Deduplication works when the browser and server versions of the same event share two things: the same event name (for example Purchase) and the same event_id. Meta sees the pair and counts it once.", "The most common failure I find in audits is a server integration that generates a different event_id, or none at all. Result: every order is counted twice, ROAS looks artificially great in Events Manager, and the algorithm optimises toward noise. If your Purchase count in Events Manager is much higher than your real orders, check this first."] },
      { heading: "Event Match Quality: helping Meta recognise the buyer", paragraphs: ["Event Match Quality (EMQ) scores how well Meta can match an event to a real person, roughly out of 10. You raise it by sending hashed customer parameters with server events: email, phone, name, city, and the click/browser identifiers (fbc, fbp) plus IP and user agent.", "For COD businesses in Bangladesh, phone number is usually the strongest parameter you have — collect it cleanly in the order form, normalise it with country code, and hash it before sending. Never send raw personal data; hashing is both a privacy requirement and what Meta expects."] },
      { heading: "When should Purchase actually fire?", paragraphs: ["For prepaid stores, Purchase fires on the thank-you page after payment. For COD and manual-payment funnels (bKash/Nagad with verification), firing Purchase when the form is submitted teaches Meta to find form-fillers, not buyers. Where possible, fire or confirm the Purchase after payment verification or order confirmation, with the real order value and currency.", "Also send a stable order ID. It makes reconciliation possible: Events Manager purchases versus your order sheet versus Ads Manager attributed purchases will never match perfectly — attribution windows differ — but large gaps usually mean duplicates or premature firing."] },
      { heading: "A simple pre-launch checklist", paragraphs: ["Before spending on a new funnel, verify:"], bullets: ["ViewContent, AddToCart, InitiateCheckout and Purchase fire once each in Test Events.", "Browser and server Purchase share the same event_id and are deduplicated.", "EMQ for Purchase is healthy (aim well above 5) with hashed phone/email.", "Value and currency are correct on every Purchase.", "Purchase fires after real payment/confirmation, not on form submit."] },
    ],
    faqs: [
      { q: "Do I still need the Pixel if I have CAPI?", a: "Yes. Run both with deduplication — browser for speed and context, server for reliability." },
      { q: "Why are my Events Manager purchases higher than real orders?", a: "Usually duplicate browser+server events without a shared event_id, test events, or Purchase firing before payment verification." },
      { q: "What is a good Event Match Quality score?", a: "Higher is better; for Purchase events, well above 5 out of 10 is a healthy target when hashed phone/email are sent correctly." },
    ],
    related: [
      { label: "Meta Pixel & CAPI setup service", href: "/meta-capi-setup" },
      { label: "Free tracking & funnel audit", href: "/free-audit" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  {
    slug: "cod-order-cancel-komano-upay-bangla",
    image: "/images/blog/cod-order-delivery.jpg",
    imageAlt: "Delivery rider handing a cash on delivery parcel to a customer at the doorstep",
    title: "COD অর্ডার ক্যানসেল কমানোর উপায়: অর্ডার থেকে ডেলিভারি পর্যন্ত গাইড",
    description: "বাংলাদেশের COD e-commerce-এ অর্ডার ক্যানসেল আর রিটার্ন কমানোর বাস্তব উপায় — অর্ডার ফর্ম, confirmation call, WhatsApp/SMS follow-up আর landing page-এর ভুলগুলো সহ।",
    lang: "bn", category: "COD E-commerce", date: "2026-12-29", readingMinutes: 7,
    keywords: ["cod order cancel", "অর্ডার ক্যানসেল কমানো", "cod funnel bangladesh", "whatsapp order recovery"],
    intro: "COD ব্যবসায় সবচেয়ে বড় লোকসান ad-এ নয়, ক্যানসেলে। অর্ডার আসে, কুরিয়ারে যায়, তারপর ফোন বন্ধ, ঠিকানা ভুল, অথবা “আমি তো অর্ডার করিনি”। প্রতিটা রিটার্ন মানে ডেলিভারি চার্জ গেল, পণ্য আটকে রইল। এই গাইডে অর্ডারের আগের থেকে ডেলিভারি পর্যন্ত কোথায় কোথায় ক্যানসেল কমানো যায়, সেটা ধাপে ধাপে বলছি।",
    sections: [
      { heading: "অর্ডারের আগেই ক্যানসেল কমান", paragraphs: ["অনেক ক্যানসেলের কারণ অর্ডারের মুহূর্তেই তৈরি হয়। দাম লুকিয়ে রাখলে মানুষ কৌতূহলে অর্ডার করে, পরে দাম শুনে পিছিয়ে যায়। ডেলিভারি চার্জ শেষ মুহূর্তে দেখালে একই ঘটনা ঘটে।", "তাই landing page-এর শুরুতেই পণ্যের দাম, ডেলিভারি চার্জ আর মোট কত টাকা দিতে হবে — পরিষ্কার করে লিখুন। যে অর্ডারটা আসবে, সেটা জেনে-বুঝে আসবে, ক্যানসেলের সম্ভাবনা কমবে।"] },
      { heading: "অর্ডার ফর্মে যেসব ভুল হয়", paragraphs: ["ফর্ম যত লম্বা, ভুল তত বেশি। শুধু দরকারি তথ্য নিন: নাম, মোবাইল নম্বর, ঠিকানা। নম্বরের ক্ষেত্রে ১১ ডিজিট যাচাই করুন, যাতে ভুল নম্বর ঢুকতেই না পারে।", "অর্ডার শেষে একটা Order ID দেখান এবং বলুন কতক্ষণের মধ্যে confirmation call যাবে। মানুষ জানলে ফোন ধরার সম্ভাবনা বাড়ে।"] },
      { heading: "Confirmation: সবচেয়ে গুরুত্বপূর্ণ ধাপ", paragraphs: ["অর্ডারের ৩০ মিনিটের মধ্যে call বা WhatsApp-এ confirm করুন। দেরি হলে মানুষের আগ্রহ কমে, অন্য জায়গা থেকে কিনে ফেলে। Confirmation-এ পণ্য, মোট টাকা আর ডেলিভারির সময় — তিনটাই আবার বলুন।", "যারা ফোন ধরেনি, তাদের WhatsApp/SMS পাঠান। অনেকেই call ধরেন না কিন্তু message-এর উত্তর দেন। দুই-তিনবার চেষ্টার পরও সাড়া না পেলে সেই অর্ডার কুরিয়ারে পাঠাবেন না — রিটার্নের খরচ বাঁচবে।"] },
      { heading: "ডেলিভারির আগের দিন reminder", paragraphs: ["পণ্য পাঠানোর পর tracking তথ্য আর ডেলিভারির সম্ভাব্য দিন জানিয়ে message দিন। ডেলিভারির দিন সকালে ছোট্ট reminder: “আজ আপনার পার্সেল আসবে, অনুগ্রহ করে ফোনটা কাছে রাখুন।” এই একটা message-এই অনেক রিটার্ন কমে।"] },
      { heading: "সংখ্যা দিয়ে দেখুন", paragraphs: ["প্রতি সপ্তাহে তিনটা হার হিসাব করুন: অর্ডার থেকে confirm হওয়ার হার, confirm থেকে ডেলিভারির হার, আর রিটার্নের হার। কোন ধাপে সবচেয়ে বেশি ঝরে পড়ছে, সেটা জানলেই ঠিক করার জায়গা পরিষ্কার হয়। অনুমানে কাজ করলে খরচ বাড়ে, রেজাল্ট বাড়ে না।"] },
    ],
    faqs: [
      { q: "COD ক্যানসেলের হার কতটা স্বাভাবিক?", a: "পণ্য আর এলাকাভেদে ভিন্ন হয়। নিজের সাপ্তাহিক হার মাপুন এবং ধাপে ধাপে কমানোর লক্ষ্য রাখুন — একবারে শূন্য আশা করা বাস্তবসম্মত নয়।" },
      { q: "Confirmation call কি সত্যিই দরকার?", a: "হ্যাঁ। দ্রুত confirmation-এ ভুয়া ও ভুল অর্ডার আগেই ধরা পড়ে, কুরিয়ার রিটার্নের খরচ বাঁচে।" },
      { q: "WhatsApp নাকি SMS — কোনটা ভালো?", a: "দুটোই ব্যবহার করুন। WhatsApp-এ উত্তর বেশি আসে, SMS পৌঁছায় প্রায় সব ফোনে।" },
    ],
    related: [
      { label: "Landing page design in Bangladesh", href: "/landing-page-design-bangladesh" },
      { label: "Free funnel audit", href: "/free-audit" },
      { label: "Clients & results", href: "/clients" },
    ],
  },
];

export function getPost(slug: string) { return blogPosts.find((p) => p.slug === slug); }
