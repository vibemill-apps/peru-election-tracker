"use client";

import { Candidate } from "@/lib/data";

type TableProps = {
  data: Candidate[];
  sortConfig: { key: keyof Candidate; direction: "asc" | "desc" } | null;
  onSort: (key: keyof Candidate) => void;
};

const columns: { key: keyof Candidate; label: string }[] = [
  { key: "name", label: "Candidate" },
  { key: "partyAbbr", label: "Party" },
  { key: "status", label: "Status" },
  { key: "polling", label: "Polling %" },
  { key: "projectedSeats", label: "Proj. Seats" },
  { key: "date", label: "Date" },
  { key: "source", label: "Source" },
];

export function Table({ data, sortConfig, onSort }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => onSort(col.key)}
                className="px-2 py-2 text-left font-semibold cursor-pointer select-none hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {sortConfig?.key === col.key && (
                    <span className="text-blue-500">
                      {sortConfig.direction === "asc" ? "▲" : "▼"}
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-2 py-8 text-center text-gray-400"
              >
                No candidates match your filters.
              </td>
            </tr>
          ) : (
            data.map((candidate, idx) => (
              <tr
                key={candidate.id}
                className={`border-b border-gray-200 dark:border-gray-800 ${
                  idx % 2 === 0
                    ? "bg-white dark:bg-gray-950"
                    : "bg-gray-50 dark:bg-gray-900"
                } hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors`}
              >
                <td className="px-2 py-1.5 font-medium">{candidate.name}</td>
                <td className="px-2 py-1.5">
                  <span className="inline-block bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                    {candidate.partyAbbr}
                  </span>
                </td>
                <td className="px-2 py-1.5">
                  <span
                    className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                      candidate.status === "Runoff"
                        ? "bg-yellow-200 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200"
                        : candidate.status === "In race"
                        ? "bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200"
                        : "bg-red-200 text-red-800 dark:bg-red-800 dark:text-red-200"
                    }`}
                  >
                    {candidate.status}
                  </span>
                </td>
                <td className="px-2 py-1.5 tabular-nums">
                  {candidate.polling.toFixed(1)}%
                </td>
                <td className="px-2 py-1.5 tabular-nums text-right">
                  {candidate.projectedSeats}
                </td>
                <td className="px-2 py-1.5">{candidate.date}</td>
                <td className="px-2 py-1.5 text-gray-500">{candidate.source}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
