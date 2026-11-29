import { useState } from "react";
import { mockServices } from "./data/mockServices";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import SummaryCards from "./components/SummaryCards";
import ServiceList from "./components/ServiceList";
import ServiceFilters, { type StatusFilter } from "./components/ServiceFilters";

function App() {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("all");

  const normalizedSearch = search.trim().toLowerCase();

  const filteredServices = mockServices.filter((service) => {
    const matchesStatus =
      selectedStatus === "all" || service.status === selectedStatus;

    const matchesSearch =
      normalizedSearch === "" ||
      service.name.toLowerCase().includes(normalizedSearch) ||
      service.description.toLowerCase().includes(normalizedSearch);

    // if (matchesStatus && matchesSearch == true) {
    //   return matchesStatus && matchesSearch;
    // } else {
    //   return "Service not found";
    // }

    return matchesStatus && matchesSearch;
  });

  function handleResetFilters() {
    setSearch("");
    setSelectedStatus("all");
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
            onSearchChange={setSearch}
            onStatusChange={setSelectedStatus}
            onReset={handleResetFilters}
          />
          <SummaryCards services={filteredServices} />
          {filteredServices.length > 0 ? (
            <ServiceList services={filteredServices} />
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
