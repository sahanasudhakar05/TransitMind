import { useEffect, useState } from "react";
import { check } from "../services/api";

export default function SystemStatus() {
  const [apiStatus, setApi] = useState("Checking…");
  const [dbStatus, setDb] = useState("Checking…");

  useEffect(() => {
    check("/health").then(setApi);
    check("/health/db").then(setDb);
  }, []);

  return (
    <main className="mx-auto max-w-xl p-8 text-slate-900">
      <h1 className="text-2xl font-semibold">TransitMind</h1>
      <p className="mt-1 text-slate-600">System status</p>
      <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {[["Backend API", apiStatus], ["Database", dbStatus]].map(([name, status]) => (
          <div key={name} className="flex justify-between gap-4 py-3">
            <dt className="font-medium">{name}</dt>
            <dd className={status === "Connected" ? "text-emerald-700" : "text-amber-700"}>{status}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}