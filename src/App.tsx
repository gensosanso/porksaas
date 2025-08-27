import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import AnimalsPage from "./components/animals/AnimalsPage";
import BreedingPage from "./components/breeding/BreedingPage";
import EnclosuresPage from "./components/enclosures/EnclosuresPage";
import FinancePage from "./components/financial/FinancePage";
import SettingsPage from "./components/settings/SettingsPage";
// import routes from "tempo-routes";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animals" element={<AnimalsPage />} />
          <Route path="/breeding" element={<BreedingPage />} />
          <Route path="/enclosures" element={<EnclosuresPage />} />
          <Route path="/financial" element={<FinancePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
        {/* {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)} */}
      </>
    </Suspense>
  );
}

export default App;
