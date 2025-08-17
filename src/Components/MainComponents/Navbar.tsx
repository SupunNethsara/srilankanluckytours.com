import { useState, useEffect } from "react";
import emailjs from '@emailjs/browser';
import { FiMenu, FiX, FiSearch, FiUser, FiHeart } from "react-icons/fi";
import {
  FiMap,
  FiImage,
  FiHome,
  FiBriefcase,
  FiInfo,
  FiMail,
  FiCalendar,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import BookingModal from "./BookingModal.tsx";
import ToastNotification from "./ToastNotification.tsx";

function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  const location = useLocation();
  const isGallery = location.pathname === "/gallery";
  const isAnuradhapura = location.pathname === "/tours/anuradaouratown";
  const isContact = location.pathname === "/contact";
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmitBooking = async (formData: any) => {
    try {
      // Validate environment variables
      const serviceId = 'service_07am048';
      const templateId = 'template_xddgudn';
      const publicKey = 'frZO0QV8Sk1jXhFDo';

      if (!serviceId || !templateId || !publicKey) {
        console.error('EmailJS configuration missing. Please check environment variables.');
        alert('Email service is not configured. Please contact the administrator.');
        return;
      }

      const templateParams = {
        to_name: 'Luckya Tours Team',
        from_name: formData.name,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.mobile,
        customer_country: formData.country,
        travel_date: formData.travelDate,
        departure_date: formData.departureDate,
        adults: formData.adults,
        children: formData.children,
        message: formData.message || 'No additional message provided',
        submitted_at: new Date().toLocaleString(),
        reply_to: formData.email,
        subject: `New Booking Request from ${formData.name}`
      };

      console.log('Sending booking request...', templateParams);

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      console.log('Email successfully sent!', response);
      setShowBookingModal(false);
      setShowToast(true);

      // Reset form by reloading - consider using state reset instead in production
      setTimeout(() => {
        window.location.reload();
      }, 2000);

    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to send booking request. Please try again or contact us directly.');
    }
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkStyle = (path: string) => {
    const isActive = location.pathname === path;
    return `transition-colors font-medium cursor-pointer ${
      isActive
        ? "text-[#e68217] font-semibold border-b-2 border-[#e68217] pb-1"
        : "text-white hover:text-[#e68217]"
    }`;
  };

  const getMobileLinkStyle = (path: string) => {
    const isActive = location.pathname === path;
    return `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
      isActive
        ? "bg-[#e68217]/20 text-[#e68217]"
        : "text-white hover:bg-white/10"
    }`;
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${scrolled || isGallery || isAnuradhapura || isContact ? "bg-black/30 backdrop-blur-sm" : "bg-transparent"}`}
      >
        <div className="container mx-auto px-4 py-3 mt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center md:ml-15">
              <a href="#" className="text-2xl font-bold text-white">
                <img
                  src="/Logo.png"
                  alt="Logo"
                  className="w-25 h-10 rounded-full"
                />
              </a>
            </div>

            <div
              className="hidden md:flex justify-center flex-grow space-x-8"
              style={{ fontFamily: "Lato, sans-serif" }}
            >
              <Link to="/" className={getLinkStyle("/")}>
                Home
              </Link>
              <a
                onClick={() => handleScroll("about")}
                className={getLinkStyle("")}
              >
                About Us
              </a>
              <a
                onClick={() => handleScroll("destinations")}
                className={getLinkStyle("")}
              >
                Destinations
              </a>
              <Link to="/pakages" className={getLinkStyle("/pakages")}>
                Packages
              </Link>
              <Link to="/gallery" className={getLinkStyle("/gallery")}>
                Gallery
              </Link>
              <Link to="/contact" className={getLinkStyle("/contact")}>
                Contact
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <button className="text-white hover:text-blue-300 transition-colors">
                <FiSearch className="w-5 h-5" />
              </button>
              <button className="text-white hover:text-blue-300 transition-colors">
                <FiHeart className="w-5 h-5" />
              </button>
              <button className="text-white hover:text-blue-300 transition-colors">
                <FiUser className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowBookingModal(true)}
                className="bg-[#e68217] hover:bg-orange-700 text-white px-4 py-2 rounded-full font-medium transition-colors"
              >
                Book Now
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none"
              >
                {isOpen ? (
                  <FiX className="w-6 h-6 " />
                ) : (
                  <FiMenu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          <div
            className={`md:hidden fixed inset-0 z-50 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"} transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]`}
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <div
              className={`z-50 absolute top-20 right-4 w-[calc(100%-2rem)] max-w-sm bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${isOpen ? "translate-y-0" : "-translate-y-4"}`}
            >
              <div className="p-4 space-y-1">
                <Link to="/" className={getMobileLinkStyle("/")}>
                  <FiHome className="w-5 h-5 opacity-70" />
                  <span>Home</span>
                </Link>
                <a
                  onClick={() => handleScroll("about")}
                  className={getMobileLinkStyle("")}
                >
                  <FiInfo className="w-5 h-5 opacity-70" />
                  <span>About Us</span>
                </a>
                <a
                  onClick={() => handleScroll("destinations")}
                  className={getMobileLinkStyle("")}
                >
                  <FiMap className="w-5 h-5 opacity-70" />
                  <span>Destinations</span>
                </a>
                <Link to="/pakages" className={getMobileLinkStyle("/pakages")}>
                  <FiBriefcase className="w-5 h-5 opacity-70" />
                  <span>Packages</span>
                </Link>
                <Link to="/gallery" className={getMobileLinkStyle("/gallery")}>
                  <FiImage className="w-5 h-5 opacity-70" />
                  <span>Gallery</span>
                </Link>
                <Link to="/contact" className={getMobileLinkStyle("/contact")}>
                  <FiMail className="w-5 h-5 opacity-70" />
                  <span>Contact</span>
                </Link>
              </div>

              <div className="border-t border-white/10 mx-4" />

              <div className="p-4">
                <div className="flex justify-center space-x-6 pb-4">
                  <button className="text-white hover:text-blue-300 transition-colors p-2">
                    <FiSearch className="w-5 h-5" />
                  </button>
                  <button className="text-white hover:text-blue-300 transition-colors p-2">
                    <FiHeart className="w-5 h-5" />
                  </button>
                  <button className="text-white hover:text-blue-300 transition-colors p-2">
                    <FiUser className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={() => setShowBookingModal(true)}
                  className="w-full bg-[#e68217] hover:bg-orange-700 text-white px-6 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-blue-500/20 flex items-center justify-center gap-2"
                >
                  <FiCalendar className="w-5 h-5" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        onSubmit={handleSubmitBooking}
      />

      <ToastNotification
        message="Booking request submitted successfully!"
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}

export default Navbar;
