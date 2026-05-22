"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const tiers = [
  {
    name: "Explorer",
    price: "Free",
    description: "Basic access to planetary telemetry.",
    features: [
      "Limited planetary data",
      "Public asteroid tracking feed",
      "Standard dashboard access",
    ],
    cta: "Start Exploring",
    href: "/auth/signup",
    popular: false,
  },
  {
    name: "Analyst",
    price: "$9",
    period: "/month",
    description: "Full data access and basic AI insights.",
    features: [
      "Unrestricted data access",
      "Real-time NEO monitoring",
      "Basic AI mission reports (10/mo)",
      "Priority dashboard views",
    ],
    cta: "Upgrade to Analyst",
    href: "/auth/signup?plan=analyst",
    popular: true,
  },
  {
    name: "Mission Control",
    price: "$19",
    period: "/month",
    description: "The ultimate command center experience.",
    features: [
      "Everything in Analyst",
      "Advanced Cosmic Analyst AI (Unlimited)",
      "Custom telemetry widgets",
      "API access (Coming soon)",
    ],
    cta: "Command Center",
    href: "/auth/signup?plan=mission-control",
    popular: false,
  },
];

export default function Pricing() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handlePlanClick = async (e: React.MouseEvent, tier: typeof tiers[0]) => {
    if (tier.name === "Explorer") {
      return; // Handled by simple link routing
    }

    if (isLoggedIn) {
      e.preventDefault();
      const planId = tier.name.toLowerCase().replace(" ", "-");
      setLoadingPlan(planId);
      setError(null);

      try {
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ plan: planId }),
        });

        const data = await response.json();

        if (response.ok && data.url) {
          window.location.href = data.url;
        } else {
          setError(data.error || "Failed to trigger Stripe checkout.");
          setLoadingPlan(null);
        }
      } catch (err) {
        console.error("Direct checkout error:", err);
        setError("Failed to establish secure billing connection.");
        setLoadingPlan(null);
      }
    }
  };

  return (
    <section id="pricing" className="py-24 bg-nasa-navy/30 relative border-t border-nasa-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-mono tracking-tighter text-nasa-offwhite uppercase">
            Access Clearance
          </h2>
          <p className="mt-4 text-nasa-gray font-sans max-w-2xl mx-auto">
            Select your clearance level to unlock advanced planetary intelligence and AI capabilities.
          </p>

          {error && (
            <div className="mt-6 max-w-md mx-auto p-3 bg-nasa-orange/20 border border-nasa-orange/50 flex items-start space-x-3 text-nasa-orange text-left">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <p className="text-sm font-mono">{error}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, idx) => {
            const planId = tier.name.toLowerCase().replace(" ", "-");
            const isLoading = loadingPlan === planId;
            let actualHref = tier.href;

            if (isLoggedIn) {
              actualHref = tier.name === "Explorer" ? "/dashboard" : "#";
            }

            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`glass-panel p-8 relative flex flex-col ${
                  tier.popular ? "border-nasa-amber shadow-[0_0_15px_rgba(243,156,18,0.2)]" : "border-nasa-border/50"
                }`}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-nasa-amber text-nasa-black px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider">
                    Recommended
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-xl font-mono font-bold text-nasa-offwhite uppercase mb-2">
                    {tier.name}
                  </h3>
                  <div className="flex items-baseline text-nasa-offwhite mb-4">
                    <span className="text-4xl font-bold font-mono tracking-tight">{tier.price}</span>
                    {tier.period && <span className="text-nasa-gray ml-1">{tier.period}</span>}
                  </div>
                  <p className="text-sm text-nasa-gray h-10">{tier.description}</p>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start">
                      <Check className="h-5 w-5 text-nasa-amber shrink-0 mr-3" />
                      <span className="text-sm text-nasa-offwhite">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={actualHref}
                  onClick={(e) => handlePlanClick(e, tier)}
                  className={`w-full py-3 px-4 font-mono uppercase text-sm font-bold text-center transition-all ${
                    tier.popular
                      ? "bg-nasa-amber text-nasa-black hover:bg-nasa-offwhite"
                      : "bg-transparent border border-nasa-border text-nasa-offwhite hover:bg-nasa-slate"
                  } ${isLoading ? "opacity-50 pointer-events-none flex items-center justify-center text-nasa-amber/80" : ""}`}
                >
                  {isLoading ? "INITIATING SECURE BILLING..." : tier.cta}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
