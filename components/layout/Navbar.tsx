"use client";

import Link from "next/link";
import { Rocket, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  return (
    <header className="fixed top-0 w-full z-50 bg-nasa-black/80 backdrop-blur-md border-b border-nasa-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Rocket className="h-6 w-6 text-nasa-amber" />
            <Link href="/" className="text-xl font-mono font-bold tracking-tighter text-nasa-offwhite uppercase">
              Cosmic Data Terminal
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/#features" className="text-sm font-mono text-nasa-gray hover:text-nasa-offwhite transition-colors">
              Features
            </Link>
            <Link href="/#pricing" className="text-sm font-mono text-nasa-gray hover:text-nasa-offwhite transition-colors">
              Pricing
            </Link>
            <div className="h-4 w-px bg-nasa-border" />
            {isLoggedIn ? (
              <Link href="/dashboard" className="text-sm font-mono text-nasa-amber hover:text-nasa-offwhite border border-nasa-amber/50 px-4 py-2 hover:bg-nasa-amber/10 transition-all shadow-[0_0_10px_rgba(243,156,18,0.15)] uppercase">
                Enter Terminal
              </Link>
            ) : (
              <>
                <Link href="/auth/login" className="text-sm font-mono text-nasa-offwhite hover:text-nasa-amber transition-colors">
                  Sign In
                </Link>
                <Link href="/auth/signup" className="text-sm font-mono bg-nasa-slate border border-nasa-border px-4 py-2 hover:bg-nasa-border transition-colors">
                  Initialize Mission
                </Link>
              </>
            )}
          </nav>

          <div className="md:hidden flex items-center">
            <button className="text-nasa-gray hover:text-nasa-offwhite">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
