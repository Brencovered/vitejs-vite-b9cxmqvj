import React from "react";

type Product = {
  name: string;
  recipes: number;
  saves: number;
};

type ProductListProps = {
  products: Product[];
};

const ProductList: React.FC<ProductListProps> = ({ products }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="mb-3 flex items-center justify-between">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">
          Top 10 products in your recipes
        </h2>
        <p className="text-xs text-slate-500">
          Ingredients that show up most across your recipes
        </p>
      </div>
    </div>
    <div className="max-h-64 space-y-2 overflow-y-auto pr-1 text-xs">
      {products.map((product) => (
        <div
          key={product.name}
          className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
        >
          <div>
            <p className="font-medium text-slate-800">{product.name}</p>
            <p className="text-[11px] text-slate-500">
              Used in {product.recipes} recipes
            </p>
          </div>
          <p className="text-[11px] text-slate-500">{product.saves} saves</p>
        </div>
      ))}
    </div>
  </div>
);

export default ProductList;

