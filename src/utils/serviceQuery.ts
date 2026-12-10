import type { Service } from "../types/service";
import type { StatusFilter } from "../components/ServiceFilters";

export type SortOption = "default" | "response-desc" | "response-asc";

export function getVisibleServices(
  services: Service[],
  search: string,
  selectedStatus: StatusFilter,
  sortBy: SortOption,
): Service[] {
  const normalizedSearch = search.trim().toLowerCase();

  const filtered = services.filter((service) => {
    const matchesStatus =
      selectedStatus === "all" || service.status === selectedStatus;

    const matchesSearch =
      normalizedSearch === "" ||
      service.name.toLowerCase().includes(normalizedSearch) ||
      service.description.toLowerCase().includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === "default") {
      return 0;
    }

    if (a.responseTimeMs === null && b.responseTimeMs === null) {
      return 0;
    }
    if (a.responseTimeMs === null) {
      return 1;
    }
    if (b.responseTimeMs === null) {
      return -1;
    }

    return sortBy === "response-desc"
      ? b.responseTimeMs - a.responseTimeMs
      : a.responseTimeMs - b.responseTimeMs;
  });
}
