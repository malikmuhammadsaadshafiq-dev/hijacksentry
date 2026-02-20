import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  Shield,
  Clock,
  FileText,
  Activity,
  Search,
  Zap,
  ArrowRight,
  CheckCircle2,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Real-Time Monitoring",
    description:
      "Sub-5-minute detection intervals via Amazon SP-API. Catch hijackers before they steal your sales.",
  },
  {
    icon: Activity,
    title: "Risk Scoring Algorithm",
    description:
      "AI-powered risk analysis cross-referencing seller IDs against counterfeit databases and inventory patterns.",
  },
  {
    icon: FileText,
    title: "Automated Legal Response",
    description:
      "Generate state-specific cease-and-desist PDFs with tracked delivery via SendGrid. One-click protection.",
  },
  {
    icon: Shield,
    title: "Buy Box Timeline",
    description:
      "Visualize exact timestamps of ownership changes with projected revenue impact calculations.",
  },
  {
    icon: Search,
    title: "Counterfeit Detection",
    description:
      "Perceptual image hashing (pHash) technology compares product photos against your registered brand assets.",
  },
  {
    icon: Zap,
    title: "Brand Registry Integration",
    description:
      "One-click violation reporting and automated takedown request submission through Amazon's API.",
  },
];

const testimonials = [
  {
    quote:
      "HijackSentry caught a hijacker within 3 minutes of them hitting my listing. Saved me $2,400 in lost sales that day alone.",
    author: "Sarah Chen",
    role: "7-Figure FBA Seller",
    metric: "$2.4M",
    metricLabel: "Annual Revenue",
  },
  {
    quote:
      "The automated cease-and-desist feature is a game changer. What used to take my VA 2 hours now happens automatically.",
    author: "Marcus Rodriguez",
    role: "Brand Owner, Home & Kitchen",
    metric: "50+",
    metricLabel: "ASINs Protected",
  },
  {
    quote:
      "Finally, a tool that understands Brand Registry sellers. The risk scoring helps me prioritize which threats to handle first.",
    author: "Jennifer Park",
    role: "Private Label Seller",
    metric: "99.8%",
    metricLabel: "Buy Box Win Rate",
  },
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/50" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-40">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-8 border border-blue-100">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                Trusted by 2,000+ Brand Registry Sellers
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-8">
                Protect Your Amazon Listings{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-slate-900">
                  in Real-Time
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Detect hijackers within 5 minutes. Automated legal workflows. Buy box protection 
                trusted by 7-figure FBA sellers managing 20+ ASINs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/auth"
                  className="btn-primary text-lg px-8 py-4 flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/pricing"
                  className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto text-center"
                >
                  View Pricing
                </Link>
              </div>
              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>14-day free trial</span>
                </div>
              </div>
            </div>

            {/* Hero Image / Dashboard Preview */}
            <div className="mt-16 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-slate-100 rounded-3xl blur-2xl opacity-50" />
              <div className="relative bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 text-center text-xs text-slate-400 font-mono">
                    dashboard.hijacksentry.com
                  </div>
                </div>
                <div className="p-8 bg-slate-900">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <div className="text-slate-400 text-sm mb-1">Active ASINs</div>
                      <div className="text-2xl font-bold text-white">47</div>
                      <div className="text-green-400 text-xs mt-1">All protected</div>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <div className="text-slate-400 text-sm mb-1">Threats Blocked</div>
                      <div className="text-2xl font-bold text-white">12</div>
                      <div className="text-red-400 text-xs mt-1">3 active alerts</div>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <div className="text-slate-400 text-sm mb-1">Revenue Protected</div>
                      <div className="text-2xl font-bold text-white">$84.2K</div>
                      <div className="text-blue-400 text-xs mt-1">This month</div>
                    </div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg border border-slate-700 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-white font-medium">Recent Threats</div>
                      <div className="text-xs text-slate-400">Live updates</div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between py-2 border-b border-slate-700/50">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          <div>
                            <div className="text-white text-sm">B08N5WRWNW</div>
                            <div className="text-slate-400 text-xs">Unauthorized seller detected</div>
                          </div>
                        </div>
                        <div className="text-red-400 text-xs font-medium">2 min ago</div>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-slate-700/50">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-amber-500" />
                          <div>
                            <div className="text-white text-sm">B08N5M7S6K</div>
                            <div className="text-slate-400 text-xs">Buy box lost</div>
                          </div>
                        </div>
                        <div className="text-slate-400 text-xs">12 min ago</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Everything You Need to Protect Your Brand
              </h2>
              <p className="text-lg text-slate-600">
                Built specifically for Amazon Brand Registry sellers who can't afford to lose 
                the buy box to counterfeiters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="card p-8 hover:shadow-lg transition-shadow duration-200 group"
                >
                  <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof / Testimonials */}
        <section id="testimonials" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Trusted by 7-Figure Sellers
              </h2>
              <p className="text-lg text-slate-600">
                Join 2,000+ Brand Registry sellers protecting their listings
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="card p-8 relative">
                  <div className="text-4xl text-slate-200 font-serif absolute top-4 right-6">
                    "
                  </div>
                  <p className="text-slate-700 mb-6 relative z-10 leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-900">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-slate-500">
                        {testimonial.role}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-900">
                        {testimonial.metric}
                      </div>
                      <div className="text-xs text-slate-500">
                        {testimonial.metricLabel}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  Simple Pricing for Serious Sellers
                </h2>
                <p className="text-slate-300 text-lg mb-8">
                  Start free, upgrade when you're ready. No hidden fees, no percentage of sales. 
                  Just flat-rate protection for your brand.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Free tier: 5 ASINs, email alerts",
                    "Pro: 50 ASINs, real-time monitoring, legal templates",
                    "Business: Unlimited ASINs, API access, white-glove support",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-lg font-medium hover:bg-slate-100 transition-colors"
                >
                  View Full Pricing
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="text-sm text-slate-400 mb-2">Free</div>
                  <div className="text-3xl font-bold mb-4">$0</div>
                  <div className="text-sm text-slate-300">Perfect for getting started</div>
                </div>
                <div className="bg-blue-600 p-6 rounded-xl border border-blue-500 transform scale-105 shadow-xl">
                  <div className="text-sm text-blue-100 mb-2">Pro</div>
                  <div className="text-3xl font-bold mb-4">$12</div>
                  <div className="text-sm text-blue-100">Most popular choice</div>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="text-sm text-slate-400 mb-2">Business</div>
                  <div className="text-3xl font-bold mb-4">$49</div>
                  <div className="text-sm text-slate-300">For power sellers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Ready to Protect Your Listings?
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Join thousands of Amazon sellers who sleep better knowing HijackSentry is watching 
              their listings 24/7.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/auth"
                className="btn-primary text-lg px-8 py-4 w-full sm:w-auto"
              >
                Start Your Free Trial
              </Link>
              <p className="text-sm text-slate-500">
                14 days free • No credit card required
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="/pricing" className="hover:text-slate-900">Pricing</Link></li>
                <li><Link href="#features" className="hover:text-slate-900">Features</Link></li>
                <li><Link href="#" className="hover:text-slate-900">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-slate-900">About</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Blog</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-slate-900">Documentation</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Help Center</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Community</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-slate-900">Privacy</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Terms</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-slate-900" />
              <span className="font-bold text-slate-900">HijackSentry</span>
            </div>
            <p className="text-sm text-slate-500">
              © 2024 HijackSentry. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
