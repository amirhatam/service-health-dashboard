import ServiceCard from "./ServiceCard";
import type { Service } from "../types/service";

interface ServiceListProps {
  services: Service[];
  selectedServiceId: string | null;
  onSelectService: (id: string) => void;
}

function ServiceList({
  services,
  selectedServiceId,
  onSelectService,
}: ServiceListProps) {
  return (
    <section className="mx-auto mb-10 p-6">
      <h2 className="mb-5 text-2xl font-bold">Services Overview</h2>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSelected={service.id === selectedServiceId}
            onSelect={onSelectService}
          />
        ))}
      </ul>
    </section>
  );
}

export default ServiceList;
