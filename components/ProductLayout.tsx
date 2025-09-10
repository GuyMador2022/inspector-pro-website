import React from "react";
import Breadcrumbs from "./Breadcrumbs";
import CTA from "./CTA";

interface ProductLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function ProductLayout({ title, subtitle, children }: ProductLayoutProps) {
  return (
    <div>
      <section className="px-6 py-12 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <Breadcrumbs />
          <h1 className="mt-4 text-4xl font-extrabold">{title}</h1>
          {subtitle && <p className="mt-3 text-slate-300 text-lg">{subtitle}</p>}
        </div>
      </section>
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto">{children}</div>
      </section>
      <CTA />
    </div>
  );
}
