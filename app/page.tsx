import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Pricing from "@/components/landing/Pricing";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      
      {/* Footer */}
      <footer className="py-8 border-t border-nasa-border/50 text-center">
        <p className="text-nasa-gray font-mono text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} Cosmic Data Terminal. All Systems Nominal.
        </p>
      </footer>
    </main>
  );
}
