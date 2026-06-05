"use client";

type FilterBarProps = {
  search: string;
  onSearchChange: (v: string) => void;
  statusFilter: string;
  onStatusFilterChange: (v: string) => void;
  partyFilter: string;
  onPartyFilterChange: (v: string) => void;
  parties: string[];
};

export function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  partyFilter,
  onPartyFilterChange,
  parties,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-4 items-center">
      <input
        type="text"
        placeholder="Search candidate or party..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1 min-w-[200px] px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono text-xs"
      />
      <select
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value)}
        className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono text-xs"
      >
        <option value="all">All Status</option>
        <option value="In race">In race</option>
        <option value="Runoff">Runoff</option>
        <option value="Eliminated">Eliminated</option>
      </select>
      <select
        value={partyFilter}
        onChange={(e) => onPartyFilterChange(e.target.value)}
        className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono text-xs"
      >
        <option value="all">All Parties</option>
        {parties.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </div>
  );
}
