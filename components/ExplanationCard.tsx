"use client";

import { useEffect, useState } from "react";

interface ExplanationCardProps {
  topic: string;
  explanation: string;
  error?: string;
}

export default function ExplanationCard({
  topic,
  explanation,
  error,
}: ExplanationCardProps) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, [explanation, error]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(
      `Topic: ${topic}\n\n${explanation}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Split explanation into paragraphs
  const paragraphs = explanation
    ? explanation
        .split(/\n+/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
    : [];

  if (error) {
    return (
      <div
        className={`transition-all duration-500 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "rgba(192,74,26,0.08)",
            borderColor: "rgba(192,74,26,0.3)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(192,74,26,0.2)" }}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c04a1a"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <p
              className="text-red-300 text-sm"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "rgba(20,18,14,0.95)",
          border: "1px solid rgba(232,160,32,0.2)",
          boxShadow:
            "0 0 0 1px rgba(250,248,243,0.05), 0 20px 60px rgba(0,0,0,0.4), 0 0 80px rgba(232,160,32,0.05)",
        }}
      >
        {/* Card header */}
        <div
          className="px-6 py-4 flex items-center justify-between"
          style={{
            borderBottom: "1px solid rgba(250,248,243,0.07)",
            background: "rgba(232,160,32,0.04)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(232,160,32,0.15)" }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#e8a020"
                strokeWidth="2"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-widest text-gray-600 mb-0.5"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Explanation
              </p>
              <h3
                className="text-amber-400 font-semibold text-base leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {topic}
              </h3>
            </div>
          </div>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-200"
            style={{
              background: copied
                ? "rgba(74,124,89,0.2)"
                : "rgba(250,248,243,0.05)",
              border: copied
                ? "1px solid rgba(74,124,89,0.4)"
                : "1px solid rgba(250,248,243,0.1)",
              color: copied ? "#4a7c59" : "#888",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {copied ? (
              <>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>

        {/* Card body */}
        <div className="px-6 py-6">
          <div className="reveal-text space-y-4">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className="leading-relaxed text-gray-300 text-[15px]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Card footer */}
        <div
          className="px-6 py-3 flex items-center gap-2"
          style={{ borderTop: "1px solid rgba(250,248,243,0.05)" }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#4a7c59" }}
          />
          <p
            className="text-xs text-gray-700"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Generated by Gemini AI · KALNET Study Assistant
          </p>
        </div>
      </div>
    </div>
  );
}
