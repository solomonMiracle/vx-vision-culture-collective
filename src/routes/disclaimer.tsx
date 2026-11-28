import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  staticData: { sitemap: true },
  head: () => pageHead(
    "Website Disclaimer & Legal Notice | VX International",
    "VX International's website disclaimer covering information, intellectual property, official recognition, third party content, privacy and legal enquiries.",
    "/disclaimer",
  ),
  component: Disclaimer,
});

const sections = [
  {
    title: "General information",
    paragraphs: [
      "This website provides information about VX International Tech Conferences and Business Summits, referred to in this notice as VX International, and its events, programmes, research, publications and professional activities.",
      "Content is provided for general informational, educational and professional purposes. We endeavour to keep it accurate and current, but do not warrant its completeness, accuracy, reliability or suitability for a particular purpose. Information may be amended or withdrawn without prior notice. Event arrangements should be checked against the latest official communications.",
      "Website content, downloadable resources and automated conference assistant responses do not constitute legal, financial, immigration or other regulated professional advice. Seek appropriately qualified advice before making decisions that require it.",
    ],
  },
  {
    title: "Intellectual property and brand protection",
    paragraphs: [
      "The VX International name, logo, visual identity, original website content, publications, conference materials, graphics, certificates and digital resources are protected by applicable intellectual property laws. Rights belong to VX International or the relevant rights holder.",
      "Unless expressly permitted, protected materials may not be reproduced, modified, distributed, published or commercially exploited without prior written permission. Resources expressly offered for download may be saved for personal information and event participation; this does not grant permission to alter them, remove attribution or use them commercially.",
      "Use of our name, logo or institutional identity to suggest an unauthorised affiliation, partnership, sponsorship or endorsement is prohibited. We reserve the right to take appropriate action against infringement, impersonation and misrepresentation.",
    ],
  },
  {
    title: "Awards, certificates and recognition",
    paragraphs: [
      "Awards, certificates, appointments and recognitions issued by VX International are subject to the applicable criteria, procedures and authorisation. Each represents only the achievement, contribution or distinction stated in the relevant document.",
      "Recognition does not guarantee professional competence, employment, academic admission, funding, immigration approval or eligibility for an external programme. Authentic documents may be presented for legitimate evidential purposes, but acceptance is determined by the receiving organisation or authority.",
      "Authenticity may be verified directly with VX International. Unauthorised alteration, fabrication, duplication, transfer or misrepresentation of certificates and awards is prohibited.",
    ],
  },
  {
    title: "Research, innovation and technology",
    paragraphs: [
      "Research findings, technical discussions and contributions are provided for educational and professional engagement. Authors' opinions do not necessarily represent the official position of VX International or its partners unless expressly stated.",
      "Users should independently assess information before relying on it for commercial, operational, scientific or professional decisions.",
    ],
  },
  {
    title: "Partners, contributors and external links",
    paragraphs: [
      "Third party names, logos, articles and contributions remain the property of their respective owners. Inclusion does not transfer intellectual property rights. A reference or link alone does not establish an endorsement, sponsorship, agency relationship or institutional affiliation; official relationships are those expressly identified by VX International.",
      "External websites and resources are provided for convenience. We do not control their content, security, availability or privacy practices. Review their terms and privacy notices before using them.",
    ],
  },
  {
    title: "User conduct",
    paragraphs: [
      "Users must not impersonate VX International or its representatives; falsify official documents or communications; unlawfully exploit protected materials; misrepresent affiliations, awards or endorsements; use the website for fraudulent, defamatory or misleading purposes; or attempt to compromise its security or functionality.",
      "We reserve the right to investigate suspected misuse, restrict access where appropriate and take lawful action to protect the organisation and its community.",
    ],
  },
  {
    title: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by applicable law, VX International is not liable for losses arising from reliance on website information, temporary unavailability, external websites, third party contributions or unauthorised use of materials by others.",
      "Nothing in this notice excludes or limits liability where doing so would be unlawful, including liability for fraud or fraudulent misrepresentation, or death or personal injury caused by negligence. Your statutory rights are not affected.",
    ],
  },
  {
    title: "Privacy and data protection",
    paragraphs: [
      "Event registration takes place on Eventbrite, which receives and processes the information you provide under its own privacy notice. VX International may receive registration information as the event organiser for event administration and attendee communications. External social links take you to the relevant platform; this website does not embed their feeds or advertising pixels.",
      "If you contact us by email, we receive the information you send and use it to handle your enquiry. Do not send sensitive personal information unless it is necessary and has been requested through an appropriate channel. Contact info@vxsummit.com for questions about your information or to exercise applicable data protection rights.",
      "The conference assistant sends the conversation you submit to our service and AI service providers through Lovable to generate a response. The website holds the conversation in the current page and does not save a conversation history. Service providers may process request data under their own terms and privacy policies. Do not submit confidential or sensitive information to the assistant.",
      "Lovable's visitor analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load and errors. It also records clicks and our document download events, distinguishing the flyer, bulletin and brochure. Detailed data is kept for 90 days and daily summaries for a year.",
      "We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you.",
      "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.",
    ],
  },
  {
    title: "Changes to this notice",
    paragraphs: [
      "We may revise this notice to reflect changes in our activities, services or applicable legal requirements. The latest version published here applies from its stated effective date.",
    ],
  },
  {
    title: "Governing law and jurisdiction",
    paragraphs: [
      "This notice is governed by the laws of England and Wales, subject to mandatory legal protections that apply in other jurisdictions. Disputes are subject to the jurisdiction of the courts of England and Wales where legally permissible. This does not remove any mandatory rights you may have to bring a claim in another jurisdiction.",
    ],
  },
];

function Disclaimer() {
  return (
    <>
      <section className="border-b border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <p className="eyebrow text-accent">VX International</p>
          <h1 className="mt-5 max-w-4xl font-display-hero text-4xl tracking-normal sm:text-6xl">Website disclaimer<br />and legal notice.</h1>
          <p className="mt-6 text-sm text-muted-foreground">Effective date: <time dateTime="2026-11-28">28 November 2026</time></p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="max-w-3xl">
          {sections.map((section, index) => (
            <section key={section.title} className="border-b border-border py-8 first:pt-0">
              <SectionHeading number={String(index + 1).padStart(2, "0")} label="Legal notice" title={section.title} />
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                {section.title === "Privacy and data protection" && (
                  <p>Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">Lovable's privacy policy</a> explains how it handles it.</p>
                )}
              </div>
            </section>
          ))}
          <section className="py-8">
            <SectionHeading number="11" label="Official enquiries" title="Permissions and verification" />
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">For intellectual property permissions, certificate verification, official recognition, affiliations or website enquiries, contact <a href="mailto:info@vxsummit.com" className="text-accent underline underline-offset-4">info@vxsummit.com</a>.</p>
          </section>
        </div>
      </div>
    </>
  );
}