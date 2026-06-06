"use client";

import { useState, useMemo } from "react";
import { candidates, Candidate } from "@/lib/data";
import { FilterBar } from "@/lib/components/FilterBar";
import { Table } from "@/lib/components/Table";

export default function Home() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [partyFilter, setPartyFilter] = useState<string>("all");
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Candidate;
    direction: "asc" | "desc";
  } | null>({ key: "polling", direction: "desc" });

  const parties = useMemo(
    () => Array.from(new Set(candidates.map((c) => c.partyAbbr))),
    []
  );

  const filtered = useMemo(() => {
    let list = [...candidates];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.party.toLowerCase().includes(q) ||
          c.partyAbbr.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      list = list.filter((c) => c.status === statusFilter);
    }
    if (partyFilter !== "all") {
      list = list.filter((c) => c.partyAbbr === partyFilter);
    }
    if (sortConfig) {
      list.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return list;
  }, [search, statusFilter, partyFilter, sortConfig]);

  const handleSort = (key: keyof Candidate) => {
    setSortConfig((prev) => {
      if (prev && prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-4 border-b border-gray-300 dark:border-gray-700 pb-2">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Peru Presidential Tracker
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              {candidates.length} candidates · Last updated Apr 12, 2026 18:00 UTC
            </p>
          </div>
          <div className="text-right text-gray-400">
            <span className="text-lg font-semibold text-gray-600 dark:text-gray-300">
              {filtered.length}
            </span>
            <span className="ml-1">of {candidates.length} shown</span>
          </div>
        </div>

        {/* Filters */}
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          partyFilter={partyFilter}
          onPartyFilterChange={setPartyFilter}
          parties={parties}
        />

        {/* Table */}
        <Table
          data={filtered}
          sortConfig={sortConfig}
          onSort={handleSort}
        />
      </div>
    </main>
  );
}
// works
