import React, { useState } from "react";

const recipes = [
  { id: 1, name: "Spaghetti Bolognese" },
  { id: 2, name: "Chicken Curry" }
];
const cookbooks = [
  { id: 1, name: "Family Favourites" },
  { id: 2, name: "30-min Meals" }
];

const CreatorPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"recipes" | "cookbooks" | "feed" | "profile">("recipes");

  return (
    <div className="max-w-3xl mx-auto w-full py-8 px-4">
      <h1 className="text-4xl font-bold mb-4 text-emerald-700">Creator Hub</h1>
      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-slate-200">
        <button onClick={() => setActiveTab("recipes")}
          className={`py-2 px-5 border-b-2 ${activeTab === "recipes" ? "border-emerald-600 text-emerald-700 font-bold" : "border-transparent text-slate-600"}`}>
          My Recipes
        </button>
        <button onClick={() => setActiveTab("cookbooks")}
          className={`py-2 px-5 border-b-2 ${activeTab === "cookbooks" ? "border-emerald-600 text-emerald-700 font-bold" : "border-transparent text-slate-600"}`}>
          My Cookbooks
        </button>
        <button onClick={() => setActiveTab("feed")}
          className={`py-2 px-5 border-b-2 ${activeTab === "feed" ? "border-emerald-600 text-emerald-700 font-bold" : "border-transparent text-slate-600"}`}>
          Synced Feed
        </button>
        <button onClick={() => setActiveTab("profile")}
          className={`py-2 px-5 border-b-2 ${activeTab === "profile" ? "border-emerald-600 text-emerald-700 font-bold" : "border-transparent text-slate-600"}`}>
          Profile
        </button>
      </div>
      {/* Tab content */}
      {activeTab === "recipes" && (
        <section>
          <h2 className="text-2xl font-bold mb-4">My Recipes</h2>
          <ul>
            {recipes.map((r) => (
              <li key={r.id} className="mb-2 p-2 rounded border bg-white shadow">{r.name}</li>
            ))}
          </ul>
        </section>
      )}
      {activeTab === "cookbooks" && (
        <section>
          <h2 className="text-2xl font-bold mb-4">My Cookbooks</h2>
          <ul>
            {cookbooks.map(cb => (
              <li key={cb.id} className="mb-2 p-2 rounded border bg-white shadow">{cb.name}</li>
            ))}
          </ul>
        </section>
      )}
      {activeTab === "feed" && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Synced Feed</h2>
          <p className="mb-2 text-slate-600">Your latest social and recipe posts will appear here.</p>
        </section>
      )}
      {activeTab === "profile" && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Profile & Settings</h2>
          <p className="mb-2 text-slate-600">Edit your public creator details.</p>
        </section>
      )}
    </div>
  );
};

export default CreatorPage;
