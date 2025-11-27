import React, { useState } from "react";
import MetricCard from "../components/MetricCard";

// Type declarations
type MetricCardType = {
  label: string;
  value: string;
  delta: string;
};
type Recipe = {
  name: string;
  views: string;
  saves: string;
  rate: string;
};
type Product = {
  name: string;
  recipes: number;
  saves: number;
};
type Brand = {
  name: string;
  recipes: number;
  saves: number;
  trend: string;
};
type Creator = {
  rank: number;
  name: string;
  handle: string;
  followers: string;
};
type SimpleCreator = {
  name: string;
  handle: string;
  growth: string;
};

// Data
const metricCards: MetricCardType[] = [
  { label: "Subscribers from creator code", value: "1,245", delta: "+82 vs last 30 days" },
  { label: "Unsubscribes from your referrals", value: "64", delta: "-5 vs last 30 days" },
  { label: "Total recipe views (this month)", value: "48.2K", delta: "Across 23 recipes" },
  { label: "Total saves (this month)", value: "3,214", delta: "Avg 140 saves per recipe" },
];
const topRecipes: Recipe[] = [
  { name: "Creamy one-pan chicken", views: "12,340", saves: "1,220", rate: "9.9%" },
  { name: "Slow cooker beef ragu", views: "9,860", saves: "980", rate: "9.9%" },
  { name: "Snack box lunches", views: "7,520", saves: "640", rate: "8.5%" },
  { name: "Tray bake lemon salmon", views: "6,130", saves: "580", rate: "9.4%" },
  { name: "Veg-loaded fried rice", views: "5,230", saves: "510", rate: "9.7%" },
];
const topProducts: Product[] = [
  { name: "San Remo penne", recipes: 7, saves: 980 },
  { name: "Kewpie mayo", recipes: 5, saves: 860 },
  { name: "Puff pastry sheets", recipes: 4, saves: 720 },
  { name: "Chicken thighs", recipes: 6, saves: 690 },
  { name: "Rump steak", recipes: 3, saves: 540 },
  { name: "Brown rice", recipes: 3, saves: 420 },
  { name: "Tinned tomatoes", recipes: 5, saves: 410 },
  { name: "Short cut bacon", recipes: 2, saves: 350 },
  { name: "Frozen peas", recipes: 4, saves: 330 },
  { name: "Greek yogurt tub", recipes: 3, saves: 295 },
];
const topBrands: Brand[] = [
  { name: "San Remo", recipes: 9, saves: 1420, trend: "Growing" },
  { name: "Kewpie", recipes: 5, saves: 860, trend: "Growing" },
  { name: "Coles homebrand", recipes: 7, saves: 780, trend: "Steady" },
  { name: "Woolworths essentials", recipes: 6, saves: 690, trend: "Steady" },
  { name: "Aldi staples", recipes: 4, saves: 510, trend: "Dropping" },
];
const topCreators: Creator[] = [
  { rank: 1, name: "Jess Cooks", handle: "@jesscooks", followers: "1,240" },
  { rank: 2, name: "Weeknight Plates", handle: "@weeknightplates", followers: "980" },
  { rank: 3, name: "Budget Bites", handle: "@budgetbites", followers: "760" },
  { rank: 4, name: "Lunchbox Lab", handle: "@lunchboxlab", followers: "610" },
  { rank: 5, name: "Slow Sundays", handle: "@slowsundays", followers: "540" },
];
const trendingCuisines: string[] = ["Thai", "Mexican", "Italian", "Vegetarian", "One pan"];
const topRecipeSearches: string[] = [
  "chicken tray bake",
  "slow cooker beef",
  "snack box ideas",
  "family pasta bake",
  "budget friendly dinners",
];
const topProductSearches: string[] = [
  "kewpie mayo",
  "puff pastry",
  "rump steak",
  "chicken thighs",
  "frozen peas",
];
const risingCreators: SimpleCreator[] = [
  { name: "Cook With Rach", handle: "@cookwithrach", growth: "+143%" },
  { name: "Tray Bake Club", handle: "@traybakeclub", growth: "+98%" },
  { name: "Plant Plate", handle: "@plantplate", growth: "+87%" },
];

