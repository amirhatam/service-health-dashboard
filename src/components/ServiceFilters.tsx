import { useState } from "react";
import type { ServiceStatus } from "../types/service";
import type { SortOption } from "../App";

export type StatusFilter = ServiceStatus | "all";

interface ServiceFiltersProps {
  search: string;
  selectedStatus: StatusFilter;
  sortBy: SortOption;
  onSearchChange: (value: string) => void;
  onStatusChange: (status: StatusFilter) => void;
  onSortChange: (sort: SortOption) => void;
  onReset: () => void;
}

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "operational", label: "Operational" },
  { value: "degraded", label: "Degraded" },
  { value: "down", label: "Down" },
  { value: "unknown", label: "Unknown" },
];

function ServiceFilters({
  search = "",
  selectedStatus = "all",
  sortBy = "default",
  onSearchChange,
  onStatusChange,
  onSortChange,
  onReset,
}: ServiceFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentOption =
    statusOptions.find((option) => option.value === selectedStatus) ??
    statusOptions[0];

  function handleStatusSelect(status: StatusFilter) {
    onStatusChange(status);
    setIsOpen(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  const hasActiveFilter =
    search.trim() !== "" || selectedStatus !== "all" || sortBy !== "default";

  return (
    <section className="my-10 w-full p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Find Services</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1">
            {/* Dropdown */}
            <div className="relative shrink-0">
              <button
                id="dropdown-button"
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                aria-controls="category-dropdown"
                onClick={() => setIsOpen((prev) => !prev)}
                className="inline-flex h-full items-center gap-2 rounded-s-lg border border-gray-300 bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {currentOption.label}

                <svg
                  className={`h-4 w-4 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Dropdown menu */}
              {isOpen && (
                <div
                  id="category-dropdown"
                  className="absolute left-0 top-full z-50 mt-1 w-44 rounded-lg border border-gray-200 bg-white shadow-lg"
                >
                  <ul className="py-2 text-sm text-gray-700">
                    {statusOptions.map((option) => (
                      <li key={option.value}>
                        <button
                          type="button"
                          onClick={() => handleStatusSelect(option.value)}
                          className={`block w-full px-4 py-2 text-left hover:bg-gray-100 ${
                            selectedStatus === option.value
                              ? "bg-gray-100 font-semibold"
                              : ""
                          }`}
                        >
                          {option.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Search input */}
            <input
              type="search"
              id="search-dropdown"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              className="min-w-0 flex-1 border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-500 focus:z-10 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search for services..."
            />

            {/* Search button */}
            <button
              type="submit"
              className="rounded-e-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Search
            </button>
          </div>

          {/* Sort select */}
          <select
            aria-label="Sort services by response time"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="default">Default order</option>
            <option value="response-desc">Slowest first (ms)</option>
            <option value="response-asc">Fastest first (ms)</option>
          </select>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-medium hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ServiceFilters;
