"use client";

import { useState } from "react";
import { BrainCircuit, Send, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function CosmicAnalyst() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      
      if (data.report) {
        setResponse(data.report);
      } else {
        setResponse("ERROR: " + (data.error || "Unknown error occurred."));
      }
    } catch {
      setResponse("ERROR: Failed to establish connection with AI core.");
    }

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end border-b border-nasa-border/50 pb-4">
        <div>
          <h1 className="text-2xl font-mono font-bold text-nasa-offwhite uppercase flex items-center">
            <BrainCircuit className="mr-3 text-nasa-amber" />
            Cosmic Analyst
          </h1>
          <p className="text-nasa-gray text-sm font-mono mt-1">
            Query the planetary intelligence core.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-panel p-6 tech-border">
            <h3 className="font-mono text-sm text-nasa-offwhite uppercase mb-4 border-b border-nasa-border/50 pb-2">
              System Parameters
            </h3>
            <p className="text-sm font-sans text-nasa-gray mb-4">
              The Cosmic Analyst is equipped to process natural language queries regarding orbital mechanics, asteroid trajectories, and space weather events.
            </p>
            <div className="space-y-2">
              <div className="text-xs font-mono p-2 bg-nasa-slate/50 border border-nasa-border/50 text-nasa-gray">
                &quot;Summarize today&apos;s space activity&quot;
              </div>
              <div className="text-xs font-mono p-2 bg-nasa-slate/50 border border-nasa-border/50 text-nasa-gray">
                &quot;Are there any asteroid risks this week?&quot;
              </div>
              <div className="text-xs font-mono p-2 bg-nasa-slate/50 border border-nasa-border/50 text-nasa-gray">
                &quot;Compare Mars and Earth atmospheric conditions&quot;
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel tech-border flex flex-col h-[500px]">
            <div className="flex-1 overflow-y-auto p-6 font-mono text-sm text-nasa-offwhite">
              {response ? (
                <div className="prose prose-invert prose-p:text-nasa-offwhite prose-headings:text-nasa-amber max-w-none">
                  <ReactMarkdown>{response}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-nasa-gray flex-col space-y-4 opacity-50">
                  <BrainCircuit className="h-12 w-12" />
                  <p>AWAITING INPUT QUERY</p>
                </div>
              )}
              {loading && (
                <div className="flex items-center text-nasa-amber mt-4">
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  PROCESSING...
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-nasa-border/50 bg-nasa-navy/50">
              <form onSubmit={handleSubmit} className="flex space-x-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter query parameters..."
                  className="flex-1 bg-nasa-slate border border-nasa-border px-4 py-2 text-nasa-offwhite focus:border-nasa-amber focus:outline-none transition-colors font-mono text-sm"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className="bg-nasa-amber text-nasa-black px-4 py-2 hover:bg-nasa-offwhite transition-colors disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
