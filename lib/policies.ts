import { site } from './site';

/**
 * The brand name and email come from lib/site.ts. Update `updated` whenever you change the text,
 * and change the text whenever the site starts doing something new (analytics, payments, newsletter).
 */
export type Block = string | string[]; // a paragraph, or a bulleted list
export type Policy = { slug: string; title: string; updated: string; intro: string; parts: [string, Block[]][] };

const { name, email } = site;
const updated = 'December 28, 2026';

export const policies: Policy[] = [
  {
    slug: 'privacy', title: 'Privacy Policy', updated,
    intro: `This policy explains what personal information ${name} (“we”, “us”) collects through this website, why we collect it, and the choices you have.`,
    parts: [
      ['Information we collect', [
        'You give us information when you book a call, write to us or phone us. Calls are booked through Calendly, which collects your details on its own page and passes them to us. This can include:',
        ['Contact details: your name, email address and phone number', 'Request details: the piece you are interested in, quantity, sizes, colors, timing and delivery city', 'Anything else you choose to put in a message'],
        'Our hosting provider also receives basic technical information whenever a page loads, such as your IP address, browser type, the page requested and the time. In the past 12 months we have collected only the categories listed in this section.',
        'Please do not send us sensitive information, such as payment card numbers, government ID numbers or health details. We do not ask for it.',
      ]],
      ['How we use it', [
        ['To answer questions and prepare quotes', 'To arrange, make and deliver a piece you ask us for', 'To keep the website working and protect it from misuse', 'To keep business records and meet legal obligations'],
        'We do not use your information for automated decisions that have a legal or similarly significant effect on you.',
      ]],
      ['When we share it', [
        'We do not sell your personal information, and we do not share it for cross-context behavioral or targeted advertising. We disclose it only:',
        ['To service providers that help us run the business, such as website hosting, booking (Calendly), email and delivery companies, and only for that work', 'When the law, a court order or a valid government request requires it', 'To protect the rights, property or safety of our customers, our business or others', 'To a new owner if the business is sold or merged, under the promises made in this policy'],
      ]],
      ['Cookies and tracking', [
        'We do not set advertising or analytics cookies on this website. Your browser may keep temporary copies of pages and images so they load faster, and you can clear these in your browser settings.',
        'Some images may load from an outside image service, which receives your IP address in order to send the picture. Links to Calendly, Instagram, WhatsApp and other websites lead to services with their own privacy policies.',
      ]],
      ['Do Not Track and Global Privacy Control', [
        'We do not track visitors over time or across other websites, and we do not allow others to do so through this site for advertising. For that reason, the site works the same way whether or not your browser sends a Do Not Track or Global Privacy Control signal. If we ever begin selling or sharing personal information, we will treat a Global Privacy Control signal as a request to opt out.',
      ]],
      ['Your privacy rights', [
        'Privacy rights in the United States depend on where you live. We offer the following to every visitor. You can ask us to:',
        ['Tell you what personal information we hold about you, where it came from, why we have it and who has received it', 'Give you a copy in a common format', 'Correct something that is wrong', 'Delete your information, unless we must keep it by law or to finish something you asked for', 'Stop using it to contact you'],
        `To make a request, email ${email} with the subject “Privacy request”. We will confirm your identity by matching what you send with the details we already hold. We aim to reply within 45 days, and will tell you if we need longer.`,
        'Someone you authorize can make a request for you. We may ask for proof of your permission. If we decline a request, you can reply to our decision and ask us to review it. You can also contact your state attorney general.',
        'We will not treat you differently, or offer you a worse price or service, because you used a privacy right.',
      ]],
      ['California residents', [
        'California law gives residents the right to know about, access, correct and delete personal information, to opt out of its sale or sharing, and to limit certain uses of sensitive information. We do not sell or share personal information, and we do not use sensitive information to work out things about you, so there is nothing to opt out of.',
        'California residents may also ask, once a year, whether we gave their personal information to other companies for those companies’ own direct marketing. We do not do this.',
      ]],
      ['Emails from us', [
        'We write to you about the request you sent. We will send marketing emails only if you ask for them. Each one will include a way to unsubscribe, and we will act on it within 10 business days.',
      ]],
      ['How long we keep it', [
        'We keep enquiries and quote requests for up to 24 months after our last contact with you. If you place an order, we keep the related records for as long as tax and accounting rules require. We then delete the information or remove anything that identifies you.',
      ]],
      ['Security', [
        'We use reasonable technical and organizational measures to protect personal information, and limit access to people who need it. No website or email is completely secure. If a breach affects your information, we will notify you as the law requires.',
      ]],
      ['Children', [
        'This website is meant for adults. We do not knowingly collect personal information from children under 13. If you believe a child has sent us information, email us and we will delete it.',
      ]],
      ['Visitors in other countries', [
        'We and our service providers may handle information in countries other than your own, where privacy laws can differ. Wherever it is handled, we protect it as this policy describes.',
      ]],
      ['Changes to this policy', [
        'When we change this policy, we post the new version here and update the effective date at the top. If a change significantly affects how we use information we already hold, we will put a clear notice on the website or email you before it applies.',
      ]],
      ['Contact us', [`For any question about this policy or your information, email ${email}.`]],
    ],
  },
  {
    slug: 'terms', title: 'Terms of Use', updated,
    intro: `These terms apply when you use the ${name} website or ask us for a quote. If you do not agree with them, please do not use the site.`,
    parts: [
      ['Using this website', [
        'You may browse the site and send us genuine enquiries. Please do not:',
        ['Break the law or infringe anyone’s rights', 'Send false details, spam or harmful code', 'Try to get into parts of the site or its systems that are not public', 'Collect content or data from the site by automated means without our permission'],
      ]],
      ['Quotes and orders', [
        'This website is a catalog. Pieces shown here are not offers to sell, and you cannot buy or pay on the site.',
        'Sending a quote request does not commit either of us. A quote we send is valid for the period written on it, or for 30 days if none is given. An order exists only when we both confirm it in writing. That confirmation will set out the price, taxes, payment, delivery, cancellation and return terms.',
      ]],
      ['Handmade variation', [
        'Our pieces involve handwork, so color, pattern and measurements can vary slightly from one to the next. Screens also show colors differently. If an exact shade or size matters to you, tell us before you order.',
      ]],
      ['Our content', [
        'The text, photographs, designs and logos on this site belong to us or are used with permission. You may view and share links to them. Please ask before you copy, sell or publish them elsewhere.',
      ]],
      ['Other websites', ['We link to other websites for convenience. We do not control them and are not responsible for their content or practices.']],
      ['No warranties', [
        'We try to keep the site accurate and available, but we provide it “as is” and “as available”, without warranties of any kind, to the extent the law allows. This does not affect any warranty that comes with a piece you order or that the law gives you.',
      ]],
      ['Limit of liability', [
        'To the extent the law allows, we are not liable for indirect or consequential losses that result from using this website. Nothing in these terms limits liability that cannot legally be limited, or takes away your rights as a consumer.',
      ]],
      ['Governing law', [
        'These terms are governed by the laws of the place where our business is established. If you are a consumer, you also keep the protections of the law where you live. Please contact us first, so we can try to settle any problem directly.',
      ]],
      ['Changes and contact', [`We may update these terms by posting a new version here with a new effective date. Questions? Email ${email}.`]],
    ],
  },
];
