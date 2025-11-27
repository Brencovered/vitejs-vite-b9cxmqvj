import { Link } from "react-router-dom";
export default function Nav() {
  return (
    <nav className="flex gap-4 p-4 bg-white border-b border-slate-200">
      <Link to="/" className="text-slate-700 font-semibold">Dashboard</Link>
      <Link to="/recipes" className="text-slate-700">Recipes</Link>
      <Link to="/earnings" className="text-slate-700">Earnings</Link>
      <Link to="/creator">Creator Page</Link>
      <Link to="/creator-live">Join Live Cooking Class</Link>
      {/* Add more links as needed */}
    </nav>
  );
}
