import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { BUSINESS, FAQS } from "../../lib/siteInfo";

export const metadata = {
  title: "FAQ | Dimplesluxe",
  description:
    "Answers about Dimplesluxe delivery, returns, 100% human hair bundles, crochet hair, bundle counts and hair care.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <section className="border-b border-black bg-black py-14 text-white sm:py-20">
          <div className="luxe-shell">
            <p className="text-[0.62rem] font-black uppercase tracking-[0.22em] text-[#ff5da6]">Help centre</p>
            <h1 className="luxe-display mt-4 max-w-[12ch] text-[clamp(3rem,7vw,6.5rem)] text-white">
              Questions, answered.
            </h1>
            <p className="mt-5 max-w-xl text-sm font-medium leading-6 text-white/65 sm:text-base">
              Delivery, returns, bundle counts and hair care. If your question isn&rsquo;t here, ask Sleek by Dimples on the homepage or email us.
            </p>
          </div>
        </section>

        <section className="luxe-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_.42fr]">
          <div className="border-t border-black">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group border-b border-black/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-black uppercase leading-tight tracking-[-0.03em] sm:text-xl">
                    {faq.question}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/15 transition duration-300 group-open:rotate-45 group-open:border-[#ff1783] group-open:bg-[#ff1783]">
                    <Plus size={17} />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-sm leading-7 text-black/68 sm:text-base">{faq.answer}</p>
              </details>
            ))}
          </div>

          <aside className="h-fit bg-[#fff2f8] p-7 sm:p-9 lg:sticky lg:top-32">
            <p className="luxe-kicker">Still need help?</p>
            <p className="mt-4 text-2xl font-black uppercase leading-[.95] tracking-[-0.05em]">
              Talk to a real stylist.
            </p>
            <p className="mt-4 text-sm leading-6 text-black/65">
              Send us the look you want and we&rsquo;ll match the texture, length and bundle count.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/concierge" className="luxe-button-dark">
                Ask the concierge <ArrowUpRight size={16} />
              </Link>
              <a href={`mailto:${BUSINESS.email}`} className="luxe-button-quiet">
                {BUSINESS.email}
              </a>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="luxe-link mt-2 self-start">
                DM us on Instagram @{BUSINESS.instagramHandle}
              </a>
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
