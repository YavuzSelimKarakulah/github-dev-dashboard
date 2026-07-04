import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import DeveloperDashboard from "./pages/DeveloperDashboard";
import RepoDetail from "./pages/RepoDetail";
import Compare from "./pages/Compare";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="developer/:username" element={<DeveloperDashboard />} />
        <Route path="developer/:username/repo/:repoName" element={<RepoDetail />} />
        <Route path="compare" element={<Compare />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;