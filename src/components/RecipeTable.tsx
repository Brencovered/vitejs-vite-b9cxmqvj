import React from "react";

type Recipe = {
  name: string;
  views: string;
  saves: string;
  rate: string;
};

type RecipeTableProps = {
  recipes: Recipe[];
};

const RecipeTable: React.FC<RecipeTableProps> = ({ recipes }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="mb-3 flex items-center justify-between">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">
          Your top 5 recipes
        </h2>
        <p className="text-xs text-slate-500">
          Sorted by saves for the last 30 days
        </p>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-xs">
        <thead className="border-b border-slate-100 text-slate-500">
          <tr>
            <th className="py-2 pr-3">Recipe</th>
            <th className="py-2 pr-3 text-right">Views</th>
            <th className="py-2 pr-3 text-right">Saves</th>
            <th className="py-2 pr-3 text-right">Save rate</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((recipe) => (
            <tr
              key={recipe.name}
              className="border-b border-slate-50 last:border-none"
            >
              <td className="py-2 pr-3 text-xs font-medium text-slate-800">
                {recipe.name}
              </td>
              <td className="py-2 pr-3 text-right text-xs text-slate-700">
                {recipe.views}
              </td>
              <td className="py-2 pr-3 text-right text-xs text-slate-700">
                {recipe.saves}
              </td>
              <td className="py-2 pr-3 text-right text-xs text-emerald-600">
                {recipe.rate}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default RecipeTable;
