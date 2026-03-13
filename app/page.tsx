"use client";

import { useState } from "react";
import TopicInput from "@/components/TopicInput";
import ExplanationCard from "@/components/ExplanationCard";
import LoadingState from "@/components/LoadingState";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [submittedTopic, setSubmittedTopic] = useState("");

  const handleSubmit = async (inputTopic: string) => {
    setIsLoading(true);
    setError("");
    setExplanation("");
    setSubmittedTopic(inputTopic);
    setTopic(inputTopic);

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: inputTopic }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setExplanation(data.explanation);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start px-4 py-12 md:py-20">
      {/* Background radial glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(232,160,32,0.08) 0%, transparent 60%)",
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 80% 80%, rgba(192,74,26,0.05) 0%, transparent 50%)",
        }}
      />

      {/* Decorative grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(250,248,243,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(250,248,243,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <header className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 fade-up delay-1"
            style={{
              background: "rgba(232,160,32,0.08)",
              border: "1px solid rgba(232,160,32,0.2)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#e8a020" }}
            />
            <span
              className="text-xs text-amber-500 tracking-widest uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              KALNET · AI Study Assistant
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-5xl md:text-6xl leading-tight mb-4 fade-up delay-2"
            style={{ fontFamily: "'Playfair Display', serif", color: "#faf8f3" }}
          >
            Learn anything,{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #e8a020, #c98a12, #c04a1a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              instantly.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-gray-500 text-lg max-w-md mx-auto fade-up delay-2"
            style={{ fontFamily: "'DM Sans', sans-serif", lineHeight: "1.6" }}
          >
            Enter any study topic and our AI will generate a clear,
            student-friendly explanation in seconds.
          </p>
        </header>

        {/* Input section */}
        <TopicInput onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Results section */}
        {(isLoading || explanation || error) && (
          <div className="mt-10">
            {/* Divider */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(250,248,243,0.1))",
                }}
              />
              <span
                className="text-xs text-gray-700 uppercase tracking-widest"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Result
              </span>
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(250,248,243,0.1), transparent)",
                }}
              />
            </div>

            {isLoading ? (
              <LoadingState topic={submittedTopic} />
            ) : explanation ? (
              <ExplanationCard
                topic={submittedTopic}
                explanation={explanation}
              />
            ) : error ? (
              <ExplanationCard
                topic={submittedTopic}
                explanation=""
                error={error}
              />
            ) : null}
          </div>
        )}

        {/* Stats row */}
        {!isLoading && !explanation && !error && (
          <div className="mt-16 grid grid-cols-3 gap-4 fade-up delay-5">
            {[
              { value: "∞", label: "Topics" },
              { value: "< 3s", label: "Response time" },
              { value: "100%", label: "Student-friendly" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center py-5 rounded-2xl"
                style={{
                  background: "rgba(26,26,26,0.5)",
                  border: "1px solid rgba(250,248,243,0.06)",
                }}
              >
                <div
                  className="text-2xl font-semibold mb-1"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#e8a020",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs text-gray-600 uppercase tracking-wider"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 flex justify-center fade-up delay-5">
          <div
            className="relative px-6 py-4 rounded-2xl border border-[rgba(250,248,243,0.12)]/80 bg-[rgba(15,15,15,0.9)]/80 shadow-lg shadow-black/40 overflow-hidden group transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(232,160,32,0.35)]"
          >
            {/* subtle gradient glow */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(circle at top left, rgba(232,160,32,0.25), transparent 55%)",
              }}
            />
            {/* animated border shimmer */}
            <div className="pointer-events-none absolute -inset-px rounded-2xl border border-transparent group-hover:border-[rgba(232,160,32,0.45)] transition-colors duration-500" />

            <div className="relative text-center space-y-1 animate-[fadeInUp_0.6s_ease-out]">
              <p
                className="text-xs tracking-wide text-[rgba(250,248,243,0.8)]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Powered by{" "}
                <span className="font-medium text-amber-400">
                  Groq LLMs
                </span>
                {" · "}
                <span className="text-amber-300/90">KALNET AI Task</span>
              </p>
              <p
                className="text-[11px] text-[rgba(250,248,243,0.75)]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Developed by{" "}
                <span className="font-semibold text-amber-300">
                  Hemant Madhav Mankar
                </span>{" "}
                · MIT Academy of Engineering, Alandi
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
