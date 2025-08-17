import { FiX, FiCalendar } from 'react-icons/fi';
import { useState } from 'react';

type BookingForm = {
    name: string;
    mobile: string;
    country: string;
    email: string;
    travelDate: string;
    departureDate: string;
    adults: number;
    children: number;
    message: string;
};

type BookingModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (formData: BookingForm) => void;
};

const BookingModal = ({ isOpen, onClose, onSubmit }: BookingModalProps) => {
    const [bookingForm, setBookingForm] = useState<BookingForm>({
        name: '',
        mobile: '',
        country: '',
        email: '',
        travelDate: '',
        departureDate: '',
        adults: 1,
        children: 0,
        message: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setBookingForm(prev => ({
            ...prev,
            [name]: name === 'adults' || name === 'children' ? parseInt(value) : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic form validation
        if (!bookingForm.name.trim() || !bookingForm.email.trim() || !bookingForm.mobile.trim() || 
            !bookingForm.country.trim() || !bookingForm.travelDate || !bookingForm.departureDate) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Validate dates
        const travelDate = new Date(bookingForm.travelDate);
        const departureDate = new Date(bookingForm.departureDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (travelDate < today) {
            alert('Travel date cannot be in the past.');
            return;
        }
        
        if (departureDate <= travelDate) {
            alert('Departure date must be after travel date.');
            return;
        }
        
        onSubmit(bookingForm);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <FiCalendar className="text-[#e68217]" />
                            Book Your Tour
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            <FiX className="w-6 h-6" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={bookingForm.name}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-1">
                                    Mobile Number *
                                </label>
                                <input
                                    type="tel"
                                    id="mobile"
                                    name="mobile"
                                    value={bookingForm.mobile}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                                    Your Country *
                                </label>
                                <input
                                    type="text"
                                    id="country"
                                    name="country"
                                    value={bookingForm.country}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={bookingForm.email}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="travelDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Travelling Date *
                                </label>
                                <input
                                    type="date"
                                    id="travelDate"
                                    name="travelDate"
                                    value={bookingForm.travelDate}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="departureDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Departure Date *
                                </label>
                                <input
                                    type="date"
                                    id="departureDate"
                                    name="departureDate"
                                    value={bookingForm.departureDate}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="adults" className="block text-sm font-medium text-gray-700 mb-1">
                                    Number of Adults *
                                </label>
                                <select
                                    id="adults"
                                    name="adults"
                                    value={bookingForm.adults}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                        <option key={num} value={num}>{num}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="children" className="block text-sm font-medium text-gray-700 mb-1">
                                    Number of Children
                                </label>
                                <select
                                    id="children"
                                    name="children"
                                    value={bookingForm.children}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                >
                                    {[0, 1, 2, 3, 4, 5].map(num => (
                                        <option key={num} value={num}>{num}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                                Additional Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={bookingForm.message}
                                onChange={handleInputChange}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e68217]"
                                placeholder="Any special requirements or notes..."
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full bg-[#e68217] hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
                            >
                                Submit Booking Request
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;