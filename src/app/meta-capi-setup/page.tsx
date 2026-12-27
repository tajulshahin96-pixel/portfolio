import type { Metadata } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Meta Conversions API (CAPI) Setup Expert",
  description:
    "Meta Pixel and Conversions API setup by a tracking specialist: server-side CAPI via GTM, 100% event deduplication, Event Match Quality 8+ and GA4. For Bangladesh and global e-commerce stores.",
  path: "/meta-capi-setup",
  keywords: [
    "meta conversions api expert",
    "meta capi setup service",
    "facebook pixel setup bangladesh",
    "server side tracking expert",
    "meta pixel and capi setup",
    "event match quality",
    "server side gtm setup",
  ],
});

export default function MetaCapiSetupPage() {
  return (
    <SeoLandingPage
      path="/meta-capi-setup"
      breadcrumbLabel="Meta CAPI Setup"
      eyebrow="Server-Side Tracking · Bangladesh & Worldwide"
      heading={
        <>
          Meta Conversions API{" "}
          <span className="text-blue-600">(CAPI) Setup</span> That Counts
          Every Sale Once
        </>
      }
      intro="If your Meta Pixel misses purchases, double-counts orders or shows a low Event Match Quality score, Meta is optimizing your ads on broken data. I set up the Meta Pixel and server-side Conversions API together — deduplicated by event ID, enriched with hashed customer parameters and tested against real orders — for e-commerce and lead-generation brands in Bangladesh and worldwide."
      serviceName="Meta Pixel & Conversions API (CAPI) Setup"
      serviceDescription="Done-for-you Meta Pixel and server-side Conversions API setup via Google Tag Manager: event deduplication, Event Match Quality improvement, domain verification, GA4 and GTM configuration."
      sections={[
        {
          heading: "Why Browser-Only Pixel Tracking Loses Sales",
          body: [
            "Ad blockers, iOS privacy restrictions and browser cookie limits mean a growing share of purchases never reaches Meta from the browser. When those conversions are invisible, Advantage+ campaigns train on incomplete signals, retargeting audiences shrink and reported ROAS stops matching your actual orders.",
            "The Conversions API sends the same events directly from your server, where they cannot be blocked. Combined with the Pixel and deduplicated correctly, Meta receives every purchase, add-to-cart and checkout exactly once — with the customer data it needs to match buyers accurately.",
          ],
          bullets: [
            "Purchase, InitiateCheckout, AddToCart and ViewContent server events",
            "Shared event_id between browser and server for 100% deduplication",
            "Hashed email, phone and external ID for higher Event Match Quality",
            "fbp/fbc capture so click attribution survives cookie restrictions",
          ],
        },
        {
          heading: "What the CAPI Setup Includes",
          body: [
            "Every setup starts with an audit of your current Events Manager, GTM container and data layer, so we fix what is broken instead of stacking tags on top of it. Then I build the browser and server events together and validate them in Meta's Test Events tool against real test orders before anything goes live.",
            "The setup works on WordPress/WooCommerce, Shopify, custom Next.js funnels and one-page COD landing pages — including the Cash on Delivery order forms common in Bangladesh, where the purchase event must fire on form submission with the correct value and currency.",
          ],
          bullets: [
            "Server-side GTM container configuration and event forwarding",
            "GA4 and Google Ads conversion tracking aligned with Meta events",
            "Domain verification and catalog / product feed sync",
            "Test Events validation and a post-launch tracking health check",
          ],
        },
        {
          heading: "Event Match Quality 8+ and Clean Attribution",
          body: [
            "Sending events is only half the job. Match quality decides whether Meta can connect those events to real people. I enrich every event with properly hashed customer parameters, correct currency and value formatting, and deduplication keys — the details that move Event Match Quality into the 8+ range where the data allows.",
            "The result is steadier campaign optimization, larger and fresher retargeting audiences, and reporting you can reconcile with your actual order sheet instead of guessing which numbers to believe.",
          ],
          bullets: [
            "Hashed customer information parameters on every event",
            "Correct value, currency and content IDs for catalog matching",
            "Duplicate-source cleanup in Events Manager",
            "Consent-aware firing so tracking stays compliant",
          ],
        },
        {
          heading: "Start With a Free Tracking Audit",
          body: [
            "Not sure whether your tracking is broken? Book the free audit and I will check what fires, what is missing and what is being counted twice, then give you a prioritized fix list. If a full rebuild is needed, it is usually delivered as a fixed-scope sprint alongside your landing page.",
            "Tracking setup is also included in every growth package, so your ads, creatives, landing page and measurement are built as one system rather than four disconnected pieces.",
          ],
          bullets: [
            "Free audit of Pixel, CAPI, GTM and GA4 before you pay anything",
            "Fixed-scope setup with a clear deliverables list",
            "Works with WooCommerce, Shopify, WordPress and custom funnels",
            "Remote delivery for clients in Bangladesh and worldwide",
          ],
        },
      ]}
      process={[
        {
          title: "Tracking Audit",
          description:
            "I inspect Events Manager, your GTM container and live event firing to find missing, duplicated or low-quality events.",
        },
        {
          title: "Server-Side Build",
          description:
            "Pixel and CAPI events are rebuilt together via server-side GTM with shared event IDs and hashed customer parameters.",
        },
        {
          title: "Test With Real Orders",
          description:
            "Events are validated in Test Events against actual test purchases, checking values, currency and deduplication.",
        },
        {
          title: "Monitor & Hand Over",
          description:
            "After launch I verify Event Match Quality and event volume, then hand over documentation your team can maintain.",
        },
      ]}
      faqs={[
        {
          question: "What is the Meta Conversions API and do I need it?",
          answer:
            "The Conversions API (CAPI) sends conversion events from your server directly to Meta, alongside the browser Pixel. If you run purchase or lead campaigns, you need it: browser-only tracking loses a significant share of events to ad blockers and iOS restrictions, which weakens campaign optimization and reporting.",
        },
        {
          question: "Will CAPI double-count my purchases?",
          answer:
            "Not when it is set up correctly. The browser and server events share the same event_id, so Meta deduplicates them and counts each purchase once. Double-counting only happens with sloppy installs, which is why deduplication testing is part of every setup I deliver.",
        },
        {
          question: "Which platforms do you set up CAPI on?",
          answer:
            "WooCommerce, Shopify, WordPress, custom Next.js sites and one-page COD landing pages. For Bangladesh COD funnels, the purchase event fires on order-form submission with the correct order value, so Meta optimizes on real orders rather than page views.",
        },
        {
          question: "How long does a Meta CAPI setup take?",
          answer:
            "A standard store or funnel setup is typically completed within a few business days including testing. It is also available as part of the one-time Website & Tracking Sprint together with a landing page and ad account audit.",
        },
        {
          question: "What is Event Match Quality and why does it matter?",
          answer:
            "Event Match Quality (EMQ) scores how well Meta can match your events to real users, based on parameters like hashed email and phone. Higher EMQ means better attribution, bigger retargeting pools and stronger optimization signals. My setups target an EMQ score of 8 or higher where the available data allows.",
        },
      ]}
      relatedLinks={[
        {
          href: "/facebook-ads-expert-bangladesh",
          label: "Facebook Ads Expert in Bangladesh",
          description:
            "Full Meta ads management built on clean tracking: campaigns, video creatives and scaling protocols.",
        },
        {
          href: "/landing-page-design-bangladesh",
          label: "COD Landing Page Design in Bangladesh",
          description:
            "Fast mobile landing pages with 1-click Cash on Delivery forms that fire accurate purchase events.",
        },
        {
          href: "/packages",
          label: "Growth Packages & Pricing",
          description:
            "Tracking setup is included in every bundle. Compare the packages and what each tier delivers.",
        },
      ]}
    />
  );
}
