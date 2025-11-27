import React from "react";

type MetricCardProps = {
  label: string;
  value: string;
  delta?: string;
};

const MetricCard: React.FC<MetricCardProps> = ({ label, value, delta }) => (
  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
      {label}
    </p>
    <div className="mt-3 flex items-baseline justify-between">
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
      {delta && (
        <p className="text-xs text-emerald-600 bg-emerald-50 rounded-full px-2 py-1">
          {delta}
        </p>
      )}
    </div>
  </div>
);

export default MetricCard;
