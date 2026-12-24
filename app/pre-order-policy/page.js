import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { BUSINESS, PREORDER } from "../../lib/siteInfo";

export const metadata = {
  title: "Pre-Order Policy | Dimplesluxe",
  description: `How Dimplesluxe pre-orders work: the campaign closes ${PREORDER.closes}, with estimated delivery on ${PREORDER.estimatedDelivery}.`,
};

const linkClass = "font-bold text-[#c30059] underline underline-offset-4 hover:text-black";

const sections = [
  {
    id: "period",
    title: "Pre-order period",
    body: [
      <>Our current exclusive pre-order campaign closes on <strong className="text-black">{PREORDER.closes}</strong>.</>,
      "Customers are encouraged to secure their preferred products, lengths and textures before the closing date.",
    ],
  },
  {
    id: "delivery",
    title: "Production and delivery",
    body: [
      `Pre-orders have an estimated production and delivery timeframe of ${PREORDER.workingDays} working days following the closure of the pre-order campaign.`,
      "Working days exclude weekends and public holidays.",
      <>The estimated delivery date for this pre-order campaign is <strong className="text-black">{PREORDER.estimatedDelivery}</strong>.</>,
      "This timeframe accommodates production, international shipping, quality inspections, packaging and final delivery.",
    ],
  },
  {
    id: "payment",
    title: "Payment",
    body: [
      "Full payment is required at checkout to secure your pre-order. Customers will receive an order confirmation once payment has been successfully processed.",
    ],
  },
  {
    id: "quality",
    title: "Quality assurance",
    body: [
      "Every DimplesLuxe order undergoes quality checks before dispatch to ensure it meets our quality standards.",
      "We prioritise the quality and integrity of our products throughout the fulfilment process.",
    ],
  },
  {
    id: "updates",
    title: "Order updates and tracking",
    body: [
      "Customers will receive relevant updates regarding their pre-orders. Once your order has been dispatched, tracking information will be provided via email.",
    ],
  },
  {
    id: "delays",
    title: "Unexpected delays",
    body: [
      "Although we aim to fulfil all orders within the estimated timeframe, unforeseen circumstances such as supplier delays, customs clearance or courier disruptions may occasionally affect delivery.",
      "Should a significant delay occur, affected customers will be notified and provided with a revised estimated delivery date and their applicable cancellation and refund options.",
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations and refunds",
    body: [
      <>Pre-order purchases are subject to our <Link href="/terms#returns" className={linkClass}>Returns and Refund Policy</Link> and applicable UK consumer protection legislation.</>,
      "Pre-order status does not affect your statutory consumer rights, including applicable cancellation and refund rights.",
    ],
  },
  {
    id: "support",
    title: "Customer support",
    body: [
      <>For enquiries regarding your pre-order, please contact our customer support team through <Link href="/contact" className={linkClass}>www.dimplesluxe.com</Link> or email <a href={`mailto:${BUSINESS.email}`} className={linkClass}>{BUSINESS.email}</a>.</>,
      "Thank you for choosing DimplesLuxe and trusting us with your luxury hair investment.",
    ],
  },
];

export default function PreOrderPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <section className="border-b border-black bg-black py-14 text-white sm:py-20">
          <div className="luxe-shell">
            <p className="text-[0.62rem] font-black uppercase tracking-[0.22em] text-[#ff5da6]">DimplesLuxe policies</p>
            <h1 className="luxe-display mt-4 max-w-[12ch] text-[clamp(3rem,7vw,6.5rem)] text-white">
              Pre-order policy.
            </h1>
            <p className="mt-5 max-w-2xl text-sm font-medium leading-6 text-white/65 sm:text-base">
              At DimplesLuxe, we are committed to delivering exceptional quality, luxury and an outstanding customer experience. Our pre-order service allows customers to secure their preferred luxury hair products in advance.
            </p>

            <div className="mt-9 grid max-w-3xl gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-3">
              {[
                ["Pre-orders close", PREORDER.closes],
                ["Production & delivery", `${PREORDER.workingDays} working days after close`],
                ["Estimated delivery", PREORDER.estimatedDelivery],
              ].map(([label, value]) => (
                <div key={label} className="bg-black p-5">
                  <p className="text-[0.58rem] font-black uppercase tracking-[0.18em] text-[#ff5da6]">{label}</p>
                  <p className="mt-2 text-sm font-black leading-5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="luxe-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[.34fr_1fr]">
          <nav aria-label="Pre-order policy sections" className="h-fit lg:sticky lg:top-32">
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
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}

            <div className="mt-6 flex flex-col gap-5 bg-[#fff2f8] p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-lg font-black uppercase tracking-[-0.03em]">DIMPLES LUXE™ / The Hair Destination</p>
                <p className="mt-1 text-sm italic text-black/60">Luxury Hair Looks Good On You ♡</p>
              </div>
              <Link href="/products" className="luxe-button-dark shrink-0">
                Shop pre-orders <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
