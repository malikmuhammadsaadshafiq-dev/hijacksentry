import Navbar from "@/components/Navbar";
import PricingCard from "@/components/PricingCard";
import { Check, HelpCircle } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for sellers just getting started with Brand Registry protection.",
    features: [
      "5 ASINs monitored",
      "Email alerts only",
      "Daily scans",
      "Basic threat detection",
      "Community support",
      "Manual C&D templates",
    ],
    cta: "Get Started Free",
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    description: "For growing sellers who need real-time protection and automation.",
    features: [
      "50 ASINs monitored",
      "Real-time SMS + Email alerts",
      "Sub-5 minute detection",
      "Risk scoring algorithm",
      "Automated C&D generation",
      "Buy box timeline visualization",
      "Priority email support",
      "Brand Registry integration",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Business",
    price: "$49",
    period: "/month",
    description: "For power sellers and agencies managing multiple brands.",
    features: [
      "Unlimited ASINs",
      "Real-time alerts (all channels)",
      "API access",
      "White-label reports",
      "Automated takedown requests",
      "Counterfeit image detection (pHash)",
      "Dedicated account manager",
      "Custom legal templates",
      "Slack integration",
    ],
    cta: "Contact Sales",
  },
];

const faqs = [
  {
    question: "How does the 14-day free trial work?",
    answer:
      "Start with any paid plan and get full access for 14 days. No credit card required. Cancel anytime before the trial ends and pay nothing.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade at any time. Prorated charges will be applied to your next billing cycle.",
  },
  {
    question: "Do I need Amazon Brand Registry?",
    answer:
      "Yes, HijackSentry requires active Brand Registry status to access Amazon's APIs and submit takedown requests on your behalf.",
  },
  {
    question: "What happens if I exceed my ASIN limit?",
    answer:
      "We'll notify you when you approach your limit. You can upgrade instantly or rotate which ASINs are actively monitored.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white">
        {/* Header */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Protect your Amazon listings without breaking the bank. No percentage fees, 
              no hidden costs. Just flat-rate protection.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {tiers.map((tier) => (
                <PricingCard key={tier.name} tier={tier} />
              ))}
            </div>

            {/* Feature Comparison */}
            <div className="mt-20 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 text-center mb-12">
                Compare Features
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-4 px-4 font-semibold text-slate-900">
                        Feature
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-slate-900">
                        Free
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-slate-900">
                        Pro
                      </th>
                      <th className="text-center py-4 px-4 font-semibold text-slate-900">
                        Business
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { name: "ASINs Monitored", free: "5", pro: "50", business: "Unlimited" },
                      { name: "Detection Speed", free: "Daily", pro: "< 5 minutes", business: "< 5 minutes" },
                      { name: "Alert Channels", free: "Email", pro: "Email + SMS", business: "All + Slack" },
                      { name: "Risk Scoring", free: "—", pro: "✓", business: "✓" },
                      { name: "Automated C&D", free: "Manual only", pro: "✓", business: "✓" },
                      { name: "Buy Box Timeline", free: "—", pro: "✓", business: "✓" },
                      { name: "Image Hashing", free: "—", pro: "—", business: "✓" },
                      { name: "API Access", free: "—", pro: "—", business: "✓" },
                      { name: "Support", free: "Community", pro: "Priority Email", business: "Dedicated Manager" },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
                      >
                        <td className="py-4 px-4 text-slate-700">{row.name}</td>
                        <td className="text-center py-4 px-4 text-slate-600">
                          {row.free === "✓" ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            row.free
                          )}
                        </td>
                        <td className="text-center py-4 px-4 text-slate-600">
                          {row.pro === "✓" ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            row.pro
                          )}
                        </td>
                        <td className="text-center py-4 px-4 text-slate-600">
                          {row.business === "✓" ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            row.business
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-sm border border-slate-200"
                >
                  <div className="flex gap-4">
                    <HelpCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-slate-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Still have questions?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Our team is here to help. Reach out and we'll get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/auth"
                className="btn-primary text-lg px-8 py-4"
              >
                Start Free Trial
              </Link>
              <Link
                href="mailto:support@hijacksentry.com"
                className="btn-secondary text-lg px-8 py-4"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
