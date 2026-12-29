import React from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { defaultSiteContent } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How TAZUL SHAHIN (tazulshahin.com) collects, uses and protects your information — contact and free-audit forms, cookies, and advertising disclosure.",
  path: "/privacy-policy",
  keywords: ["privacy policy", "tazulshahin.com privacy"],
});

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Who this policy covers",
    body: (
      <p>
        This Privacy Policy explains how <strong>TAZUL SHAHIN</strong> (&ldquo;I&rdquo;,
        &ldquo;me&rdquo;) handles information when you visit{" "}
        <strong>www.tazulshahin.com</strong>, read the blog, or contact me about digital
        marketing and web development services. By using this website you agree to the
        practices described here.
      </p>
    ),
  },
  {
    heading: "Information you give me directly",
    body: (
      <>
        <p>
          When you submit the contact form or the{" "}
          <Link href="/free-audit" className="font-semibold text-blue-700 hover:text-blue-800">
            free audit request form
          </Link>
          , I receive the details you type in — typically your name, email address, phone or
          WhatsApp number, your store/Page/ad account link, approximate monthly ad spend, and a
          description of the problem you want reviewed.
        </p>
        <p>
          I use this information only to reply to you, prepare the audit or proposal you asked
          for, and continue the conversation about working together. I do not sell your
          information, and I do not add you to a marketing list without your consent.
        </p>
      </>
    ),
  },
  {
    heading: "Information collected automatically",
    body: (
      <p>
        Like most websites, my hosting provider records standard technical logs (such as IP
        address, browser type, pages visited and timestamps) for security and reliability. I
        also review aggregated, anonymous search performance data from Google Search Console —
        for example which search terms bring visitors to the blog — which does not identify
        individual visitors.
      </p>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        This site uses only the cookies needed for it to function securely (for example, an
        admin session cookie that applies only to me). If advertising or analytics tools are
        added to the blog in the future, they may set their own cookies as described in the
        next section, and this policy will be updated to name them. You can block or delete
        cookies in your browser settings at any time; the blog and service pages remain
        readable without them.
      </p>
    ),
  },
  {
    heading: "Advertising disclosure (Google AdSense)",
    body: (
      <>
        <p>
          Blog pages on this site may display advertising served by Google AdSense or similar
          networks. Third-party vendors, including Google, use cookies to serve ads based on
          your prior visits to this and other websites. Google&rsquo;s use of advertising
          cookies enables it and its partners to serve ads to you based on your visit to this
          site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalised advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:text-blue-800"
          >
            Google Ads Settings
          </a>
          . You can also opt out of some third-party vendors&rsquo; use of cookies for
          personalised advertising at{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:text-blue-800"
          >
            www.aboutads.info
          </a>
          . Advertising, if shown, appears on blog pages only — never on pricing, case study or
          audit pages.
        </p>
      </>
    ),
  },
  {
    heading: "How your information is shared",
    body: (
      <p>
        I share information only with the service providers needed to run this website and
        reply to you (website hosting, email, and WhatsApp if you choose to continue the
        conversation there), or where required by law. Client ad account data that clients
        grant me access to for campaign work is used solely for that client&rsquo;s work and is
        never published with account identifiers; public case studies show results only.
      </p>
    ),
  },
  {
    heading: "Data retention and your rights",
    body: (
      <p>
        Enquiry and audit-request details are kept only as long as needed to respond and, if we
        work together, for the duration of the engagement and normal business records. You may
        ask me at any time to show, correct or delete the personal information I hold about
        you, and I will do so unless I am legally required to keep it.
      </p>
    ),
  },
  {
    heading: "Children's privacy",
    body: (
      <p>
        This website offers business services and is not directed at children under 13. I do
        not knowingly collect personal information from children.
      </p>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If this policy changes — for example when advertising is enabled on the blog — the
        updated version will be published on this page with a new &ldquo;last updated&rdquo;
        date.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  const profile = defaultSiteContent.profile;
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <SiteHeader phone={profile.phone} />
      <main className="pb-24 pt-32 sm:pt-40">
        <div className="container-x">
          <span className="eyebrow eyebrow-light">Privacy Policy</span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
            Your information, handled plainly.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Last updated: 29 December 2026 · TAZUL SHAHIN, Dhaka, Bangladesh
          </p>

          <div className="mt-14 max-w-3xl space-y-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-600">
                  {section.body}
                </div>
              </section>
            ))}

            <section>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">Contact</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Questions about this policy or your data? Email{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-semibold text-blue-700 hover:text-blue-800"
                >
                  {profile.email}
                </a>{" "}
                or use the{" "}
                <Link href="/contact" className="font-semibold text-blue-700 hover:text-blue-800">
                  contact page
                </Link>
                . You can also read the{" "}
                <Link href="/blog" className="font-semibold text-blue-700 hover:text-blue-800">
                  blog guides
                </Link>{" "}
                or request a{" "}
                <Link
                  href="/free-audit"
                  className="font-semibold text-blue-700 hover:text-blue-800"
                >
                  free audit
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter phone={profile.phone} email={profile.email} location={profile.location} />
    </div>
  );
}
