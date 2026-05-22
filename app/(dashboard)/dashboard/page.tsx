"use client";

import { motion } from "framer-motion";
import { Activity, Globe2, AlertTriangle, ShieldCheck, Database, Zap, Loader2 } from "lucide-react";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const planDetails: Record<
  string,
  { name: string; description: string; badgeClass: string; borderClass: string }
> = {
  explorer: {
    name: "Explorer Tier",
    description: "Standard clearance. Limited telemetry and planetary tracking.",
    badgeClass: "bg-nasa-gray/20 border-nasa-gray text-nasa-gray",
    borderClass: "border-nasa-border/50",
  },
  analyst: {
    name: "Analyst Tier",
    description: "Full telemetry access and basic AI mission reports enabled.",
    badgeClass: "bg-nasa-amber/20 border-nasa-amber text-nasa-amber shadow-[0_0_10px_rgba(243,156,18,0.2)]",
    borderClass: "border-nasa-amber/80 shadow-[0_0_15px_rgba(243,156,18,0.15)]",
  },
  "mission-control": {
    name: "Mission Control",
    description: "Maximum command clearance. Cosmic Analyst AI features unlocked.",
    badgeClass: "bg-nasa-blue/20 border-nasa-blue text-nasa-blue shadow-[0_0_10px_rgba(74,144,226,0.2)]",
    borderClass: "border-nasa-blue shadow-[0_0_20px_rgba(74,144,226,0.25)]",
  },
};

