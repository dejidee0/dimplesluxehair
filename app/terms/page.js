import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { BUSINESS, DELIVERY, PREORDER, RETURNS_DAYS } from "../../lib/siteInfo";

export const metadata = {
  title: "Terms & Conditions | Dimplesluxe",
  description:
    "The terms that apply when you shop with Dimplesluxe: orders, payment, delivery, returns, refunds and custom orders.",
};

const LAST_UPDATED = "23 December 2026";

const sections = [
  {
    id: "about",
    title: "About us",
    body: [
      `${BUSINESS.name} ("we", "us", "our") sells 100% human hair bundles and crochet hair online through this website. We are based in the ${BUSINESS.country}.`,
      `You can contact us at any time by emailing ${BUSINESS.email} or messaging us on Instagram @${BUSINESS.instagramHandle}.`,
      "These terms apply to every order you place with us. Please read them before ordering. By placing an order you confirm that you accept them. Nothing in these terms affects your legal rights as a consumer.",
    ],
  },
  {
    id: "products",
    title: "Our products",
    body: [
      "Our hair is 100% human hair. Because it is a natural product, the colour, texture and curl pattern can vary slightly from bundle to bundle and from the photos on our website, which are for illustration.",
      "Lengths are measured with the hair pulled straight, so curly and wavy textures will look shorter when relaxed. A small variation of about one inch is normal.",
      "We recommend that hair is installed by a professional stylist. Please do a patch or allergy test before any colouring or chemical treatment.",
    ],
  },
  {
    id: "orders",
    title: "Placing an order",
    body: [
      "When you place an order we will email you to confirm we have received it. A contract between us is formed when we confirm your order has been dispatched.",
      "We may decline or cancel an order, for example if an item is out of stock, if there is an obvious pricing error, or if we cannot verify your payment. If this happens we will tell you and refund any money you have paid in full.",
      "Please check your order details, including your delivery address, before you pay. Let us know as soon as possible if anything needs changing.",
    ],
  },
  {
    id: "pricing",
    title: "Prices and payment",
    body: [
      "Prices are shown in pounds sterling (GBP) and include any applicable taxes. Where prices are shown in Nigerian naira (NGN), the conversion is a guide only; the amount charged is the amount shown at checkout.",
      "Delivery charges are added at checkout before you pay.",
      "We accept major debit and credit cards, Apple Pay, Google Pay and PayPal through our secure payment providers, and Paystack for naira payments. We never see or store your full card details.",
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    body: [
      `Standard UK delivery costs ${DELIVERY.standardLabel} and usually arrives within ${DELIVERY.standardTime}. Express UK delivery costs ${DELIVERY.expressLabel} and usually arrives within ${DELIVERY.expressTime}. All orders are tracked.`,
      "We also ship internationally. International delivery charges and times depend on the destination and are shown before you pay. Any customs duties or import taxes in your country are your responsibility.",
      "Delivery times are estimates and can be affected by courier delays or events outside our control. The hair becomes your responsibility once it has been delivered to the address you gave us.",
      "If your parcel is lost or arrives damaged, please contact us within 7 days of the expected delivery date and we will help put it right.",
    ],
  },
  {
    id: "returns",
    title: "Returns and refunds",
    body: [
      `You can return hair within ${RETURNS_DAYS} days of delivery as long as it is unused: unworn, unwashed, uncut, uncoloured, not chemically treated and still in its original packaging with all bands, tags and seals attached.`,
      `For health and hygiene reasons we cannot accept returns of hair that has been worn, installed, washed, cut, coloured or had its seal removed, unless it is faulty.`,
      `To start a return, email ${BUSINESS.email} with your order number before sending anything back. Unless the item is faulty or we sent the wrong item, you pay the return postage, and we recommend a tracked service.`,
      "Once we receive and check the returned hair, we will refund the price of the item to your original payment method within 14 days. The original delivery charge is refunded only if you return the whole order.",
    ],
  },
  {
    id: "faulty",
    title: "Faulty or incorrect items",
    body: [
      "If your hair is faulty or not as described, you have rights under the Consumer Rights Act 2015. Please contact us with your order number and photos, and we will offer a repair, replacement or refund as the law requires. We will cover the return postage for faulty items.",
      "Normal shedding, tangling caused by product build-up or friction, and changes caused by heat, colouring or chemical treatment are not faults.",
    ],
  },
  {
    id: "custom",
    title: "Custom orders and pre-orders",
    body: [
      "Custom orders made to your chosen texture, length, colour or bundle count are made to your specification. Once we have started sourcing or preparing a custom order it cannot be cancelled or returned unless it is faulty.",
      `Pre-orders are covered by our Pre-Order Policy (dimplesluxe.com${PREORDER.href}). Our current pre-order campaign closes on ${PREORDER.closes}, full payment is taken at checkout, and the estimated delivery date is ${PREORDER.estimatedDelivery}. If there is a significant delay we will tell you the revised date and your cancellation and refund options.`,
      "Pre-order purchases are subject to these returns and refund terms and UK consumer law. Pre-order status does not affect your statutory consumer rights, including cancellation and refund rights.",
    ],
  },
  {
    id: "promotions",
    title: "Discounts and promotions",
    body: [
      "Discount codes and promotions cannot be exchanged for cash, cannot be combined unless we say so, and may be withdrawn at any time. Each promotion may have its own extra terms, which we will make clear.",
    ],
  },
  {
    id: "accounts",
    title: "Your account",
    body: [
      "If you create an account, please keep your login details safe and tell us straight away if you think someone else has used your account. You are responsible for orders placed through your account.",
    ],
  },
  {
    id: "content",
    title: "Our content",
    body: [
      `All photos, videos, text, logos and branding on this website and on our Instagram belong to ${BUSINESS.name} or are used with permission. Please do not copy or reuse them without asking us first.`,
    ],
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: [
      "If we fail to keep to these terms, we are responsible for loss or damage you suffer that is a foreseeable result of our failure. We are not responsible for loss or damage that is not foreseeable, or for damage caused by incorrect installation, misuse, or colouring and chemical treatment.",
      "We do not exclude or limit our liability where it would be unlawful to do so, including for death or personal injury caused by our negligence, for fraud, or for breach of your legal rights as a consumer.",
    ],
  },
  {
    id: "privacy",
    title: "Your personal information",
    body: [
      `We use your personal information only to process your orders, deliver your hair, provide customer support and, if you sign up, send you our newsletter. We handle it in line with UK data protection law. Email ${BUSINESS.email} if you have any questions about your data or want it deleted.`,
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The version that applies to your order is the one shown on this page when you placed it.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    body: [
      "These terms are governed by the law of England and Wales. You can bring legal proceedings in the courts of England and Wales; if you live in Scotland or Northern Ireland, you can also bring them in your local courts.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <section className="border-b border-black bg-black py-14 text-white sm:py-20">
          <div className="luxe-shell">
            <p className="text-[0.62rem] font-black uppercase tracking-[0.22em] text-[#ff5da6]">Legal</p>
            <h1 className="luxe-display mt-4 max-w-[12ch] text-[clamp(3rem,7vw,6.5rem)] text-white">
              Terms &amp; conditions.
            </h1>
            <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-white/50">Last updated {LAST_UPDATED}</p>
          </div>
        </section>

        <section className="luxe-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[.34fr_1fr]">
          <nav aria-label="Terms sections" className="h-fit lg:sticky lg:top-32">
            <p className="luxe-kicker">On this page</p>
            <ol className="mt-5 space-y-2 text-sm font-semibold text-black/60">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="transition hover:text-[#c30059]">
                    {String(index + 1).padStart(2, "0")}&nbsp;&nbsp;{section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl">
            {sections.map((section, index) => (
              <article key={section.id} id={section.id} className="scroll-mt-32 border-t border-black/15 py-8 first:border-black first:pt-8">
                <h2 className="flex items-baseline gap-4 text-2xl font-black uppercase tracking-[-0.04em]">
                  <span className="text-xs tracking-[0.12em] text-[#ff1783]">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-7 text-black/70 sm:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}

            <div className="mt-6 bg-[#fff2f8] p-7">
              <p className="text-lg font-black uppercase tracking-[-0.03em]">Questions about these terms?</p>
              <p className="mt-2 text-sm leading-6 text-black/65">
                Email <a href={`mailto:${BUSINESS.email}`} className="font-bold text-[#c30059] underline underline-offset-4">{BUSINESS.email}</a> or read our <Link href="/faq" className="font-bold text-[#c30059] underline underline-offset-4">FAQ</Link> and <Link href="/pre-order-policy" className="font-bold text-[#c30059] underline underline-offset-4">Pre-Order Policy</Link>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
