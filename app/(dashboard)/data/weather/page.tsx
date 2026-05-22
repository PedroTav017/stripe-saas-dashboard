"use client";

import { motion } from "framer-motion";
import { Sun, Zap } from "lucide-react";

export default function WeatherData() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end border-b border-nasa-border/50 pb-4">
        <div>
          <h1 className="text-2xl font-mono font-bold text-nasa-offwhite uppercase">
            Space Weather
          </h1>
          <p className="text-nasa-gray text-sm font-mono mt-1">
            Real-time solar activity and geomagnetic conditions.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 tech-border"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Sun className="h-6 w-6 text-nasa-amber" />
            <h2 className="text-lg font-mono font-bold text-nasa-offwhite uppercase">Solar Flares</h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-nasa-slate/50 border border-nasa-amber/30">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-sm text-nasa-gray">Class M2.4</span>
                <span className="text-xs font-mono px-2 py-1 bg-nasa-amber/20 text-nasa-amber border border-nasa-amber">ACTIVE</span>
              </div>
              <p className="text-sm font-sans text-nasa-offwhite">Moderate solar flare detected from AR3284. Minor radio blackouts possible on sunlit side.</p>
            </div>
            
            <div className="p-4 bg-nasa-slate/30 border border-nasa-border/30 opacity-70">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-sm text-nasa-gray">Class C8.1</span>
                <span className="text-xs font-mono px-2 py-1 bg-nasa-slate text-nasa-gray border border-nasa-border">RESOLVED</span>
              </div>
              <p className="text-sm font-sans text-nasa-offwhite">Minor flare event. No significant Earth-directed CME observed.</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-6 tech-border"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Zap className="h-6 w-6 text-nasa-blue" />
            <h2 className="text-lg font-mono font-bold text-nasa-offwhite uppercase">Geomagnetic Field</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between font-mono text-sm mb-2">
                <span className="text-nasa-gray">Kp Index</span>
                <span className="text-nasa-offwhite">3.00 (Quiet)</span>
              </div>
              <div className="h-2 w-full bg-nasa-slate">
                <div className="h-full bg-nasa-blue w-[30%]" />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between font-mono text-sm mb-2">
                <span className="text-nasa-gray">Solar Wind Speed</span>
                <span className="text-nasa-amber">412.5 km/s</span>
              </div>
              <div className="h-2 w-full bg-nasa-slate">
                <div className="h-full bg-nasa-amber w-[65%]" />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between font-mono text-sm mb-2">
                <span className="text-nasa-gray">Proton Density</span>
                <span className="text-nasa-orange">12.4 p/cm³</span>
              </div>
              <div className="h-2 w-full bg-nasa-slate">
                <div className="h-full bg-nasa-orange w-[85%] animate-pulse" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
