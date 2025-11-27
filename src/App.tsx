import Nav from "./components/Nav";
import { Routes, Route } from "react-router-dom";
import CreatorAnalyticsDashboard from "./pages/CreatorAnalyticsDashboard";
import Recipes from "./pages/Recipes";
import Earnings from "./pages/Earnings";
import CreatorPage from "./pages/CreatorPage";
import CreatorPublicPage from "./pages/CreatorPublicPage";

// ...import more pages as you add them

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<CreatorAnalyticsDashboard />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/creator" element={<CreatorPage />} />
        <Route path="/creator-live" element={<CreatorPublicPage />} />
        {/* etc */}
      </Routes>
    </>
  )}