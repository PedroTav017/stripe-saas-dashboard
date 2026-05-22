"use client";

import { motion } from "framer-motion";
import { Database, Satellite, BrainCircuit, Lock } from "lucide-react";

const features = [
  {
    title: "Planetary Datasets",
    description: "Access structured telemetry and atmospheric data for Earth, Mars, and Jovian moons.",
    icon: Database,
  },
  {
    title: "Real-time NEO Tracking",
    description: "Monitor Near-Earth Objects and asteroid trajectories with high-fidelity orbital feeds.",
    icon: Satellite,
  },
  {
    title: "Cosmic Analyst AI",
    description: "Generate natural language mission reports and anomaly detection via OpenRouter.",
    icon: BrainCircuit,
  },
  {
    title: "Encrypted Operations",
    description: "Enterprise-grade session persistence and data security for all mission operators.",
    icon: Lock,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-nasa-black border-t border-nasa-border/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-mono tracking-tighter text-nasa-offwhite uppercase">
            System Capabilities
          </h2>
          <div className="h-1 w-24 bg-nasa-amber mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-panel p-6 tech-border group hover:border-nasa-amber/50 transition-colors"
            >
              <div className="mb-4 text-nasa-gray group-hover:text-nasa-amber transition-colors">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-mono font-bold text-nasa-offwhite mb-2 uppercase">
                {feature.title}
              </h3>
              <p className="text-sm text-nasa-gray font-sans leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
