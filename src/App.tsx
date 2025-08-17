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
// const projects = [
//     {
//         id: 1,
//         title: "SBMS",
//         industry: "Shipping & Logistics",
//         technologies: ["Laravel", "Bootstrap"],
//         description: "Web-based solution for managing bookings, HBLs, invoices, cheques, and employees with HRM and Finance modules. Integrates with multiple 3rd party APIs and features a customer portal with real-time notifications.",
//         features: [
//             "Booking Management",
//             "Customer Portal",
//             "HRM Module",
//             "Finance Module",
//             "API Integrations",
//             "Real-time Notifications"
//         ],
//         color: "from-blue-600 to-blue-400"
//     },
//     {
//         id: 2,
//         title: "Imagemo Studio",
//         industry: "Digital Assets",
//         technologies: ["Laravel", "Bootstrap"],
//         description: "Royalty-free stock files platform with backend for content creators to upload projects and admin to manage content approval.",
//         features: [
//             "Stock File Marketplace",
//             "Creator Dashboard",
//             "Content Moderation",
//             "Download System",
//             "User Management"
//         ],
//         color: "from-purple-600 to-purple-400"
//     },
//     {
//         id: 3,
//         title: "Sales POS",
//         industry: "Retail",
//         technologies: ["Laravel", "Bootstrap"],
//         description: "Web-based point of sale system with touch screen support, inventory management, and comprehensive reporting.",
//         features: [
//             "Touch Screen UI",
//             "Inventory Management",
//             "Order Processing",
//             "Accounting Module",
//             "Profit/Loss Reports"
//         ],
//         color: "from-green-600 to-green-400"
//     },
//     {
//         id: 4,
//         title: "CPM Awards",
//         industry: "Education",
//         technologies: ["Laravel", "Bootstrap"],
//         description: "Fully responsive website with backend for managing and shortlisting award candidates with scoring system.",
//         features: [
//             "Candidate Management",
//             "Scoring System",
//             "Responsive Design",
//             "Admin Dashboard",
//             "Results Calculation"
//         ],
//         color: "from-amber-600 to-amber-400"
//     },
//     {
//         id: 5,
//         title: "My CPM",
//         industry: "Education",
//         technologies: ["Laravel", "Bootstrap"],
//         description: "Student management system with portal for payments, exam registration, results viewing, and transcript requests.",
//         features: [
//             "Student Portal",
//             "Payment Processing",
//             "Exam Management",
//             "Result Tracking",
//             "Transcript System"
//         ],
//         color: "from-red-600 to-red-400"
//     },
//     {
//         id: 6,
//         title: "Timer",
//         industry: "IoT/Industrial",
//         technologies: ["Ionic", "ESP32", "Firebase"],
//         description: "IoT garden watering system with mobile app control via Bluetooth/WiFi and automated scheduling.",
//         features: [
//             "Mobile App (Android/iOS)",
//             "Bluetooth/WiFi Connectivity",
//             "Watering Scheduling",
//             "Remote Control",
//             "Automated Cycles"
//         ],
//         color: "from-emerald-600 to-emerald-400"
//     },
//     {
//         id: 7,
//         title: "MO",
//         industry: "IoT/Industrial",
//         technologies: ["Ionic", "ESP32", "Firebase"],
//         description: "Battery-powered wireless device connecting to centralized hub with mobile app control via Bluetooth/WiFi.",
//         features: [
//             "Wireless Hardware",
//             "Central Hub System",
//             "Mobile App Control",
//             "Bluetooth/WiFi Connectivity",
//             "Battery Powered"
//         ],
//         color: "from-indigo-600 to-indigo-400"
//     }
// ];


