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
    slug: "ramadan-eid-2027-facebook-ads-plan-bangladesh",
    image: "https://pd.w.org/2026/04/9269e5c9924f3d64.69913591-rotated.jpg",
    imageAlt: "Colorful garments hanging at a clothing market stall in Bangladesh while preparing Eid 2027 Facebook Ads for an online seller",
    title: "রমজান-ঈদ ২০২৭: বাংলাদেশি অনলাইন সেলারের Facebook Ads প্রস্তুতি জানুয়ারিতেই শুরু করুন",
    description: "রমজান ২০২৭ শুরু হওয়ার আগেই ঈদের বিক্রির প্রস্তুতি: কোন পণ্যে বাজেট দেবেন, জানুয়ারিতে কী টেস্ট করবেন, রমজানে বাজেট কীভাবে বাড়াবেন আর কুরিয়ার কাট-অফের আগে COD অর্ডার কীভাবে সামলাবেন — সহজ বাংলায় ধাপে ধাপে প্ল্যান।",
    lang: "bn",
    category: "Meta Ads",
    date: "2027-01-02",
    readingMinutes: 8,
    keywords: [
      "eid 2027 facebook ads bangladesh",
      "ramadan marketing plan bangladesh",
      "ঈদ ২০২৭ ফেসবুক অ্যাডস",
      "eid sales online seller bangladesh",
      "facebook ads expert bangladesh",
    ],
    intro: "বাংলাদেশের অনলাইন ব্যবসায় ঈদ-উল-ফিতরের আগের কয়েক সপ্তাহ বছরের সবচেয়ে বড় বিক্রির সময়। কিন্তু প্রতি বছরই দেখি, অনেক সেলার রমজানের মাঝামাঝি গিয়ে তাড়াহুড়ো করে বিজ্ঞাপন চালু করেন — তখন বিজ্ঞাপনের খরচ বেশি, ভালো ক্রিয়েটিভ বানানোর সময় নেই, আর কোন পণ্যটা চলবে সেটাও জানা নেই। ২০২৭-এ রমজান শুরু হতে পারে ফেব্রুয়ারির ৮ বা ৯ তারিখের দিকে, আর ঈদ হতে পারে মার্চের ৯ থেকে ১১ তারিখের মধ্যে (চূড়ান্ত তারিখ চাঁদ দেখার উপর নির্ভর করবে)। অর্থাৎ জানুয়ারি থেকেই প্রস্তুতি নিলে আপনি ভিড়ের আগেই নিজের জায়গা তৈরি করে ফেলতে পারবেন। এই প্ল্যানে দেখাচ্ছি কোন সপ্তাহে কী করবেন।",
    sections: [
      {
        heading: "জানুয়ারির প্রথম সপ্তাহ: পণ্য আর হিসাব ঠিক করুন",
        paragraphs: [
          "সব পণ্যে বিজ্ঞাপন দেবেন না। গত ঈদে বা গত কয়েক মাসে যেসব পণ্য সবচেয়ে বেশি বিক্রি হয়েছে, সেখান থেকে ৩–৫টা মূল পণ্য বাছুন যেগুলোর স্টক আপনি নিশ্চিতভাবে জোগান দিতে পারবেন। আমদানি করা পণ্য হলে এখনই অর্ডার করুন — রমজানের আগে সবাই একসঙ্গে অর্ডার করে, তখন ডেলিভারি দেরি হয় আর দামও বাড়ে।",
          "প্রতিটা মূল পণ্যের জন্য আগেই হিসাব করে রাখুন: ডেলিভারি হওয়া প্রতি অর্ডারে বিজ্ঞাপন বাবদ সর্বোচ্চ কত খরচ করলে লাভ থাকবে। ঈদের মৌসুমে প্রতিযোগিতা বাড়ে বলে বিজ্ঞাপনের খরচও বাড়ে; এই সীমাটা জানা থাকলে রমজানের ব্যস্ত সময়ে আবেগে বাজেট বাড়িয়ে লস করবেন না।",
        ],
        bullets: [
          "গত ঈদের বিক্রির তালিকা দেখুন: কোন পণ্য, কোন সাইজ/রং শেষ হয়ে গিয়েছিল",
          "প্রতি পণ্যের break-even খরচ লিখে রাখুন (ডেলিভারি-ভিত্তিক, অর্ডার-ভিত্তিক নয়)",
          "স্টক শেষ হলে বিকল্প পণ্য বা প্রি-অর্ডারের পরিকল্পনা রাখুন",
        ],
      },
      {
        heading: "জানুয়ারির মাঝামাঝি: ছোট বাজেটে ক্রিয়েটিভ টেস্ট করুন",
        paragraphs: [
          "রমজান শুরুর আগের সময়টাই টেস্ট করার সেরা সময়, কারণ তখন বিজ্ঞাপনের খরচ তুলনামূলক কম। প্রতিটা মূল পণ্যের জন্য ৩–৪টা আলাদা ধরনের বিজ্ঞাপন বানান: একটা পণ্য ব্যবহার করে দেখানো ভিডিও, একটা আসল ক্রেতার অভিজ্ঞতা, একটা অফার/কম্বো নিয়ে, আর একটা ঈদের উপহার হিসেবে সাজানো। ছোট বাজেটে চালিয়ে দেখুন কোনটা প্রতি অর্ডারে সবচেয়ে কম খরচে বিক্রি আনছে।",
          "জানুয়ারি শেষে আপনার হাতে থাকা উচিত: কোন পণ্য চলবে, কোন ভিডিওটা কাজ করে, আর প্রতি অর্ডারের আসল খরচ কত — এই তিনটা উত্তর। এই তথ্য ছাড়া রমজানে বড় বাজেট দেওয়া মানে অনুমানে টাকা ঢালা।",
        ],
      },
      {
        heading: "ট্র্যাকিং আর ল্যান্ডিং পেজ এখনই যাচাই করুন",
        paragraphs: [
          "ব্যস্ত মৌসুমে ট্র্যাকিং ভুল থাকলে ক্ষতি দ্বিগুণ: Meta ভুল মানুষের কাছে বিজ্ঞাপন পাঠায়, আর আপনিও বুঝতে পারেন না কোন বিজ্ঞাপনে লাভ হচ্ছে। Pixel-এর পাশাপাশি Conversions API (CAPI) ঠিকমতো কাজ করছে কি না, Purchase ইভেন্ট একবারই যাচ্ছে কি না — জানুয়ারিতেই পরীক্ষামূলক অর্ডার দিয়ে যাচাই করে নিন।",
          "ল্যান্ডিং পেজ বা অর্ডার ফর্মটাও মোবাইলে নিজে ব্যবহার করে দেখুন: দাম, ডেলিভারি চার্জ আর COD-র কথা প্রথম স্ক্রিনেই পরিষ্কার কি না, অর্ডার দিতে এক মিনিটের বেশি লাগছে কি না। ঈদের সময় ট্রাফিক বাড়লে ধীর বা জটিল পেজে হারানো বিক্রির পরিমাণও বাড়ে।",
        ],
      },
      {
        heading: "রমজান শুরু হলে: ধীরে বাজেট বাড়ান, উত্তর দিন দ্রুত",
        paragraphs: [
          "রমজানের প্রথম দুই সপ্তাহে জানুয়ারিতে জেতা বিজ্ঞাপনগুলোর বাজেট ধাপে ধাপে বাড়ান — একবারে দ্বিগুণ নয়, অল্প অল্প করে, যাতে Meta-র শেখা নষ্ট না হয়। প্রতি অর্ডারের খরচ আপনার break-even সীমার নিচে থাকলেই বাড়ান; সীমা পেরিয়ে গেলে আগে ক্রিয়েটিভ বা অফার বদলান।",
          "রমজানে মানুষের অনলাইন থাকার সময় বদলে যায়: ইফতারের পর থেকে রাত পর্যন্ত আর সেহরির আগে অনেকেই স্ক্রল করেন ও অর্ডার করেন। এই সময়গুলোতে মেসেজের উত্তর দ্রুত দেওয়ার ব্যবস্থা রাখুন — দাম, ডেলিভারি চার্জ, সাইজের মতো সাধারণ প্রশ্নের তৈরি উত্তর সাজিয়ে রাখলে উত্তর দেরি হবে না, আর দেরি মানেই ক্রেতা অন্য পেজে চলে যাওয়া।",
        ],
        bullets: [
          "সন্ধ্যা থেকে রাত পর্যন্ত ইনবক্স/WhatsApp-এ কেউ না কেউ থাকুন",
          "ক্রিয়েটিভে রমজানের মর্যাদা বজায় রাখুন — অতিরঞ্জিত দাবি বা অস্বস্তিকর ছবি নয়",
          "প্রতিদিনের খরচ নয়, ডেলিভারি হওয়া অর্ডার ধরে সপ্তাহের হিসাব দেখুন",
        ],
      },
      {
        heading: "ঈদের আগের শেষ সপ্তাহ: ডেলিভারির শেষ তারিখ স্পষ্ট বলুন",
        paragraphs: [
          "ঈদের সবচেয়ে বড় ঝামেলা হয় শেষ মুহূর্তের অর্ডারে: পার্সেল সময়মতো পৌঁছায় না, ক্রেতা ফেরত দেয়, আর আপনার ডেলিভারি চার্জ লস হয়। তাই কুরিয়ারের শেষ বুকিং তারিখ আগেই জেনে নিন — সাধারণত ঢাকার বাইরের অর্ডার ঈদের প্রায় এক সপ্তাহ আগে, আর ঢাকার ভেতরের অর্ডার দুই-তিন দিন আগে বন্ধ করতে হয়।",
          "এই তারিখগুলো পেজে, বিজ্ঞাপনে আর অর্ডার নিশ্চিতকরণের মেসেজে পরিষ্কার করে লিখুন। কাট-অফ পেরিয়ে গেলে 'ঈদের আগেই ডেলিভারি' প্রতিশ্রুতি দেওয়া বিজ্ঞাপন বন্ধ করুন — মিথ্যা প্রতিশ্রুতিতে আসা অর্ডার প্রায় সবই রিটার্ন হয়। বরং তখন ঈদের পরের ডেলিভারি বা নতুন কালেকশনের দিকে বিজ্ঞাপন ঘোরান।",
        ],
      },
      {
        heading: "যে ভুলগুলো ঈদের লাভ খেয়ে ফেলে",
        paragraphs: [
          "প্রতি বছর একই কয়েকটা ভুলে সেলারদের লাভ নষ্ট হয়। এগুলো এড়াতে পারলেই আপনি অনেকের চেয়ে এগিয়ে থাকবেন:",
        ],
        bullets: [
          "রমজানের মাঝখানে নতুন পণ্য নিয়ে পরীক্ষা শুরু করা — পরীক্ষা জানুয়ারির কাজ",
          "স্টক নিশ্চিত না করে বড় বাজেট দেওয়া, তারপর অর্ডার নিয়ে ডেলিভারি দিতে না পারা",
          "শুধু ছাড় বাড়িয়ে যাওয়া — কম্বো, উপহার প্যাক বা নির্দিষ্ট অঙ্কের উপর ফ্রি ডেলিভারি অনেক সময় বেশি লাভজনক",
          "অর্ডার নিশ্চিতকরণে দেরি করা — COD-তে দ্রুত কল/মেসেজে নিশ্চিত করলেই ক্যানসেল কমে",
          "ঈদের পর পুরনো ক্রেতাদের ভুলে যাওয়া — তাদের তালিকা ধরে রাখুন, পরের মৌসুমে তারাই সবচেয়ে সস্তা বিক্রি",
        ],
      },
    ],
    faqs: [
      {
        q: "ঈদ ২০২৭-এর বিজ্ঞাপন কবে থেকে শুরু করা উচিত?",
        a: "টেস্ট জানুয়ারিতেই শুরু করুন ছোট বাজেটে। রমজান শুরু হলে (সম্ভাব্য ৮–৯ ফেব্রুয়ারি) জেতা বিজ্ঞাপনগুলোর বাজেট ধাপে ধাপে বাড়ান, আর সবচেয়ে বেশি বাজেট রাখুন ঈদের আগের দুই সপ্তাহের জন্য।",
      },
      {
        q: "ঈদের মৌসুমে বিজ্ঞাপনের খরচ কি সত্যিই বাড়ে?",
        a: "সাধারণত বাড়ে, কারণ একই ক্রেতার জন্য অনেক বেশি সেলার প্রতিযোগিতা করে। তাই জানুয়ারিতে কম খরচে টেস্ট করে জেতা ক্রিয়েটিভ বের করে রাখা এবং break-even সীমা জানা থাকা জরুরি।",
      },
      {
        q: "ঈদের আগে শেষ অর্ডার কবে নেওয়া উচিত?",
        a: "আপনার কুরিয়ারের শেষ বুকিং তারিখের উপর নির্ভর করে। সাধারণ হিসাব: ঢাকার বাইরে ঈদের প্রায় ৭ দিন আগে, ঢাকার ভেতরে ২–৩ দিন আগে। তারিখটা ক্রেতাকে আগেই পরিষ্কার জানান।",
      },
      {
        q: "ছোট বাজেটে কি ঈদের বিক্রি পাওয়া সম্ভব?",
        a: "সম্ভব, যদি পণ্য বাছাই আর ক্রিয়েটিভ টেস্ট জানুয়ারিতেই করা থাকে। ছোট বাজেটে সব পণ্যে না ছড়িয়ে ৩–৫টা মূল পণ্যে মনোযোগ দিন এবং ডেলিভারি-ভিত্তিক হিসাব ধরে বাজেট বাড়ান। কোনো বিক্রির গ্যারান্টি দেওয়া যায় না, তবে প্রস্তুতি থাকলে সম্ভাবনা অনেক বাড়ে।",
      },
    ],
    related: [
      {
        label: "Facebook Ads expert in Bangladesh",
        href: "/facebook-ads-expert-bangladesh",
      },
      {
        label: "COD ডেলিভারি-ভিত্তিক ROAS হিসাব",
        href: "/blog/cod-delivered-order-roas-hisab-bangla-guide",
      },
      {
        label: "Meta CAPI setup service",
        href: "/meta-capi-setup",
      },
      {
        label: "Free funnel audit",
        href: "/free-audit",
      },
    ],
  },
  {
    slug: "meta-advantage-plus-ai-2027-bangladesh-seller-checklist",
    image: "https://pd.w.org/2026/06/8116a1d3f14bbb0c6.75284255.jpg",
    imageAlt: "Pen and sticky notes on a laptop keyboard while checking Meta Advantage+ AI ad settings for a Bangladesh e-commerce seller in 2027",
    title: "২০২৭-এ Meta Advantage+ AI: বাংলাদেশি সেলারের জন্য জানুয়ারির চেকলিস্ট",
    description: "২০২৭-এর শুরুতে Meta-র Advantage+ AI আপনার Facebook ও Instagram বিজ্ঞাপনে কী কী সিদ্ধান্ত নিচ্ছে, কোন সেটিং নিজে যাচাই করবেন, আর COD ব্যবসায় বাজেট নষ্ট না করে কীভাবে শুরু করবেন — সহজ বাংলায় ধাপে ধাপে চেকলিস্ট।",
    lang: "bn",
    category: "Meta Ads",
    date: "2027-01-01",
    readingMinutes: 8,
    keywords: [
      "meta advantage plus 2027",
      "facebook ads ai bangladesh",
      "advantage+ sales campaign",
      "meta ads checklist bangla",
      "facebook ads expert bangladesh",
    ],
    intro: "নতুন বছরের শুরুতে অনেক সেলারের একই প্রশ্ন: “আগের মতো টার্গেটিং সাজালেই কি হবে, নাকি Meta-র AI-ই এখন সব ঠিক করে দেবে?” সত্যিটা মাঝামাঝি। Advantage+ নামের AI এখন কাকে বিজ্ঞাপন দেখাবে, কোথায় দেখাবে, বাজেট কোন অ্যাড সেটে বেশি যাবে — এমন অনেক সিদ্ধান্ত নিজে নিতে পারে, এমনকি আপনার ছবি থেকে ভিডিও-ধাঁচের সংস্করণও বানাতে পারে। কিন্তু অফার, দাম, আসল ছবি আর ক্রেতার আস্থা — এগুলো এখনো আপনার দায়িত্ব। এই চেকলিস্টে জানুয়ারিতে বসে একবারে যাচাই করার মতো কাজগুলো সাজিয়ে দিলাম, যাতে AI-কে কাজে লাগান, কিন্তু নিয়ন্ত্রণ হারান না।",
    sections: [
      {
        heading: "প্রথমে বুঝুন: AI কোন সিদ্ধান্তগুলো নিচ্ছে",
        paragraphs: [
          "Advantage+ একটা মাত্র বাটন নয়; এটা কয়েকটি আলাদা সুবিধার নাম। কোনোটি দর্শক বাছে, কোনোটি প্লেসমেন্ট বাছে, কোনোটি বিজ্ঞাপনের লেখা-ছবির ভিন্ন সংস্করণ বানায়, আবার কোনোটি ক্যাম্পেইনের বাজেট অ্যাড সেটগুলোর মধ্যে ভাগ করে দেয়। সব একসঙ্গে চালু করতেই হবে এমন নয় — আপনার ব্যবসার জন্য যেটা কাজ করে সেটাই রাখুন।",
          "বাংলাদেশের COD ব্যবসায় সবচেয়ে বড় ঝুঁকি হলো: AI এমন মানুষের কাছে বিজ্ঞাপন পৌঁছে দিল যারা ক্লিক করে, মেসেজ দেয়, কিন্তু ডেলিভারি নেয় না। তাই শুধু ক্লিক বা অর্ডারের সংখ্যা দেখে খুশি হবেন না; ডেলিভারি হওয়া অর্ডার পর্যন্ত হিসাব রাখুন।",
        ],
        bullets: [
          "Advantage+ audience: আপনার দেওয়া টার্গেটিংকে ইঙ্গিত ধরে তার বাইরেও মানুষ খুঁজতে পারে।",
          "Advantage+ placements: Facebook, Instagram, Messengerসহ বিভিন্ন জায়গায় বিজ্ঞাপন দেখাতে পারে।",
          "Advantage+ creative: লেখা, ছবি বা ফরম্যাটের ভিন্ন সংস্করণ তৈরি করতে পারে।",
          "Advantage+ campaign budget: কোন অ্যাড সেটে বেশি বাজেট যাবে তা নিজে ঠিক করতে পারে।",
        ],
      },
      {
        heading: "চলমান প্রতিটি বিজ্ঞাপন খুলে AI অপশন যাচাই করুন",
        paragraphs: [
          "জানুয়ারির প্রথম কাজ: যেসব বিজ্ঞাপন এখন চলছে, প্রতিটা খুলে দেখুন কোনো AI অপশন নিজে থেকে চালু হয়ে আপনার দাম, অফারের শর্ত বা পণ্যের ছবি বদলে দিচ্ছে কি না। দাম বা ডেলিভারি চার্জ ভুল দেখালে ক্রেতা আস্থা হারায়, আর COD-তে সেই ভুল মানেই ক্যানসেল ও রিটার্ন বাড়া।",
          "যে সংস্করণটা আপনার ব্র্যান্ডের সঙ্গে মেলে না, সেটা বন্ধ করুন। AI-র বানানো লেখায় অতিরঞ্জিত দাবি থাকলে তা রাখবেন না — বিজ্ঞাপন নীতির ঝুঁকি ছাড়াও ক্রেতার কাছে সেটা প্রতারণা মনে হয়।",
        ],
        bullets: [
          "দাম, ডিসকাউন্ট ও ডেলিভারি চার্জ ঠিক আছে কি না",
          "পণ্যের রং ও আকার ছবিতে বদলে গেছে কি না",
          "লেখায় এমন দাবি আছে কি না যা আপনি প্রমাণ করতে পারবেন না",
          "ভিডিও-সংস্করণে পণ্যটা চেনা যাচ্ছে কি না",
        ],
      },
      {
        heading: "একই বিজ্ঞাপনের কপি নয়, আলাদা আলাদা অ্যাঙ্গেল দিন",
        paragraphs: [
          "AI দর্শক বাছতে বিজ্ঞাপনটাই পড়ে। তাই একই ছবির রং বদলে পাঁচটা সংস্করণ দিলে AI নতুন কিছু শেখে না। বরং আলাদা সমস্যা, আলাদা ব্যবহার, আলাদা ধরনের ক্রেতার জন্য আলাদা বিজ্ঞাপন বানান: একটা সমস্যা দেখিয়ে শুরু, একটা ব্যবহারের মুহূর্ত, একটা ক্রেতার প্রশ্নের উত্তর, একটা দাম ও ডেলিভারির স্পষ্ট তথ্য দিয়ে।",
          "প্রথম লাইনেই বলুন এটা কার জন্য। “সবার জন্য সেরা পণ্য” ধরনের লেখা কাউকেই টানে না; “ছোট রান্নাঘরে জায়গা বাঁচাতে চান যারা” — এমন নির্দিষ্ট কথা সঠিক মানুষকে থামায়, আর AI-কেও বুঝতে সাহায্য করে বিজ্ঞাপনটা কার কাছে যাওয়া উচিত।",
        ],
      },
      {
        heading: "Meta-কে সঠিক সিগন্যাল দিন: Pixel + CAPI",
        paragraphs: [
          "AI যত ভালোই হোক, সে শেখে আপনার পাঠানো তথ্য থেকে। শুধু ব্রাউজার Pixel দিয়ে অনেক ইভেন্ট মিস হয়; Conversions API (CAPI) পাশাপাশি থাকলে Purchase-এর মতো গুরুত্বপূর্ণ ইভেন্ট আরও নির্ভরযোগ্যভাবে পৌঁছায়। তবে শর্ত একটাই: Purchase ইভেন্ট যেন সত্যিকারের অর্ডার নিশ্চিত হওয়ার পরেই যায়, আগে নয় — ভুল সিগন্যাল দিলে AI ভুল মানুষের কাছেই বাজেট নিয়ে যাবে।",
          "Events Manager-এ গিয়ে দেখুন ইভেন্টগুলো ঠিকমতো আসছে কি না, একই অর্ডার দুইবার গোনা হচ্ছে কি না (deduplication), আর ম্যাচের মান কেমন। এই যাচাই ছাড়া বাজেট বাড়ানো মানে অন্ধকারে টাকা ঢালা।",
        ],
      },
      {
        heading: "ডিসেম্বরের খরচ লিখে রাখুন, প্রতি মাসে মেলান",
        paragraphs: [
          "বিজ্ঞাপনের খরচ বিশ্বজুড়েই বাড়ার কথা শোনা যাচ্ছে, তাই অনুমানে সিদ্ধান্ত নেবেন না। ডিসেম্বরে প্রতি ডেলিভারি-হওয়া অর্ডারে আপনার বিজ্ঞাপন খরচ কত ছিল, সেটা লিখে রাখুন। জানুয়ারি, ফেব্রুয়ারিতে একই হিসাব মেলালে বুঝবেন খরচ সত্যিই বাড়ছে, নাকি সমস্যা আপনার বিজ্ঞাপন বা ল্যান্ডিং পেজে।",
          "মনে রাখবেন, অর্ডার প্রতি খরচ আর ডেলিভারি প্রতি খরচ এক নয়। রিটার্ন বাদ দিয়ে হিসাব না করলে লাভের ছবিটা সবসময় সুন্দর দেখাবে, কিন্তু পকেটে টাকা থাকবে না।",
        ],
      },
      {
        heading: "মেসেজের উত্তর দ্রুত দিন — এটাও এখন টার্গেটিংয়ের অংশ",
        paragraphs: [
          "বাংলাদেশে অনেক অর্ডার আসে ইনবক্স আর WhatsApp থেকে। AI সঠিক মানুষকে এনে দিলেও উত্তর দিতে দেরি হলে সেই ক্রেতা অন্য পেজে চলে যায়। অফিস সময়ে যত দ্রুত সম্ভব উত্তর দেওয়ার ব্যবস্থা রাখুন, আর দাম-ডেলিভারি-পেমেন্টের সাধারণ প্রশ্নের তৈরি উত্তর সাজিয়ে রাখুন যাতে প্রতিবার নতুন করে লিখতে না হয়।",
          "শেষ কথা: ২০২৭-এ জিতবে সে-ই, যে AI-কে ভালো ইনপুট দেবে — স্পষ্ট অফার, আসল ছবি-ভিডিও, সঠিক ট্র্যাকিং আর দ্রুত সেবা। সেটিংসের জাদুতে নয়, এই ভিত্তিতেই বিক্রি টেকে।",
        ],
      },
    ],
    faqs: [
      {
        q: "Advantage+ চালু করলেই কি বিক্রি বাড়বে?",
        a: "নিশ্চয়তা নেই। AI দর্শক ও বাজেট বণ্টনে সাহায্য করতে পারে, কিন্তু অফার, ক্রিয়েটিভ আর ট্র্যাকিং ঠিক না থাকলে ফল আসবে না। ছোট বাজেটে পরীক্ষা করে ডেলিভারি-ভিত্তিক হিসাব দেখে সিদ্ধান্ত নিন।",
      },
      {
        q: "আমার পুরোনো ম্যানুয়াল টার্গেটিং কি বন্ধ করে দেব?",
        a: "হঠাৎ বন্ধ করবেন না। যেটা এখন কাজ করছে সেটা রেখে পাশাপাশি Advantage+ পরীক্ষা করুন, তারপর সংখ্যা দেখে বাজেট সরান।",
      },
      {
        q: "AI-র বানানো বিজ্ঞাপন সংস্করণ কি নিরাপদ?",
        a: "প্রতিটা সংস্করণ নিজে দেখে নিন। দাম, অফার বা পণ্যের ছবি বদলে গেলে বা অতিরঞ্জিত দাবি থাকলে সেই অপশন বন্ধ রাখুন।",
      },
      {
        q: "CAPI ছাড়া কি Advantage+ চলবে?",
        a: "চলবে, কিন্তু সিগন্যাল দুর্বল থাকবে। Pixel-এর পাশাপাশি CAPI থাকলে AI আরও সঠিক তথ্য পায়, ফলে বাজেটের ব্যবহার ভালো হওয়ার সুযোগ বাড়ে।",
      },
    ],
    related: [
      {
        label: "Facebook Ads expert in Bangladesh",
        href: "/facebook-ads-expert-bangladesh",
      },
      {
        label: "Meta CAPI setup service",
        href: "/meta-capi-setup",
      },
      {
        label: "COD ডেলিভারি-ভিত্তিক ROAS হিসাব",
        href: "/blog/cod-delivered-order-roas-hisab-bangla-guide",
      },
      {
        label: "Free funnel audit",
        href: "/free-audit",
      },
    ],
  },
  {
    slug: "cod-delivered-order-roas-hisab-bangla-guide",
    image: "/images/blog/cod-delivered-roas.jpg",
    imageAlt: "Calculator, notebook and laptop on a clean desk while calculating real COD delivered-order profit for a Bangladesh e-commerce business",
    title: "Ads Manager-এ ROAS ভালো, তবু মাস শেষে লস কেন? COD ডেলিভারি-ভিত্তিক আসল হিসাব",
    description: "বাংলাদেশের COD ব্যবসায় Ads Manager-এর ROAS কেন বিভ্রান্ত করে, আর অর্ডার নয় — ডেলিভারি হওয়া পার্সেল ধরে প্রতি অর্ডারের আসল খরচ ও break-even ROAS কীভাবে হিসাব করবেন, সহজ বাংলায় উদাহরণসহ।",
    lang: "bn", category: "COD E-commerce", date: "2026-12-31", readingMinutes: 8,
    keywords: ["cod roas bangladesh", "facebook ads cost per order bangladesh", "ডেলিভারি অর্ডার হিসাব", "cod return rate bangladesh", "facebook ads expert bangladesh"],
    intro: "“ROAS তো ৪ দেখাচ্ছে, তাহলে টাকা যাচ্ছে কোথায়?” — এই প্রশ্নটা আমি প্রায় প্রতি সপ্তাহে শুনি। উত্তরটা সাধারণত ad-এ নয়, হিসাবের জায়গায়। Ads Manager অর্ডার গোনে, কিন্তু আপনার ব্যাংকে টাকা আসে শুধু ডেলিভারি হওয়া পার্সেল থেকে। মাঝখানে ক্যানসেল, রিটার্ন আর ডেলিভারি চার্জের লস — এগুলো dashboard-এ দেখা যায় না। এই গাইডে দেখাচ্ছি কীভাবে ডেলিভারি-ভিত্তিক হিসাব করলে আসল চিত্রটা পরিষ্কার হয়, আর বাজেট বাড়ানোর সিদ্ধান্তটা অনুমানের বদলে সংখ্যা দিয়ে নেওয়া যায়।",
    sections: [
      { heading: "সমস্যাটা কোথায়: অর্ডার আর ডেলিভারি এক জিনিস নয়", paragraphs: ["COD ব্যবসায় অর্ডার মানে শুধু একটা ফর্ম পূরণ বা inbox-এ নম্বর দেওয়া। এরপর confirmation-এ কেউ ফোন ধরে না, কেউ দাম শুনে পিছিয়ে যায়, পার্সেল গিয়ে দরজা থেকে ফেরত আসে। Meta-র Purchase event সাধারণত অর্ডারের মুহূর্তেই fire হয়, তাই Ads Manager প্রতিটা অর্ডারকেই বিক্রি ধরে ROAS হিসাব করে।", "বাংলাদেশের বাস্তব চিত্রটা কেমন? Sellsull-এর Bangladesh E-commerce Report 2026 অনুযায়ী তাদের প্ল্যাটফর্মের ২০২টি দোকানের প্রায় ৪৯ হাজার অর্ডারের ৯৪ শতাংশই ছিল COD, আর পাঠানো পার্সেলের গড়ে ১২.৭ শতাংশ ফেরত এসেছে; অর্ডারের দাম ২ হাজার টাকা পেরোলে রিটার্নের হার আরও বেড়ে যায়। অর্থাৎ প্রতি ১০০ অর্ডারের একটা বড় অংশ থেকে আপনার কোনো আয়ই হয় না, অথচ ad-এর টাকা ঠিকই খরচ হয়েছে।"] },
      { heading: "আসল হিসাবের তিনটা সংখ্যা", paragraphs: ["প্রতি সপ্তাহে মাত্র তিনটা হিসাব করলেই চলবে। প্রথমটা হলো ডেলিভারি প্রতি অর্ডারের খরচ: মোট ad খরচ ভাগ ডেলিভারি হওয়া অর্ডারের সংখ্যা। অর্ডার দিয়ে ভাগ দিলে সংখ্যাটা ছোট দেখায়, ডেলিভারি দিয়ে ভাগ দিলেই আসল খরচ বেরিয়ে আসে।", "দ্বিতীয়টা break-even ROAS: পণ্যের দাম ভাগ প্রতি ডেলিভারিতে ad-এর আগে থাকা লাভ (দাম থেকে পণ্যের খরচ, প্যাকেজিং, ডেলিভারি/COD ফি আর রিটার্নের গড় লস বাদ দিয়ে যা থাকে)। আপনার আসল ROAS এই সংখ্যার নিচে থাকলে প্রতি অর্ডারে লস হচ্ছে, উপরে থাকলে লাভ। তৃতীয়টা ডেলিভারির হার: ডেলিভারি হওয়া অর্ডার ভাগ মোট অর্ডার — এই হার বাড়লেই একই বাজেটে লাভ বাড়ে।"] },
      { heading: "একটা সহজ উদাহরণ", paragraphs: ["ধরুন একটা পণ্যের দাম ১,২০০ টাকা, পণ্য ও প্যাকেজিং খরচ ৬০০ টাকা, ডেলিভারি ও COD ফি গড়ে ১০০ টাকা। তাহলে ad খরচের আগে প্রতি ডেলিভারিতে থাকে ৫০০ টাকা। অর্থাৎ প্রতি ডেলিভারি অর্ডারে ad বাবদ ৫০০ টাকার বেশি খরচ হলেই লস।", "এবার ধরুন এক সপ্তাহে ad-এ খরচ হলো ২০,০০০ টাকা, অর্ডার এলো ৮০টা, কিন্তু ডেলিভারি হলো ৬০টা। অর্ডার ধরে হিসাব করলে প্রতি অর্ডারের খরচ ২৫০ টাকা — দেখতে দারুণ। ডেলিভারি ধরে হিসাব করলে ৩৩৩ টাকা — তবু ৫০০-এর নিচে, অর্থাৎ লাভ হচ্ছে, কিন্তু মার্জিনটা dashboard-এর দেখানো ছবির চেয়ে পাতলা। আর ডেলিভারি যদি ৪০টায় নেমে যায়, প্রতি ডেলিভারির খরচ দাঁড়ায় ৫০০ টাকা — ঠিক break-even, লাভ শূন্য। একই ad, একই ROAS, অথচ ফলাফল সম্পূর্ণ আলাদা।"] },
      { heading: "বাজেট বাড়ানোর আগে যেসব জিনিস ঠিক করবেন", paragraphs: ["হিসাব পরিষ্কার হলে সিদ্ধান্তও সহজ হয়। বাজেট বাড়ানোর আগে এই জায়গাগুলো দেখুন:"], bullets: ["Confirmation দ্রুত করুন: অর্ডারের ৩০ মিনিটের মধ্যে call বা WhatsApp-এ confirm করলে ক্যানসেল কমে, ডেলিভারির হার বাড়ে।", "দামি অর্ডারে আংশিক অগ্রিম ভাবুন: দাম বাড়লে রিটার্নের হার বাড়ে, তাই বড় অর্ডারে ডেলিভারি চার্জ অগ্রিম নিলে ভুয়া অর্ডার কমে।", "Landing page-এ মোট খরচ আগেই দেখান: দাম ও ডেলিভারি চার্জ লুকালে কৌতূহলী অর্ডার আসে, যেগুলো পরে ক্যানসেল হয়।", "Purchase event ঠিক সময়ে fire করুন: সম্ভব হলে order confirmation-এর পর, যাতে Meta ফর্ম-পূরণকারী নয়, আসল ক্রেতা খুঁজতে শেখে।", "প্রতি সপ্তাহে কুরিয়ারের settlement sheet দিয়ে হিসাব মেলান: dashboard নয়, ডেলিভারির সংখ্যাই শেষ কথা।"] },
      { heading: "কখন বাজেট বাড়াবেন, কখন থামবেন", paragraphs: ["ডেলিভারি প্রতি অর্ডারের খরচ টানা কয়েক দিন break-even-এর নিচে থাকলে ধীরে ধীরে বাজেট বাড়ান — একবারে দ্বিগুণ নয়, অল্প অল্প করে, যাতে Meta-র learning নষ্ট না হয়। আর খরচ break-even পেরিয়ে গেলে প্রথমে ডেলিভারির হার আর creative ঠিক করুন; লসের campaign-এ বেশি টাকা ঢাললে লসই বড় হয়।", "মনে রাখবেন, কোনো হিসাবই বিক্রির গ্যারান্টি দেয় না। কিন্তু ডেলিভারি-ভিত্তিক হিসাব থাকলে আপনি অন্তত জানবেন কোথায় লাভ হচ্ছে আর কোথায় টাকা ঝরছে — আর সেটাই টেকসই ব্যবসার শুরু।"] },
    ],
    faqs: [
      { q: "Ads Manager-এর ROAS কি তাহলে বিশ্বাস করা যাবে না?", a: "ROAS একটা দিকনির্দেশক সংখ্যা, চূড়ান্ত হিসাব নয়। COD ব্যবসায় ডেলিভারি হওয়া অর্ডার ধরে নিজের হিসাবের সঙ্গে মিলিয়ে দেখুন।" },
      { q: "ডেলিভারির হার কত হলে ভালো?", a: "পণ্য ও দামভেদে ভিন্ন হয়। নিজের সাপ্তাহিক হার মাপুন; দামি পণ্যে রিটার্ন বেশি হয় বলে সেখানে confirmation ও আংশিক অগ্রিম বেশি জরুরি।" },
      { q: "প্রতি ডেলিভারি অর্ডারের খরচ কীভাবে বের করব?", a: "একটা নির্দিষ্ট সময়ের মোট ad খরচকে সেই সময়ে ডেলিভারি হওয়া অর্ডারের সংখ্যা দিয়ে ভাগ করুন। কুরিয়ারের settlement sheet থেকে ডেলিভারির সংখ্যা নিন।" },
    ],
    related: [
      { label: "Facebook Ads Expert in Bangladesh", href: "/facebook-ads-expert-bangladesh" },
      { label: "COD অর্ডার ক্যানসেল কমানোর উপায়", href: "/blog/cod-order-cancel-komano-upay-bangla" },
      { label: "Free ad account & funnel audit", href: "/free-audit" },
      { label: "Source: Bangladesh E-commerce Report 2026 (Sellsull)", href: "https://sellsull.com/blog/bangladesh-ecommerce-report-2026" },
    ],
  },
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
