"use client";

import { useState } from "react";

const agents = [
  {
    name: "Fetching Agent",
    task: "Searching web sources and collecting facts",
  },
  {
    name: "Summarizing Agent",
    task: "Extracting key points from research",
  },
  {
    name: "Report Agent",
    task: "Writing structured report",
  },
  {
    name: "Review Agent",
    task: "Checking clarity and polishing final answer",
  },
];

export default function Home() {
  const [topic, setTopic] = useState("");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");

  const API = process.env.NEXT_PUBLIC_API_URL;

  async function generateReport() {
    if (!topic.trim()) {
      setError("Enter a topic first.");
      return;
    }

    const interval = setInterval(() => {
  setActiveStep((prev) => {
    if (prev < 3) return prev + 1;
    return prev;
  });
}, 6000);

    setLoading(true);
    setError("");
    setReport("");
    setActiveStep(0);

  

    try {
      const res = await fetch(`${API}/research`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setReport(data.report);
        setActiveStep(3);
      }
    } catch {
      setError("Cannot connect to backend. Check Render URL or CORS.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#050816] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7c3aed55,transparent_35%),radial-gradient(circle_at_bottom_right,#06b6d455,transparent_35%)]" />

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        <nav className="flex justify-between items-center mb-14">
          <h1 className="text-2xl font-black tracking-tight">
            Research<span className="text-cyan-400">Crew</span>
          </h1>

          <span className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
            CrewAI + OpenRouter + Serper
          </span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/30">
              4-Agent Research Automation
            </div>

            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Turn any topic into a polished research report.
            </h2>

            <p className="mt-5 text-gray-300 text-lg">
              One agent fetches data, one summarizes, one writes the report,
              and one reviews it before final output.
            </p>

            <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-4">
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Example: Future of AI agents in education"
                className="w-full bg-transparent outline-none px-4 py-4 text-lg placeholder:text-gray-500"
              />

              <button
                onClick={generateReport}
                disabled={loading}
                className="w-full mt-3 py-4 rounded-2xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 hover:scale-[1.01] transition disabled:opacity-60"
              >
                {loading ? "Agents are working..." : "Generate Research Report"}
              </button>
            </div>

            {error && (
              <div className="mt-5 p-4 rounded-2xl bg-red-500/10 border border-red-400/40 text-red-200">
                {error}
              </div>
            )}
          </div>

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] p-6 shadow-2xl">
            <h3 className="text-xl font-bold mb-5">Agent Workflow</h3>

            <div className="space-y-4">
              {agents.map((agent, index) => (
                <div
                  key={agent.name}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition ${
                    loading && index === activeStep
                      ? "bg-cyan-400/10 border-cyan-400/60"
                      : "bg-black/30 border-white/10"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center font-black">
                    {index + 1}
                  </div>

                  <div>
                    <h4 className="font-bold">{agent.name}</h4>
                    <p className="text-sm text-gray-400">
                      {loading
                        ? index < activeStep
                          ? "Completed"
                          : index === activeStep
                          ? agent.task
                          : "Waiting"
                        : "Ready"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {loading && (
              <div className="mt-6 h-3 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-2/3 bg-gradient-to-r from-cyan-400 to-violet-500 animate-pulse" />
              </div>
            )}
          </div>
        </div>

        {report && (
          <section className="mt-12 bg-white text-gray-950 rounded-[2rem] p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-black">Final Reviewed Report</h3>

              <button
                onClick={() => navigator.clipboard.writeText(report)}
                className="px-4 py-2 rounded-xl bg-gray-900 text-white"
              >
                Copy
              </button>
            </div>

            <pre className="whitespace-pre-wrap font-sans leading-8 text-gray-800">
              {report}
            </pre>
          </section>
        )}
      </section>
    </main>
  );
}