import type { Service, ServiceStatus } from "../types/service";

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const statusLabels: Record<ServiceStatus, string> = {
  operational: "Operational",
  degraded: "Degraded",
  down: "Down",
  unknown: "Unknown",
};

function ServiceCard({ service, isSelected, onSelect }: ServiceCardProps) {
  return (
    <li
      onClick={() => onSelect(service.id)}
      className={`cursor-pointer rounded-lg p-4 text-black transition ${
        isSelected
          ? "bg-blue-200 ring-2 ring-blue-700"
          : "bg-blue-100 hover:bg-blue-200/70"
      }`}
    >
      <h3 className="font-bold">{service.name}</h3>

      <p>{service.description}</p>

      <p className="my-3">
        <strong>Status:</strong> {statusLabels[service.status]}
      </p>

      <p className="my-3">
        <strong>URL:</strong>{" "}
        <a
          href={service.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="underline"
        >
          {service.url}
        </a>
      </p>

      <p className="my-3">
        <strong>Response time:</strong>{" "}
        {service.responseTimeMs === null
          ? "Unavailable"
          : `${service.responseTimeMs} ms`}
      </p>

      <p className="my-3">
        <strong>Last checked:</strong>{" "}
        {service.lastCheckedAt === null
          ? "Never checked"
          : new Date(service.lastCheckedAt).toLocaleString()}
      </p>
    </li>
  );
}

export default ServiceCard;
