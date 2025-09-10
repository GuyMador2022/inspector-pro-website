import React from "react";

interface StatItem {
  value: string;
  label: string;
}

interface HighlightStatProps {
  items: StatItem[];
}

export default function HighlightStat({
  items,
}: HighlightStatProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((s, i) => (
        <div key={i} className="p-6 rounded-xl bg-slate-50 border text-center">
          <div className="text-4xl font-extrabold text-emerald-600">{s.value}</div>
          <div className="mt-2 text-slate-600">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
