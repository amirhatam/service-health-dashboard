import type { Service, ServiceStatus } from "../types/service";
import ResponseTimeChart from "./ResponseTimeChart";

interface ServiceDetailsProps {
  service: Service | null;
  onClose: () => void;
}

const statusLabels: Record<ServiceStatus, string> = {
  operational: "Operational",
  degraded: "Degraded",
  down: "Down",
  unknown: "Unknown",
};

function ServiceDetails({ service, onClose }: ServiceDetailsProps) {
  if (!service) {
    return null;
  }

  return (
    <section className="mx-6 my-6 rounded-lg border border-gray-300 bg-white p-6 text-gray-900 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">{service.name}</h2>
          <p className="text-sm text-gray-600">{service.description}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium hover:bg-gray-100"
        >
          Close
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <p>
          <strong>Status:</strong> {statusLabels[service.status]}
        </p>
        <p>
          <strong>Service ID:</strong> {service.id}
        </p>
        <p className="sm:col-span-2">
          <strong>URL:</strong>{" "}
          <a
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline"
          >
            {service.url}
          </a>
        </p>
        <p>
          <strong>Response time:</strong>{" "}
          {service.responseTimeMs === null
            ? "Unavailable"
            : `${service.responseTimeMs} ms`}
        </p>
        <p>
          <strong>Last checked:</strong>{" "}
          {service.lastCheckedAt === null
            ? "Never checked"
            : new Date(service.lastCheckedAt).toLocaleString()}
        </p>
      </div>

      <ResponseTimeChart history={service.history} />
    </section>
  );
}

export default ServiceDetails;
