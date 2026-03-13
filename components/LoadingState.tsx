"use client";

export default function LoadingState({ topic }: { topic: string }) {
  return (
    <div className="rounded-2xl overflow-hidden"
      style={{
        background: "rgba(20,18,14,0.95)",
        border: "1px solid rgba(232,160,32,0.15)",
      }}
    >
      {/* Shimmer header */}
      <div
        className="px-6 py-4 flex items-center gap-3"
        style={{ borderBottom: "1px solid rgba(250,248,243,0.07)" }}
      >
        <div
          className="w-8 h-8 rounded-lg flex-shrink-0"
          style={{ background: "rgba(232,160,32,0.08)", animation: "pulse 2s infinite" }}
        />
        <div className="flex-1">
          <div
            className="h-2.5 w-20 rounded mb-2"
            style={{ background: "rgba(250,248,243,0.06)" }}
          />
          <div
            className="h-4 w-40 rounded"
            style={{
              background: "linear-gradient(90deg, rgba(232,160,32,0.1) 0%, rgba(232,160,32,0.25) 50%, rgba(232,160,32,0.1) 100%)",
              backgroundSize: "200% auto",
              animation: "shimmer 1.8s linear infinite",
            }}
          />
        </div>
      </div>

      {/* Loading body */}
      <div className="px-6 py-6 space-y-4">
        {/* Animated loading message */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex gap-1.5">
            <span
              className="w-2 h-2 rounded-full dot-1"
              style={{ background: "#e8a020", display: "block" }}
            />
            <span
              className="w-2 h-2 rounded-full dot-2"
              style={{ background: "#e8a020", display: "block" }}
            />
            <span
              className="w-2 h-2 rounded-full dot-3"
              style={{ background: "#e8a020", display: "block" }}
            />
          </div>
          <p
            className="text-gray-500 text-sm shimmer-text"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Generating explanation for &quot;{topic}&quot;...
          </p>
        </div>

        {/* Skeleton lines */}
        {[100, 85, 95, 70, 90, 60].map((width, i) => (
          <div
            key={i}
            className="h-3 rounded-full"
            style={{
              width: `${width}%`,
              background: "linear-gradient(90deg, rgba(250,248,243,0.04) 0%, rgba(250,248,243,0.08) 50%, rgba(250,248,243,0.04) 100%)",
              backgroundSize: "200% auto",
              animation: `shimmer 1.8s linear infinite ${i * 0.1}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
