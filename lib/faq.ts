/**
 * Shared, answer-first FAQ content for SEO / AEO / GEO.
 *
 * Rules for this file (keep them when editing):
 * - Every answer must be true of the site as it stands today. No invented
 *   contact details, location, socials, prices, timelines, testimonials,
 *   ratings, results, team members or founding dates.
 * - The visible FAQ (components/seo/FaqSection.tsx) renders these strings
 *   verbatim and emits matching FAQPage JSON-LD from the same objects, so
 *   structured data can never drift from what visitors actually read.
 * - Public contact (owner-supplied 2026-12-25): jaslindap@gmail.com and
 *   +234 902 447 3111 (phone and WhatsApp). The enquiry form on /contact/
 *   prepares an enquiry summary for the visitor to copy, download or open
 *   in their own email app addressed to that inbox; online sending from
 *   the form itself is not connected yet. The "how do I start" answer
 *   says so. Update it when a real form endpoint is connected.
 */

export type FaqItem = {
  question: string;
  answer: string;
};

export const generalFaqs: FaqItem[] = [
  {
    question: "What is Jaslinda Agency?",
    answer:
      "Jaslinda Agency is a creative technology studio — one studio for the whole job, under the line “Built to be chosen.” It brings websites and e-commerce, AI agents and automation, video and social content, branding, digital marketing and SEO, publishing and book editing, virtual assistance, and travel and hospitality support together under one brief, one design language and one standard of execution, instead of leaving you to coordinate separate freelancers for each part.",
  },
  {
    question: "What services does Jaslinda Agency offer?",
    answer:
      "Jaslinda Agency offers 245 services across 10 departments: Web Design & Technology; AI, Automation & Innovation; Video Production & Digital Media; Creative Design & Branding; Digital Marketing & Growth; E-commerce & Online Business; Publishing, Writing & Author Services; Virtual Assistance & Business Support; Travel, Airbnb & Hospitality; and SEO, Research & Digital Strategy. Each department and every individual service has its own page on this site, with what it covers and a labelled sample of the kind of work involved.",
  },
  {
    question: "Who is Jaslinda Agency for?",
    answer:
      "Jaslinda Agency is for businesses, founders, creators and authors who need to be understood, trusted and contacted online — for example a business that needs a website with a clear offer and an easy enquiry path, a store that needs to sell properly, an author preparing a book, or a hospitality listing that needs to look irresistible before the stay begins. If you are not sure which service fits, start from the outcome you want rather than the deliverable, and the right department can be identified from there.",
  },
  {
    question: "How do I start a project with Jaslinda Agency?",
    answer:
      "Email jaslindap@gmail.com, call or WhatsApp +234 902 447 3111, or start on the contact page of this website (/contact/): the project form walks you through what you need and prepares a clean enquiry summary you can copy, download or open in your own email app addressed to us — online sending from the form itself is not connected yet, so nothing is submitted or stored by the page until you send that summary yourself. You can also use Ask Jas, the assistant on this site, to talk through which service fits before you enquire. From there the process is: discover (goals, audience, constraints), strategize (scope and priorities agreed in writing), create, develop, refine, and deliver with handover and documentation.",
  },
  {
    question: "Can I hire Jaslinda Agency for one service, or do I need several?",
    answer:
      "Either. A single service — one website, one film, one automation, one book edit — is a complete engagement on its own. Where a project genuinely spans departments, such as a website plus branding plus the follow-up automation behind its enquiry form, the disciplines share one brief so the pieces are designed to work together rather than handed between strangers. You only commission the parts your project actually needs.",
  },
  {
    question: "What is the difference between client work, concepts, demonstrations and samples on this site?",
    answer:
      "They are labelled honestly and never mixed up. The portfolio shows 7 real client projects first, followed by 15 labelled pieces of other work: concept projects (self-initiated designs for imagined brands), demonstrations (working systems built to show how something functions) and sample work (examples of a craft, such as editing or formatting). Service pages also carry labelled samples showing the kind of output a service produces. Only the pieces marked “Client project” are work done for a real client; everything else is there to show capability, not to imply a client relationship.",
  },
  {
    question: "How much does it cost to work with Jaslinda Agency?",
    answer:
      "There is no fixed price list, because the honest price depends on the scope: what is being made, how much of it, what already exists to build on, which platforms or tools are involved, and how much ongoing support you want after delivery. Pricing is quoted per project — you describe the outcome on the contact page, the scope and priorities are agreed in writing, and you receive a quote for that agreed scope before work begins, so you can decide with the full picture rather than a headline figure that changes later.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on the same factors as pricing: the size and complexity of the scope, how many departments are involved, how ready your content, materials and decisions are, any third-party platforms or approvals in the chain, and the review points built into the process. Rather than promising a generic duration, the schedule for your project is set out as part of the written scope before work begins, with staging or review points you can click through or respond to along the way.",
  },
  {
    question: "Can Jaslinda Agency work with me remotely?",
    answer:
      "Projects are set up to be briefed, reviewed and delivered online: the enquiry starts on this website, work in progress is shared through staging environments and review points you can open from anywhere, and delivery includes handover and documentation. What a specific project needs — for example any on-site filming or in-person element — is confirmed when the scope is agreed, so raise it in your enquiry if it matters to you.",
  },
  {
    question: "Does Jaslinda Agency use AI, and who checks the work?",
    answer:
      "Yes — AI agents and automation are one of the studio's own departments, and AI tools are used where they genuinely help, including the Ask Jas assistant on this site. The approach is AI for speed and scale, human judgement for taste, accuracy and accountability: creative direction, facts, figures and anything customer-facing are reviewed by a person before they are published or sent, and samples or AI-assisted pieces on this site are labelled as what they are rather than passed off as something else.",
  },
];

/**
 * Subset for the services index / department pages: the questions a visitor
 * browsing services is most likely asking. Reuses the exact same objects as
 * generalFaqs so wording (and FAQPage JSON-LD) stays identical everywhere.
 * If a page renders both lists, render only one FaqSection to avoid duplicate
 * FAQPage structured data for the same questions.
 */
export const servicesFaqs: FaqItem[] = [
  generalFaqs[1], // What services does Jaslinda Agency offer?
  generalFaqs[4], // One service, or several?
  generalFaqs[5], // Client work vs concepts/demonstrations/samples
  generalFaqs[6], // How much does it cost?
  generalFaqs[7], // How long does a project take?
  generalFaqs[3], // How do I start a project?
];
