import React from "react";
import { Archive, Search, X } from "lucide-react";

export type OpportunityStatusTab = "active" | "expired";

interface FilterChip {
  id: string;
  label: string;
}

interface OpportunityStatusBarProps {
  statusTab: OpportunityStatusTab;
  onStatusChange: (next: OpportunityStatusTab) => void;
  activeCount: number;
  expiredCount: number;
  activeLabel?: string;
  expiredLabel?: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filterLabel?: string;
  chips?: FilterChip[];
  selectedChip?: string;
  onChipSelect?: (id: string) => void;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
  containerClassName?: string;
}

export default function OpportunityStatusBar({
  statusTab,
  onStatusChange,
  activeCount,
  expiredCount,
  activeLabel = "Active",
  expiredLabel = "Past / Expired",
  searchQuery,
  onSearchChange,
  searchPlaceholder = "Search opportunities, deadlines, criteria...",
  filterLabel = "Category",
  chips = [],
  selectedChip = "All",
  onChipSelect,
  hasActiveFilters = false,
  onResetFilters,
  containerClassName = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
}: OpportunityStatusBarProps) {
  return (
    <section className="bg-zinc-50/80 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-800 transition-colors py-4 sm:py-5">
      <div className={`${containerClassName} space-y-3`}>
        {/* Top Row: Segmented Active / Past Toggle + Search Bar */}
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          {/* Active vs Past / Expired Segmented Toggle */}
          <div
            role="tablist"
            aria-label="Opportunity status filter"
            className="grid grid-cols-2 sm:inline-flex items-center p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700/80 w-full md:w-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={statusTab === "active"}
              onClick={() => onStatusChange("active")}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                statusTab === "active"
                  ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  statusTab === "active" ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600"
                }`}
              />
              <span>
                {activeLabel} ({activeCount})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={statusTab === "expired"}
              onClick={() => onStatusChange("expired")}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                statusTab === "expired"
                  ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              <Archive size={12} className="shrink-0 opacity-75" />
              <span>
                {expiredLabel} ({expiredCount})
              </span>
            </button>
          </div>

          {/* Search + Clear Row */}
          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <div className="relative flex-1 md:w-80 lg:w-96">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                <Search size={15} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="block w-full pl-9 pr-8 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#003087] dark:focus:ring-blue-500 font-medium transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {hasActiveFilters && onResetFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-semibold text-[#C41230] dark:text-red-400 hover:underline cursor-pointer inline-flex items-center gap-1 shrink-0"
              >
                <X size={12} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Category / Track Chips Row */}
        {chips.length > 0 && onChipSelect && (
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 -mx-4 px-4 sm:mx-0 sm:px-0 custom-scrollbar">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0 mr-1">
              {filterLabel}:
            </span>
            {chips.map((chip) => {
              const isActive = selectedChip === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => onChipSelect(chip.id)}
                  className={`whitespace-nowrap px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
                    isActive
                      ? "bg-[#003087] text-white shadow-xs"
                      : "bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
