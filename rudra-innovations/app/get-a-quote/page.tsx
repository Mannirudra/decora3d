import type { Metadata } from "next";
import { Clock, FileLock2, MessageCircle, Mail } from "lucide-react";
import QuoteWizard from "@/components/quote/QuoteWizard";
import { COMPANY } from "@/lib/content/company";

export const metadata: Metadata = {
  title: "Get a Quote | Rudra Innovations",
  description:
    "Request a quote for 3D printing, product design, tooling, automotive engineering or IoT/AI solutions. Upload your models and drawings — we reply within 24 hours.",
  alternates: { canonical: "/get-a-quote" },
};

const NEXT_STEPS = [
  { icon: Clock, title: "Reply within 24 hours", text: "An engineer reviews your files and requirement — not a call centre." },
  { icon: FileLock2, title: "NDA on request", text: "We sign an NDA before detailed discussion. Your files are used only to quote." },
  { icon: Mail, title: "Itemised quotation", text: "Process, material, lead time and price per part or per phase." },
];

export default function GetAQuotePage() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0A] pt-32 pb-24">
      <div className="absolute inset-0 blueprint-bg opacity-25 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <header className="max-w-3xl mb-12">
          <p className="section-label mb-4 inline-flex items-center gap-2">
            <span className="w-6 h-px bg-[#E10600]" />
            Get a Quote
          </p>
          <h1 className="font-display text-6xl lg:text-7xl leading-[0.95] tracking-wide text-white">
            Tell us what you&apos;re <span className="text-[#E10600]">building</span>
          </h1>
          <p className="mt-4 text-white/60 text-lg">Four short steps. Upload models or drawings and get an engineer&apos;s response.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
          <QuoteWizard />

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="border border-white/10 bg-[#0f0f0f] p-6">
              <div className="section-label mb-5">What happens next</div>
              <ul className="space-y-5">
                {NEXT_STEPS.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-3">
                    <Icon size={18} className="text-[#E10600] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-white text-sm font-medium">{title}</div>
                      <p className="text-white/50 text-xs leading-relaxed mt-0.5">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-white/10 bg-[#0f0f0f] p-6 space-y-3">
              <div className="section-label">Prefer to talk?</div>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white hover:text-[#25D366]">
                <MessageCircle size={16} className="text-[#25D366]" /> WhatsApp {COMPANY.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 text-sm text-white hover:text-[#E10600]">
                <Mail size={16} className="text-[#E10600]" /> {COMPANY.email}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
