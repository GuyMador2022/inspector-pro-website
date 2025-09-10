import React from "react";

interface FeatureItem {
  title: string;
  desc: string;
}

interface FeatureListProps {
  items: FeatureItem[];
}

export default function FeatureList({ items }: FeatureListProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((it, i) => (
        <div key={i} className="p-6 rounded-xl border bg-white">
          <h3 className="text-xl font-semibold">{it.title}</h3>
          <p className="mt-2 text-slate-600">{it.desc}</p>
        </div>
      ))}
    </div>
  );
}
