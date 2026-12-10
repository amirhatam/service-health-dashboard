import { useState } from "react";
import { mockServices } from "./data/mockServices";
import { getVisibleServices, type SortOption } from "./utils/serviceQuery";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import SummaryCards from "./components/SummaryCards";
import ServiceList from "./components/ServiceList";
import ServiceDetails from "./components/ServiceDetails";
import ServiceFilters, { type StatusFilter } from "./components/ServiceFilters";

export type { SortOption };

function App() {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null,
  );

  const visibleServices = getVisibleServices(
    mockServices,
    search,
    selectedStatus,
    sortBy,
  );

  const selectedService =
    mockServices.find((service) => service.id === selectedServiceId) ?? null;

  function handleResetFilters() {
    setSearch("");
    setSelectedStatus("all");
    setSortBy("default");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 min-w-0">
          <ServiceFilters
            search={search}
            selectedStatus={selectedStatus}
            sortBy={sortBy}
            onSearchChange={setSearch}
            onStatusChange={setSelectedStatus}
            onSortChange={setSortBy}
            onReset={handleResetFilters}
          />

          <SummaryCards services={visibleServices} />

          <ServiceDetails
            service={selectedService}
            onClose={() => setSelectedServiceId(null)}
          />

          {visibleServices.length > 0 ? (
            <ServiceList
              services={visibleServices}
              selectedServiceId={selectedServiceId}
              onSelectService={setSelectedServiceId}
            />
          ) : (
            <p className="p-6 text-red-500">Service not found</p>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
