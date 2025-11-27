import React from "react";

type Brand = {
  name: string;
  recipes: number;
  saves: number;
  trend: string;
};

type BrandGridProps = {
  brands: Brand[];
};

const BrandGrid: React.FC<BrandGridProps> = ({ brands }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="mb-3">
      <h2 className="text-sm font-semibold text-slate-900">
        Top 5 brands in your recipes
      </h2>
      <p className="text-xs text-slate-500">
        Brands that appear most often in your content
      </p>
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      {brands.map((brand) => (
        <div
          key={brand.name}
          className="flex flex-col rounded-lg border border-slate-100 bg-slate-50 px-3 py-3"
        >
          <p className="text-xs font-semibold text-slate-800">{brand.name}</p>
          <p className="text-[11px] text-slate-500">
            {brand.recipes} recipes · {brand.saves} saves
          </p>
          <span className="mt-2 inline-flex w-fit rounded-full bg-emerald-50 px-2 py-1 text-[11px] text-emerald-700">
            {brand.trend}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default BrandGrid;
