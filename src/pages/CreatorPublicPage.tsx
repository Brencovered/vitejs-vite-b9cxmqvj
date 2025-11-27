import React, { useState } from "react";

// Demo data
const recipes = [
  { id: 1, name: "Spaghetti Bolognese", image: "🍝", cookTime: "30 min" },
  { id: 2, name: "Chicken Curry", image: "🍛", cookTime: "45 min" },
  { id: 3, name: "Caesar Salad", image: "🥗", cookTime: "15 min" },
  { id: 4, name: "Beef Tacos", image: "🌮", cookTime: "25 min" }
];

const cookbooks = [
  { id: 1, name: "Family Favourites", recipeCount: 24 },
  { id: 2, name: "30-min Meals", recipeCount: 18 },
  { id: 3, name: "Healthy Eating", recipeCount: 32 }
];

const demoComments = [
  { id: 1, user: "Alice", text: "Loved your last cooking class!", timestamp: "2 min ago" },
  { id: 2, user: "John", text: "Can you share the chicken curry recipe?", timestamp: "5 min ago" },
  { id: 3, user: "Sarah", text: "This is amazing! Following you now 🎉", timestamp: "8 min ago" }
];

const CreatorPublicPage: React.FC = () => {
  // YouTube video ID - can be dynamically loaded from creator's profile
  // For live streams when creator goes live, use: live_stream?channel=CHANNEL_ID
  // For specific videos, use the video ID
  const [videoId] = useState("M7lc1UVf-VE"); // Default demo video from YouTube docs
  
  const [comments, setComments] = useState(demoComments);
  const [newComment, setNewComment] = useState("");

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    setComments(prev => [
      { 
        id: prev.length + 1, 
        user: "You", 
        text: newComment.trim(),
        timestamp: "Just now"
      },
      ...prev
    ]);
    setNewComment("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Chef Rory</h1>
                <p className="text-sm text-slate-600">@chefrory · 12.5K followers</p>
              </div>
            </div>
            <button className="bg-emerald-500 text-white px-4 py-2 rounded-full font-medium hover:bg-emerald-600 transition">
              Follow
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Live Video Section */}
        <section className="mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Live Cooking Class</h2>
                  <p className="text-sm text-slate-600 mt-1">Join the session and learn new recipes!</p>
                </div>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  LIVE
                </span>
              </div>
            </div>
            
            {/* YouTube Player Embed - Using official docs format */}
            <div className="relative bg-black" style={{ paddingTop: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=0&mute=0&controls=1&rel=0&modestbranding=1`}
                title="Live Cooking Class"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>

            {/* Comments Section */}
            <div className="p-4">
              <h3 className="font-bold text-slate-900 mb-3">Live Chat</h3>
              <div className="bg-slate-50 rounded-lg p-3 mb-3 max-h-64 overflow-y-auto">
                {comments.map(comment => (
                  <div key={comment.id} className="mb-3 last:mb-0">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-semibold text-sm flex-shrink-0">
                        {comment.user.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-semibold text-slate-900 text-sm">{comment.user}</span>
                          <span className="text-xs text-slate-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm text-slate-700 mt-0.5">{comment.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <form onSubmit={handleCommentSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Join the conversation..."
                />
                <button 
                  type="submit"
                  className="bg-emerald-500 text-white rounded-lg px-4 py-2 font-medium hover:bg-emerald-600 transition"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Recipes Section */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Recipes</h2>
            <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700">
              View all →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recipes.map(recipe => (
              <div key={recipe.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-pointer">
                <div className="text-5xl mb-3">{recipe.image}</div>
                <h3 className="font-semibold text-slate-900 mb-1">{recipe.name}</h3>
                <p className="text-sm text-slate-600 mb-3">⏱️ {recipe.cookTime}</p>
                <button className="w-full bg-emerald-50 text-emerald-700 py-2 rounded-lg font-medium hover:bg-emerald-100 transition text-sm">
                  View Recipe
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Cookbooks Section */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Cookbooks</h2>
            <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700">
              View all →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cookbooks.map(cb => (
              <div key={cb.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-3xl">📖</div>
                  <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium">
                    {cb.recipeCount} recipes
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{cb.name}</h3>
                <button className="w-full bg-emerald-500 text-white py-2 rounded-lg font-medium hover:bg-emerald-600 transition text-sm">
                  Open Cookbook
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-slate-600">
          <p>Powered by Covered · Connect with your favourite food creators</p>
        </div>
      </footer>
    </div>
  );
};

export default CreatorPublicPage;