const CreatorAnalyticsDashboard: React.FC = () => {
  // LIVE VIDEO STATE
  const [videoUrl, setVideoUrl] = useState("");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top nav */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-sm font-bold text-white">C</div>
            <span className="text-sm font-semibold text-slate-900">Covered Creator Hub</span>
          </div>
          <nav className="hidden items-center gap-4 text-sm text-slate-600 md:flex">
            <button className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">Dashboard</button>
            <button className="px-3 py-1 text-xs">Recipes</button>
            <button className="px-3 py-1 text-xs">Earnings</button>
            <button className="px-3 py-1 text-xs">Community</button>
            <button className="px-3 py-1 text-xs">Insights</button>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500 md:flex">
              <span className="mr-2 text-slate-400">🔍</span>
              <input
                placeholder="Search"
                className="w-32 bg-transparent text-xs outline-none placeholder:text-slate-400"
              />
            </div>
            <button className="rounded-full bg-slate-100 p-1 text-xs">🔔</button>
            <button className="rounded-full bg-slate-100 p-1 text-xs">?</button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-white">R</div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Welcome & Live Video section */}
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center bg-primary-light rounded-xl p-8">
          <div>
            <h1 className="text-2xl font-bold mb-4 text-primary-dark">Welcome back, Rory</h1>
            {/* Host a Live Cooking Class feature */}
            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-2">Host a Live Cooking Class</h2>
              <div className="mb-3 text-slate-600 text-sm">
                Paste your YouTube Live embed link below and your audience can watch and chat!
              </div>
              <input
                type="text"
                value={videoUrl}
                onChange={e => setVideoUrl(e.target.value)}
                className="w-full border px-2 py-1 rounded text-xs mb-4"
                placeholder="Paste YouTube embed link (e.g. https://www.youtube.com/embed/live_stream?channel=CHANNEL_ID)"
              />
              {videoUrl && (
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    src={videoUrl}
                    title="YouTube Live Cooking Class"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-xl"
                  ></iframe>
                </div>
              )}
            </section>
            <p className="mt-1 text-sm text-slate-600">
              Here is how your recipes and community are performing this week.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Last updated 3 minutes ago
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700">View all recipes</button>
            <button className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-emerald-600">+ Upload recipe</button>
          </div>
        </div>
        {/* Metrics row */}
        <section className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metricCards.map((card) => (
            <div key={card.label} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{card.label}</p>
              <div className="mt-3 flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-slate-900">{card.value}</p>
                {card.delta && (
                  <p className="text-xs text-emerald-600 bg-emerald-50 rounded-full px-2 py-1">{card.delta}</p>
                )}
              </div>
            </div>
          ))}
        </section>
        {/* Top recipes and products */}
        <section className="mb-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Your top 5 recipes</h2>
                <p className="text-xs text-slate-500">Sorted by saves for the last 30 days</p>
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
                  {topRecipes.map((recipe) => (
                    <tr key={recipe.name} className="border-b border-slate-50 last:border-none">
                      <td className="py-2 pr-3 text-xs font-medium text-slate-800">{recipe.name}</td>
                      <td className="py-2 pr-3 text-right text-xs text-slate-700">{recipe.views}</td>
                      <td className="py-2 pr-3 text-right text-xs text-slate-700">{recipe.saves}</td>
                      <td className="py-2 pr-3 text-right text-xs text-emerald-600">{recipe.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Top 10 products in your recipes</h2>
                <p className="text-xs text-slate-500">Ingredients that show up most across your recipes</p>
              </div>
            </div>
            <div className="max-h-64 space-y-2 overflow-y-auto pr-1 text-xs">
              {topProducts.map((product) => (
                <div key={product.name} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                  <div>
                    <p className="font-medium text-slate-800">{product.name}</p>
                    <p className="text-[11px] text-slate-500">Used in {product.recipes} recipes</p>
                  </div>
                  <p className="text-[11px] text-slate-500">{product.saves} saves</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Top brands and audience */}
        <section className="mb-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3">
              <h2 className="text-sm font-semibold text-slate-900">Top 5 brands in your recipes</h2>
              <p className="text-xs text-slate-500">Brands that appear most often in your content</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {topBrands.map((brand) => (
                <div key={brand.name} className="flex flex-col rounded-lg border border-slate-100 bg-slate-50 px-3 py-3">
                  <p className="text-xs font-semibold text-slate-800">{brand.name}</p>
                  <p className="text-[11px] text-slate-500">{brand.recipes} recipes · {brand.saves} saves</p>
                  <span className="mt-2 inline-flex w-fit rounded-full bg-emerald-50 px-2 py-1 text-[11px] text-emerald-700">{brand.trend}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3">
              <h2 className="text-sm font-semibold text-slate-900">Audience from your creator code</h2>
              <p className="text-xs text-slate-500">Who joined because of you and where they are now</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-lg bg-emerald-50 p-3">
                <p className="text-[11px] font-medium text-emerald-700">Subscribers from your code</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-900">1,245</p>
                <p className="mt-1 text-[11px] text-emerald-700">+82 this month</p>
              </div>
              <div className="flex flex-col justify-between rounded-lg bg-rose-50 p-3">
                <p className="text-[11px] font-medium text-rose-700">Unsubscribed from your referrals</p>
                <p className="mt-2 text-2xl font-semibold text-rose-900">64</p>
                <p className="mt-1 text-[11px] text-rose-700">12 this month</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">
              <p>Your creator code brings in <span className="font-semibold text-slate-900">32 percent</span> of your total audience. Keep sharing your link in recipes and socials to grow this.</p>
            </div>
          </div>
        </section>
        {/* Top creators and trending */}
        <section className="mb-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3">
              <h2 className="text-sm font-semibold text-slate-900">Top 5 Covered creators this week</h2>
              <p className="text-xs text-slate-500">See who is growing fast across the platform</p>
            </div>
            <div className="space-y-2 text-xs">
              {topCreators.map((creator) => (
                <div key={creator.rank} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-400">#{creator.rank}</span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-700">{creator.name.charAt(0)}</div>
                    <div>
                      <p className="font-semibold text-slate-800">{creator.name}</p>
                      <p className="text-[11px] text-slate-500">{creator.handle}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600">+{creator.followers} followers</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3">
              <h2 className="text-sm font-semibold text-slate-900">What is trending on Covered</h2>
              <p className="text-xs text-slate-500">See what people are searching, saving, and cooking</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Trending cuisines</p>
                <div className="flex flex-wrap gap-2">
                  {trendingCuisines.map((cuisine) => (
                    <span key={cuisine} className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">{cuisine}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Rising creators</p>
                <div className="space-y-2 text-xs">
                  {risingCreators.map((c) => (
                    <div key={c.handle} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                      <div>
                        <p className="font-semibold text-slate-800">{c.name}</p>
                        <p className="text-[11px] text-slate-500">{c.handle}</p>
                      </div>
                      <p className="text-[11px] font-medium text-emerald-600">{c.growth} growth</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Top recipe searches</p>
                <ol className="space-y-1 text-xs text-slate-700">
                  {topRecipeSearches.map((term, index) => (
                    <li key={term} className="flex items-center gap-2">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-100 text-[10px] text-slate-500">{index + 1}</span>
                      {term}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Top product searches</p>
                <ol className="space-y-1 text-xs text-slate-700">
                  {topProductSearches.map((term, index) => (
                    <li key={term} className="flex items-center gap-2">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-100 text-[10px] text-slate-500">{index + 1}</span>
                      {term}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="pb-6 pt-2 text-xs text-slate-400">
        Covered Creator Hub · Analytics dashboard mockup
      </footer>
    </div>
  );
};

export default CreatorAnalyticsDashboard;
