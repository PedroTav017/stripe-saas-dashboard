"use client";

import { useState, Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Rocket, ShieldAlert } from "lucide-react";

function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push("/dashboard");
      }
    });
  }, [router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    if (plan && (plan === "analyst" || plan === "mission-control")) {
      try {
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ plan }),
        });

        const data = await response.json();

        if (response.ok && data.url) {
          window.location.href = data.url;
          return;
        } else {
          setError(data.error || "Failed to initiate Stripe Checkout.");
        }
      } catch (checkoutErr) {
        console.error("Checkout error:", checkoutErr);
        setError("Network error initiating Stripe Checkout.");
      }
    } else {
      router.push("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 bg-nasa-black bg-[url('/grid.svg')] bg-center relative">
      <Link href="/" className="absolute top-8 left-8 flex items-center space-x-2">
        <Rocket className="h-6 w-6 text-nasa-amber" />
        <span className="font-mono font-bold uppercase tracking-tighter text-nasa-offwhite hidden md:block">
          Return to Base
        </span>
      </Link>

      <div className="glass-panel w-full max-w-md p-8 tech-border">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-mono font-bold text-nasa-offwhite uppercase">
            Request Clearance
          </h1>
          <p className="text-nasa-gray text-sm mt-2 font-mono">
            Register for planetary data access.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-nasa-orange/20 border border-nasa-orange/50 flex items-start space-x-3 text-nasa-orange">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <p className="text-sm font-mono">{error}</p>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-6">
          <div>
            <label className="block text-xs font-mono text-nasa-gray uppercase mb-2">
              Operator ID (Email)
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-nasa-slate/50 border border-nasa-border px-4 py-3 text-nasa-offwhite focus:border-nasa-amber focus:outline-none transition-colors font-mono text-sm"
              placeholder="operator@mission.com"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-nasa-gray uppercase mb-2">
              Security Key (Password)
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-nasa-slate/50 border border-nasa-border px-4 py-3 text-nasa-offwhite focus:border-nasa-amber focus:outline-none transition-colors font-mono text-sm"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-nasa-amber text-nasa-black font-mono font-bold uppercase py-3 hover:bg-nasa-offwhite transition-colors disabled:opacity-50"
          >
            {loading ? "Processing..." : "Generate Clearance"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm font-mono text-nasa-gray">
          Already cleared?{" "}
          <Link href="/auth/login" className="text-nasa-offwhite hover:underline">
            Access Terminal
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Signup() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex justify-center items-center bg-nasa-black font-mono text-nasa-gray">
          LOADING SYSTEM CLEARANCE...
        </div>
      }
    >
      <SignupForm />
    </Suspense>
  );
}
