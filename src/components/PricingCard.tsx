"use client";

import { Check } from "lucide-react";
import Link from "next/link";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  disabled?: boolean;
}

interface PricingCardProps {
  tier: PricingTier;
}

export default function PricingCard({ tier }: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col p-8 rounded-2xl border ${
        tier.popular
          ? "border-slate-900 bg-slate-900 text-white scale-105 shadow-xl"
          : "border-slate-200 bg-white text-slate-900"
      } transition-all duration-200 hover:shadow-lg`}
    >
      {tier.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">{tier.name}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">{tier.price}</span>
          <span className={`text-sm ${tier.popular ? "text-slate-300" : "text-slate-500"}`}>
            {tier.period}
          </span>
        </div>
        <p className={`mt-3 text-sm ${tier.popular ? "text-slate-300" : "text-slate-600"}`}>
          {tier.description}
        </p>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {tier.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check
              className={`w-5 h-5 flex-shrink-0 ${
                tier.popular ? "text-blue-400" : "text-slate-900"
              }`}
            />
            <span className={`text-sm ${tier.popular ? "text-slate-200" : "text-slate-600"}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href="/auth"
        className={`w-full py-3 px-4 rounded-lg font-medium text-center transition-colors duration-200 ${
          tier.popular
            ? "bg-white text-slate-900 hover:bg-slate-100"
            : "bg-slate-900 text-white hover:bg-slate-800"
        }`}
      >
        {tier.cta}
      </Link>
    </div>
  );
}
