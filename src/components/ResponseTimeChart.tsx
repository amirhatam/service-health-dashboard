import { useState } from "react";
import type { ResponseTimePoint } from "../types/service";

interface ResponseTimeChartProps {
  history: ResponseTimePoint[];
}

function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ResponseTimeChart({ history }: ResponseTimeChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (history.length === 0) {
    return (
      <div className="mt-6 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-600">
        No response time history available for this service yet.
      </div>
    );
  }

  const validValues = history
    .map((point) => point.responseTimeMs)
    .filter((value): value is number => value !== null);

  const minMs = validValues.length > 0 ? Math.min(...validValues) : null;
  const maxMs = validValues.length > 0 ? Math.max(...validValues) : null;
  const avgMs =
    validValues.length > 0
      ? Math.round(
          validValues.reduce((sum, val) => sum + val, 0) / validValues.length,
        )
      : null;

  const chartMax = maxMs && maxMs > 0 ? maxMs : 100;
  const activePoint =
    hoveredIndex !== null ? history[hoveredIndex] : history[history.length - 1];

  return (
    <div className="mt-6 border-t border-gray-200 pt-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-gray-900">
          Response Time History
        </h3>

        {activePoint && (
          <span className="rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800">
            {formatTime(activePoint.timestamp)}:{" "}
            {activePoint.responseTimeMs === null
              ? "Unavailable"
              : `${activePoint.responseTimeMs} ms`}
          </span>
        )}
      </div>

      {/* Summary metrics */}
      <div className="mb-5 grid grid-cols-3 gap-3 text-center text-sm">
        <div className="rounded-md bg-gray-50 p-2.5 border border-gray-200">
          <p className="text-xs text-gray-500">Min</p>
          <p className="font-semibold text-gray-900">
            {minMs === null ? "—" : `${minMs} ms`}
          </p>
        </div>
        <div className="rounded-md bg-gray-50 p-2.5 border border-gray-200">
          <p className="text-xs text-gray-500">Average</p>
          <p className="font-semibold text-gray-900">
            {avgMs === null ? "—" : `${avgMs} ms`}
          </p>
        </div>
        <div className="rounded-md bg-gray-50 p-2.5 border border-gray-200">
          <p className="text-xs text-gray-500">Max</p>
          <p className="font-semibold text-gray-900">
            {maxMs === null ? "—" : `${maxMs} ms`}
          </p>
        </div>
      </div>

      {/* Interactive Bar Chart */}
      <div
        className="flex h-36 items-end gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 pb-3 pt-6"
        role="img"
        aria-label="Response time history bar chart"
      >
        {history.map((point, index) => {
          const isUnavailable = point.responseTimeMs === null;
          const heightPercent = isUnavailable
            ? 15
            : Math.max(
                12,
                Math.round((point.responseTimeMs! / chartMax) * 100),
              );

          const barColor = isUnavailable
            ? "bg-red-400 hover:bg-red-500"
            : point.responseTimeMs! > 1000
              ? "bg-amber-500 hover:bg-amber-600"
              : "bg-blue-600 hover:bg-blue-700";

          return (
            <div
              key={point.timestamp}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              <div
                style={{ height: `${heightPercent}%` }}
                className={`w-full max-w-[36px] cursor-pointer rounded-t transition-all ${barColor}`}
                title={`${formatTime(point.timestamp)} - ${
                  isUnavailable ? "Unavailable" : `${point.responseTimeMs} ms`
                }`}
              />
              <span className="text-[11px] text-gray-600">
                {formatTime(point.timestamp)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ResponseTimeChart;
