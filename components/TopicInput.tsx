"use client";

import { useState, KeyboardEvent } from "react";

interface TopicInputProps {
  onSubmit: (topic: string) => void;
  isLoading: boolean;
}

const EXAMPLE_TOPICS = [
  "Photosynthesis",
  "Newton's Laws",
  "Binary Search",
  "World War II",
  "DNA Replication",
  "Blockchain",
];

export default function TopicInput({ onSubmit, isLoading }: TopicInputProps) {
  const [topic, setTopic] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = () => {
    if (topic.trim() && !isLoading) {
      onSubmit(topic.trim());
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleExample = (example: string) => {
    setTopic(example);
    if (!isLoading) onSubmit(example);
  };

  return (
    <div className="w-full fade-up delay-3">
      {/* Input container */}
      <div
        className={`relative rounded-2xl transition-all duration-500 ${
          focused
            ? "shadow-[0_0_0_2px_rgba(232,160,32,0.6),0_0_40px_rgba(232,160,32,0.15)]"
            : "shadow-[0_0_0_1px_rgba(250,248,243,0.1)]"
        }`}
        style={{ background: "rgba(26,26,26,0.9)" }}
      >
        <div className="flex items-center px-5 py-4 gap-4">
          {/* Search icon */}
          <div
            className={`transition-colors duration-300 flex-shrink-0 ${
              focused ? "text-amber-400" : "text-gray-500"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>

          {/* Input */}
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKey}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Enter any study topic..."
            disabled={isLoading}
            className="flex-1 bg-transparent text-[#faf8f3] placeholder-gray-600 text-lg font-body disabled:opacity-50"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            maxLength={200}
          />

          {/* Character count */}
          {topic.length > 0 && (
            <span
              className={`text-xs flex-shrink-0 transition-colors ${
                topic.length > 180 ? "text-red-400" : "text-gray-600"
              }`}
            >
              {topic.length}/200
            </span>
          )}
        </div>

        {/* Bottom border accent */}
        <div
          className={`absolute bottom-0 left-6 right-6 h-px transition-all duration-500 ${
            focused
              ? "bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-100"
              : "opacity-0"
          }`}
        />
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        disabled={!topic.trim() || isLoading}
        className="mt-4 w-full relative overflow-hidden rounded-2xl py-4 px-6 font-body font-semibold text-base transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed group"
        style={{
          background:
            topic.trim() && !isLoading
              ? "linear-gradient(135deg, #e8a020 0%, #c98a12 50%, #c04a1a 100%)"
              : "rgba(40,40,40,0.8)",
          color: topic.trim() && !isLoading ? "#0d0d0d" : "#666",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Shimmer overlay on hover */}
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

        <span className="relative flex items-center justify-center gap-2">
          {isLoading ? (
            <>
              <span className="text-sm">Generating explanation</span>
              <span className="flex gap-1">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-current dot-1"
                  style={{ background: "#666" }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-current dot-2"
                  style={{ background: "#666" }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-current dot-3"
                  style={{ background: "#666" }}
                />
              </span>
            </>
          ) : (
            <>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Explain Topic
            </>
          )}
        </span>
      </button>

      {/* Example chips */}
      <div className="mt-6 fade-up delay-4">
        <p
          className="text-xs text-gray-600 mb-3 uppercase tracking-widest"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Try an example
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_TOPICS.map((ex) => (
            <button
              key={ex}
              onClick={() => handleExample(ex)}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-full text-sm text-gray-400 border border-gray-800 hover:border-amber-600 hover:text-amber-400 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
