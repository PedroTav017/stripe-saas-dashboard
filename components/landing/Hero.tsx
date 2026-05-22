"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Activity, Globe2, ShieldAlert } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 border border-nasa-border/50 bg-nasa-navy/50 px-3 py-1 text-sm font-mono text-nasa-amber mb-6">
              <span className="w-2 h-2 rounded-full bg-nasa-amber animate-pulse" />
              <span>SYSTEM ONLINE - PUBLIC ACCESS GRANTED</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-nasa-offwhite uppercase mb-6 leading-tight">
              A Subscription Gateway To <br className="hidden md:block" />
              <span className="text-nasa-gray">Planetary Intelligence.</span>
            </h1>
            
            <p className="text-lg text-nasa-gray mb-8 font-sans max-w-xl">
              Access curated space telemetry, real-time asteroid tracking, and AI-generated mission reports. Built for researchers, agencies, and aerospace enthusiasts.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                href="/auth/signup" 
                className="group relative inline-flex items-center justify-center px-8 py-3 bg-nasa-offwhite text-nasa-black font-mono font-bold uppercase transition-all hover:bg-nasa-amber"
              >
                Access Terminal
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-nasa-black" />
              </Link>
              <Link 
                href="/#features" 
                className="inline-flex items-center justify-center px-8 py-3 bg-transparent border border-nasa-border text-nasa-offwhite font-mono uppercase transition-colors hover:bg-nasa-slate"
              >
                View Specifications
              </Link>
            </div>
          </motion.div>

          {/* Abstract HUD Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:h-[500px] flex items-center justify-center"
          >
            <div className="glass-panel w-full max-w-md p-6 relative tech-border">
              <div className="flex items-center justify-between border-b border-nasa-border pb-4 mb-4">
                <div className="font-mono text-sm text-nasa-gray">TELEMETRY_FEED</div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-nasa-amber" />
                  <div className="w-2 h-2 bg-nasa-border" />
                  <div className="w-2 h-2 bg-nasa-border" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-nasa-slate/50 border border-nasa-border/30">
                  <div className="flex items-center space-x-3">
                    <Globe2 className="h-5 w-5 text-nasa-blue" />
                    <span className="font-mono text-sm text-nasa-offwhite">Earth-Mars Sync</span>
                  </div>
                  <span className="font-mono text-xs text-nasa-amber">NOMINAL</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-nasa-slate/50 border border-nasa-border/30">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-5 w-5 text-nasa-orange" />
                    <span className="font-mono text-sm text-nasa-offwhite">Solar Flare Activity</span>
                  </div>
                  <span className="font-mono text-xs text-nasa-orange animate-pulse">ELEVATED</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-nasa-slate/50 border border-nasa-border/30">
                  <div className="flex items-center space-x-3">
                    <ShieldAlert className="h-5 w-5 text-nasa-gray" />
                    <span className="font-mono text-sm text-nasa-offwhite">NEO Tracking</span>
                  </div>
                  <span className="font-mono text-xs text-nasa-gray">ACTIVE</span>
                </div>
              </div>

              {/* Decorative data lines */}
              <div className="mt-6 flex gap-1">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="h-8 flex-1 bg-nasa-border/40"
                    style={{ 
                      height: `${Math.max(10, (Math.sin(i * 0.5) * 20) + 20)}px`,
                      opacity: (i % 3 === 0) ? 0.3 : 1 
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