function DashboardContent() {
  const searchParams = useSearchParams();
  const [currentPlan, setCurrentPlan] = useState<string>("explorer");
  const [userEmail, setUserEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [billingMessage, setBillingMessage] = useState<string>("");

  useEffect(() => {
    async function loadUserAndSync() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUserEmail(user.email || "");

          const sessionId = searchParams.get("session_id");
          const queryPlan = searchParams.get("plan");

          if (sessionId && queryPlan && (queryPlan === "analyst" || queryPlan === "mission-control")) {
            // 1. Sync subscription plan to both public.profiles table and user metadata
            const { error: dbError } = await supabase
              .from("profiles")
              .update({ plan_id: queryPlan })
              .eq("id", user.id);

            if (dbError) {
              console.warn("Profiles table update error (may not be created yet):", dbError.message);
            }

            const { data: updated, error: authError } = await supabase.auth.updateUser({
              data: { plan: queryPlan }
            });

            if (!authError && updated.user) {
              setCurrentPlan(queryPlan);
            } else {
              setCurrentPlan(user.user_metadata?.plan || "explorer");
            }

            // Remove session params from URL bar cleanly
            const newUrl = window.location.pathname;
            window.history.replaceState({}, "", newUrl);
          } else {
            // 2. Load plan from profiles table, fallback to auth metadata
            const { data: profile, error: profileError } = await supabase
              .from("profiles")
              .select("plan_id")
              .eq("id", user.id)
              .single();

            if (!profileError && profile?.plan_id) {
              setCurrentPlan(profile.plan_id);
            } else {
              setCurrentPlan(user.user_metadata?.plan || "explorer");
            }
          }
        }
      } catch (err) {
        console.error("Failed loading session:", err);
      } finally {
        setLoading(false);
      }
    }

    loadUserAndSync();
  }, [searchParams]);

  const handleBillingAction = async () => {
    if (currentPlan === "explorer") {
      window.location.href = "/#pricing";
      return;
    }

    setBillingMessage("");
    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setBillingMessage("Authentication session expired. Please re-authenticate.");
        setLoading(false);
        return;
      }

      const response = await fetch("/api/portal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session.access_token}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.url) {
        window.location.href = data.url;
      } else {
        setBillingMessage(data.error || "Failed to initialize portal connection.");
      }
    } catch (err) {
      console.error("Portal error:", err);
      setBillingMessage("Network error connecting to billing dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const activePlan = planDetails[currentPlan] || planDetails.explorer;

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center flex-col text-nasa-gray font-mono space-y-4">
        <Loader2 className="h-8 w-8 text-nasa-amber animate-spin" />
        <p className="uppercase tracking-widest text-xs">SYNCHRONIZING TERMINAL CLIENT...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end border-b border-nasa-border/50 pb-4">
        <div>
          <h1 className="text-2xl font-mono font-bold text-nasa-offwhite uppercase">
            Mission Control
          </h1>
          <p className="text-nasa-gray text-sm font-mono mt-1">
            System Status: <span className="text-nasa-amber">NOMINAL</span>
          </p>
        </div>
        <div className="hidden md:flex space-x-2">
          <div className="px-3 py-1 bg-nasa-slate border border-nasa-border font-mono text-xs text-nasa-gray flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-nasa-blue animate-pulse" />
            <span>OPERATOR: {userEmail || "OFFLINE"}</span>
          </div>
        </div>
      </header>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Satellites", value: "3,492", icon: Globe2, color: "text-nasa-blue" },
          { label: "NEO Anomalies", value: "14", icon: AlertTriangle, color: "text-nasa-orange" },
          { label: "Solar Flux Index", value: "128.4", icon: Zap, color: "text-nasa-amber" },
          { label: "System Health", value: "99.9%", icon: ShieldCheck, color: "text-nasa-offwhite" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-4 tech-border"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-mono text-nasa-gray uppercase">{stat.label}</span>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <span className="text-2xl font-mono font-bold text-nasa-offwhite">{stat.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-6 tech-border min-h-[300px]"
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-nasa-border/50">
              <h2 className="font-mono text-sm text-nasa-gray uppercase flex items-center">
                <Activity className="h-4 w-4 mr-2" />
                Live Telemetry Feed
              </h2>
            </div>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start space-x-4 p-3 bg-nasa-slate/30 border border-nasa-border/30">
                  <span className="font-mono text-xs text-nasa-gray pt-1">
                    {new Date(Date.now() - i * 150000).toISOString().split('T')[1].substring(0, 8)}
                  </span>
                  <div>
                    <p className="font-mono text-sm text-nasa-offwhite">
                      {i % 2 === 0 ? "Asteroid 2024-XB trajectory updated. Probability of impact: 0.0001%" : "Mars Reconnaissance Orbiter data sync completed successfully."}
                    </p>
                    <span className={`text-xs font-mono mt-1 block ${i % 2 === 0 ? 'text-nasa-orange' : 'text-nasa-blue'}`}>
                      {i % 2 === 0 ? "TRACKING_UPDATE" : "SYSTEM_LOG"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar panels */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className={`glass-panel p-6 tech-border transition-all duration-300 ${activePlan.borderClass}`}
          >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-nasa-border/50">
              <h2 className="font-mono text-sm text-nasa-gray uppercase flex items-center">
                <Database className="h-4 w-4 mr-2" />
                Subscription Status
              </h2>
            </div>
            <div className="text-center py-4">
              <div className={`inline-block px-3 py-1 border font-mono text-sm uppercase mb-4 tracking-wider transition-all duration-300 ${activePlan.badgeClass}`}>
                {activePlan.name}
              </div>
              <p className="text-xs text-nasa-gray font-sans mb-4 min-h-[40px]">
                {activePlan.description}
              </p>

              {billingMessage && (
                <div className="mb-4 p-2 bg-nasa-navy border border-nasa-border font-mono text-[10px] text-nasa-amber uppercase">
                  {billingMessage}
                </div>
              )}

              <button
                onClick={handleBillingAction}
                className="w-full py-2 bg-transparent border border-nasa-border hover:bg-nasa-slate text-nasa-offwhite font-mono text-xs uppercase transition-colors"
              >
                {currentPlan === "explorer" ? "Upgrade Clearance" : "Manage Billing"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[400px] flex items-center justify-center flex-col text-nasa-gray font-mono space-y-4">
          <Loader2 className="h-8 w-8 text-nasa-amber animate-spin" />
          <p className="uppercase tracking-widest text-xs">SYNCHRONIZING TERMINAL CLIENT...</p>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
