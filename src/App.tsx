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

// import { useState } from "react";
// import { mockServices } from "./data/mockServices";
// import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
// import Footer from "./components/Footer";
// import SummaryCards from "./components/SummaryCards";
// import ServiceList from "./components/ServiceList";
// import ServiceDetails from "./components/ServiceDetails";
// import ServiceFilters, { type StatusFilter } from "./components/ServiceFilters";

// export type SortOption = "default" | "response-desc" | "response-asc";

// function App() {
//   const [search, setSearch] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("all");
//   const [sortBy, setSortBy] = useState<SortOption>("default");
//   const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
//     null,
//   );

//   const normalizedSearch = search.trim().toLowerCase();

//   const filteredServices = mockServices.filter((service) => {
//     const matchesStatus =
//       selectedStatus === "all" || service.status === selectedStatus;

//     const matchesSearch =
//       normalizedSearch === "" ||
//       service.name.toLowerCase().includes(normalizedSearch) ||
//       service.description.toLowerCase().includes(normalizedSearch);

//     return matchesStatus && matchesSearch;
//   });

//   const visibleServices = [...filteredServices].sort((a, b) => {
//     if (sortBy === "default") {
//       return 0;
//     }

//     if (a.responseTimeMs === null && b.responseTimeMs === null) {
//       return 0;
//     }
//     if (a.responseTimeMs === null) {
//       return 1;
//     }
//     if (b.responseTimeMs === null) {
//       return -1;
//     }

//     return sortBy === "response-desc"
//       ? b.responseTimeMs - a.responseTimeMs
//       : a.responseTimeMs - b.responseTimeMs;
//   });

//   const selectedService =
//     mockServices.find((service) => service.id === selectedServiceId) ?? null;

//   function handleResetFilters() {
//     setSearch("");
//     setSelectedStatus("all");
//     setSortBy("default");
//   }

//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />

//       <div className="flex flex-1 flex-col md:flex-row">
//         <Sidebar />
//         <main className="flex-1 min-w-0">
//           <ServiceFilters
//             search={search}
//             selectedStatus={selectedStatus}
//             sortBy={sortBy}
//             onSearchChange={setSearch}
//             onStatusChange={setSelectedStatus}
//             onSortChange={setSortBy}
//             onReset={handleResetFilters}
//           />

//           <SummaryCards services={filteredServices} />

//           <ServiceDetails
//             service={selectedService}
//             onClose={() => setSelectedServiceId(null)}
//           />

//           {visibleServices.length > 0 ? (
//             <ServiceList
//               services={visibleServices}
//               selectedServiceId={selectedServiceId}
//               onSelectService={setSelectedServiceId}
//             />
//           ) : (
//             <p className="p-6 text-red-500">Service not found</p>
//           )}
//         </main>
//       </div>

//       <Footer />
//     </div>
//   );
// }

// export default App;
