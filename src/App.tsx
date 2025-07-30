import { Routes, Route } from "react-router-dom";
import MainSection from "./Components/MainComponents/MainSection.tsx";
import Home from "./Components/Home/Home.tsx";
import Pakages from "./Components/Pakages/Pakages.tsx";
import GallerySection from "./Components/Gallery/GalleySection.tsx";
import ContactJourney from "./Components/Contact/ContactJourney.tsx";
import AnuradapuraDayTours from "./Components/Pakages/Components/AnuradapuraDayTours.tsx";
import TwelveDays from "./Components/Pakages/Components/TwelveDays.tsx";
import FiveDays from "./Components/Pakages/Components/FiveDays.tsx";
import TwentyDays from "./Components/Pakages/Components/TwentyDays.tsx";
import EightDayTour from "./Components/Pakages/Components/EightDayTour.tsx";
import Wilpattu from "./Components/Pakages/Components/Wilpattu.tsx";
import ArugamBayGallery from "./Components/Locations/ArugamBayGallery.tsx";
import Willpattu from "./Components/Locations/Willpattu.tsx";
import EllaLocation from "./Components/Locations/EllaLocation.tsx";
import GalleFort from "./Components/Locations/GalleFort.tsx";
import Ambuluwawa from "./Components/Locations/Ambuluwawa.tsx";
import Kandy from "./Components/Locations/Kandy.tsx";
import NuwaraEliya from "./Components/Locations/NuwaraEliya.tsx";
import ScrollToTop from "./Components/MainComponents/ScrollToTop.tsx";

function App() {
  return (
    <>
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<MainSection />}>
          <Route index element={<Home />} />
          <Route path="pakages" element={<Pakages />} />
          <Route path="gallery" element={<GallerySection />} />
          <Route path="contact" element={<ContactJourney />} />
          <Route
            path="/tours/anuradapuratown"
            element={<AnuradapuraDayTours />}
          />
          <Route path="/tours/12-days-classic" element={<TwelveDays />} />
          <Route path="/tours/five-days" element={<FiveDays />} />
          <Route path="/tours/twenty-days" element={<TwentyDays />} />
          <Route path="/tours/eight-days" element={<EightDayTour />} />
          <Route path="/tours/wilpattu" element={<Wilpattu />} />
          <Route path="arugambay" element={<ArugamBayGallery />} />
          <Route path="Willpattu" element={<Willpattu />} />
          <Route path="Ella" element={<EllaLocation />} />
          <Route path="GalleFort" element={<GalleFort />} />
          <Route path="Ambuluwawa" element={<Ambuluwawa />} />
          <Route path="Kandy" element={<Kandy />} />
          <Route path="NuwaraEliya" element={<NuwaraEliya />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
