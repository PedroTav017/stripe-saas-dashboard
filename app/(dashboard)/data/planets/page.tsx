"use client";

import { motion } from "framer-motion";
import { Filter } from "lucide-react";

const planets = [
  { name: "Earth", type: "Terrestrial", distance: "1 AU", status: "NOMINAL" },
  { name: "Mars", type: "Terrestrial", distance: "1.52 AU", status: "WARNING" },
  { name: "Jupiter", type: "Gas Giant", distance: "5.20 AU", status: "ACTIVE" },
  { name: "Saturn", type: "Gas Giant", distance: "9.58 AU", status: "NOMINAL" },
  { name: "Venus", type: "Terrestrial", distance: "0.72 AU", status: "CRITICAL" },
];

export default function PlanetsData() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end border-b border-nasa-border/50 pb-4">
        <div>
          <h1 className="text-2xl font-mono font-bold text-nasa-offwhite uppercase">
            Planetary Datasets
          </h1>
          <p className="text-nasa-gray text-sm font-mono mt-1">
            Accessing deep-space telemetry records.
          </p>
        </div>
        <button className="px-3 py-2 bg-nasa-slate border border-nasa-border font-mono text-xs text-nasa-offwhite flex items-center space-x-2 hover:bg-nasa-navy transition-colors">
          <Filter className="h-4 w-4" />
          <span>FILTER_RECORDS</span>
        </button>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel tech-border overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-nasa-border/50 bg-nasa-slate/30">
                <th className="p-4 font-mono text-xs text-nasa-gray uppercase tracking-wider">Designation</th>
                <th className="p-4 font-mono text-xs text-nasa-gray uppercase tracking-wider">Classification</th>
                <th className="p-4 font-mono text-xs text-nasa-gray uppercase tracking-wider">Solar Distance</th>
                <th className="p-4 font-mono text-xs text-nasa-gray uppercase tracking-wider">Telemetry Status</th>
              </tr>
            </thead>
            <tbody>
              {planets.map((planet, idx) => (
                <tr key={idx} className="border-b border-nasa-border/30 hover:bg-nasa-slate/20 transition-colors">
                  <td className="p-4 font-mono text-sm text-nasa-offwhite">{planet.name}</td>
                  <td className="p-4 font-sans text-sm text-nasa-gray">{planet.type}</td>
                  <td className="p-4 font-mono text-sm text-nasa-gray">{planet.distance}</td>
                  <td className="p-4 font-mono text-xs">
                    <span className={`px-2 py-1 border ${
                      planet.status === 'NOMINAL' ? 'text-nasa-blue border-nasa-blue/30 bg-nasa-blue/10' :
                      planet.status === 'WARNING' ? 'text-nasa-amber border-nasa-amber/30 bg-nasa-amber/10' :
                      planet.status === 'ACTIVE' ? 'text-nasa-offwhite border-nasa-border bg-nasa-slate' :
                      'text-nasa-orange border-nasa-orange/30 bg-nasa-orange/10'
                    }`}>
                      {planet.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
