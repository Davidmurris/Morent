import Navbar from "./components/Navbar";
import FeaturedCars from "./components/FeaturedCars";
import RentalOptions from "./components/RentalOptions";
import PopularCars from "./components/PopularCars";
import Recommended from "./components/Recommended";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import RentalSummary from "./pages/RentalSummary";
import AllPopularCars from "./pages/AllPopularCars";
import { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="w-full min-w-0 overflow-x-hidden">
            <Navbar
            searchTerm= {searchTerm}
            setSearchTerm= {setSearchTerm}
             />
            <FeaturedCars />
            <RentalOptions />
            <PopularCars searchTerm={searchTerm} />
            <Recommended searchTerm={searchTerm} />
            <Footer />
          </div>
        }
      />

      <Route
        path="/rental-summary"
        element={<RentalSummary />}
      />
      <Route
        path="/all-popular-cars"
        element={<AllPopularCars />}
      />
    </Routes>
  );
}

export default App;