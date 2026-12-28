import type { Metadata } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Google Ads Expert in Bangladesh",
  description:
    "Hire a Google Ads expert in Bangladesh. Tazul Shahin runs Search, Performance Max and YouTube campaigns for e-commerce and service brands, with GA4/GTM conversion tracking and landing pages built to convert.",
  path: "/google-ads-expert-bangladesh",
  keywords: [
    "google ads expert in bangladesh",
    "google ads specialist dhaka",
    "hire google ads expert",
    "google search ads bangladesh",
    "performance max expert",
    "youtube ads bangladesh",
    "ppc expert in bangladesh",
  ],
});

export default function GoogleAdsExpertBangladeshPage() {
  return (
    <SeoLandingPage
      path="/google-ads-expert-bangladesh"
      breadcrumbLabel="Google Ads Expert in Bangladesh"
      eyebrow="Google Ads Management · Dhaka, Bangladesh & Worldwide"
      heading={
        <>
          Google Ads Expert in{" "}
          <span className="text-blue-600">Bangladesh</span> for High-Intent
          Buyers
        </>
      }
      intro="I am Tazul Shahin, a digital marketing expert in Dhaka helping Bangladesh and global brands capture customers who are already searching to buy. Meta ads create demand; Google Search, Performance Max and YouTube ads harvest it. I build both sides as one system — keyword research, conversion tracking with GA4 and GTM, and fast landing pages — so every click is measured against real orders and leads, not vanity clicks."
      serviceName="Google Ads Management in Bangladesh"
      serviceDescription="Google Search, Performance Max and YouTube ads management for Bangladesh and global e-commerce and service brands: keyword research, ad copy, GA4/GTM conversion tracking and landing page optimization."
      sections={[
        {
          heading: "Search Ads That Match Buying Intent",
          body: [
            "People searching on Google already know what they want. A Google ads expert in Bangladesh structures campaigns around that intent — tightly themed keyword groups, Bangla and English ad copy, negative keyword lists that block wasted spend, and location targeting for Dhaka, divisional cities or expat markets abroad.",
            "Whether you sell products through a COD landing page, run a service business that needs calls and WhatsApp leads, or export to global customers, the campaign structure is built around cost per order or cost per qualified lead.",
          ],
          bullets: [
            "Keyword research for Bangladesh and global buyer searches",
            "Search campaigns with Bangla + English responsive ad copy",
            "Negative keyword management to cut irrelevant clicks",
            "Call, WhatsApp and location assets for lead generation",
            "Weekly reporting on cost per order / cost per lead",
          ],
        },
        {
          heading: "Performance Max & YouTube, With Real Tracking",
          body: [
            "Performance Max and YouTube can scale reach fast, but only when conversion data is clean. I set up GA4 and Google Tag Manager conversion tracking first — purchases, form submissions and calls — so Google's bidding optimizes for buyers instead of cheap, empty clicks.",
            "Product feed quality, audience signals and creative assets are reviewed before launch, and budget is scaled step by step on what the data proves.",
          ],
          bullets: [
            "GA4 + GTM conversion tracking tested with real orders",
            "Performance Max with product feed and audience signals",
            "YouTube video ads with 3-second hooks in Bangla and English",
            "Remarketing to website visitors and cart abandoners",
            "Budget scaling based on measured ROAS, not guesses",
          ],
        },
        {
          heading: "Landing Pages Built for Google Traffic",
          body: [
            "Google traffic is expensive when the page after the click is slow or confusing. My Google Ads work pairs with fast, mobile-first landing pages: one clear offer, objection-handling FAQs, Cash on Delivery order forms with phone validation, and bKash/Nagad payment options for Bangladeshi customers.",
            "Message match between the keyword, the ad and the page headline also improves Quality Score — which lowers your cost per click over time.",
          ],
          bullets: [
            "Sub-second mobile landing pages for 3G/4G shoppers",
            "1-click COD order forms with SMS/WhatsApp confirmation",
            "Keyword-to-headline message match for Quality Score",
            "A/B testing of headlines, offers and form friction",
          ],
        },
        {
          heading: "Meta + Google as One Growth System",
          body: [
            "Most Bangladesh e-commerce brands I work with run Meta and Google together: Facebook and Instagram ads introduce the product, Google captures the follow-up searches, and remarketing brings back visitors who almost ordered. One person managing both sides means one tracking setup, one funnel and one honest report.",
            "I also work remotely with global e-commerce brands and agencies that need a senior media buyer without agency overhead — transparent USD pricing is published on the packages page before we ever get on a call.",
          ],
          bullets: [
            "Meta + Google campaigns managed as one funnel",
            "Server-side Meta CAPI and GA4 tracking aligned together",
            "Direct communication with the person running your ads",
            "Free strategy and ad account audit to start",
          ],
        },
      ]}
      process={[
        {
          title: "Free Audit",
          description:
            "I review your Google Ads account (or market and keywords if you are starting fresh), tracking setup and landing page, then show where budget would leak.",
        },
        {
          title: "Tracking & Landing Page",
          description:
            "GA4/GTM conversion tracking is installed and tested, and the landing page is fixed or built so clicks turn into orders and leads.",
        },
        {
          title: "Campaign Launch & Testing",
          description:
            "Search, Performance Max and YouTube campaigns go live with structured keyword groups, ad copy tests and negative keyword protection.",
        },
        {
          title: "Scale & Report",
          description:
            "Budget scales step by step on proven keywords and audiences, with weekly plain-language reports on spend, orders and cost per result.",
        },
      ]}
      faqs={[
        {
          question: "How much does a Google Ads expert in Bangladesh cost?",
          answer:
            "Standard Ads Management is priced based on your actual advertising spend (paid according to the applicable USD exchange rate, no fixed monthly management fee), and Premium Complete Marketing Management is $167/month. The advertising budget itself is separate and paid directly to Google.",
        },
        {
          question: "Do I need a website to run Google Ads?",
          answer:
            "Yes — Google Ads sends people to a page, so you need at least a fast landing page. If you only sell through a Facebook page today, I can build a one-page COD landing page with an order form and tracking first, then launch Search campaigns to it.",
        },
        {
          question: "Google Ads or Facebook Ads — which is better for my business?",
          answer:
            "They do different jobs. Facebook and Instagram ads create demand for products people were not actively searching for; Google Ads captures people already searching with buying intent. Many Bangladesh brands get the best cost per order running both together with shared tracking.",
        },
        {
          question: "Can you set up conversion tracking for Google Ads?",
          answer:
            "Yes. GA4 and Google Tag Manager conversion tracking — purchases, form submissions and calls — is set up and tested with real test orders before campaigns scale, alongside Meta Pixel and server-side CAPI where needed.",
        },
        {
          question: "How fast will I see results from Google Ads?",
          answer:
            "Tracking, landing page and first campaigns are typically live within 3 to 5 business days. Meaningful optimization data usually arrives within the first 1 to 2 weeks of spend; anyone guaranteeing a specific ROAS before testing your offer and keywords is guessing.",
        },
      ]}
      relatedLinks={[
        {
          href: "/facebook-ads-expert-bangladesh",
          label: "Facebook & Meta Ads Expert in Bangladesh",
          description:
            "Meta ads management with video creatives, COD funnels and CAPI tracking for e-commerce and f-commerce brands.",
        },
        {
          href: "/meta-capi-setup",
          label: "Meta Pixel & CAPI Setup",
          description:
            "Server-side Conversions API with event deduplication and Event Match Quality 8+, so Meta optimizes on real purchases.",
        },
        {
          href: "/landing-page-design-bangladesh",
          label: "COD Landing Page Design in Bangladesh",
          description:
            "Sub-second mobile landing pages with 1-click Cash on Delivery order forms and bKash/Nagad checkout.",
        },
      ]}
    />
  );
}
