"use client";

import { motion } from "framer-motion";
import { Satellite, AlertTriangle } from "lucide-react";

export default function AsteroidsData() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end border-b border-nasa-border/50 pb-4">
        <div>
          <h1 className="text-2xl font-mono font-bold text-nasa-offwhite uppercase">
            NEO Tracking Feed
          </h1>
          <p className="text-nasa-gray text-sm font-mono mt-1">
            Monitoring Near-Earth Objects trajectories.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-5 tech-border group hover:border-nasa-amber/50 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <Satellite className="h-5 w-5 text-nasa-gray group-hover:text-nasa-amber transition-colors" />
              {i % 3 === 0 && <AlertTriangle className="h-4 w-4 text-nasa-orange animate-pulse" />}
            </div>
            <h3 className="font-mono text-lg font-bold text-nasa-offwhite mb-1">
              Asteroid 2024-X{i}
            </h3>
            <div className="space-y-2 mt-4 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-nasa-gray">Velocity:</span>
                <span className="text-nasa-offwhite">{((i * 3.14) % 20 + 10).toFixed(2)} km/s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-nasa-gray">Diameter:</span>
                <span className="text-nasa-offwhite">{((i * 87) % 500 + 50).toFixed(0)} m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-nasa-gray">Miss Dist:</span>
                <span className={i % 3 === 0 ? "text-nasa-orange" : "text-nasa-blue"}>
                  {((i * 0.013) % 0.05 + 0.001).toFixed(4)} AU
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
