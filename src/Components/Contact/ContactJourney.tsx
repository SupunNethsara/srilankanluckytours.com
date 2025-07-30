import { motion } from 'framer-motion';
import { PhoneIcon, EnvelopeIcon, MapPinIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const ContactJourney = () => {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const serviceId = '';
    const templateId = '';
    const publicKey = '';

    if (form.current) {
      emailjs
        .sendForm(serviceId, templateId, form.current, publicKey)
        .then(
          () => {
            setSubmitStatus({
              success: true,
              message: 'Message sent successfully! We will get back to you soon.',
            });
            form.current?.reset();
          },
          (error) => {
            setSubmitStatus({
              success: false,
              message: `Failed to send message. Please try again. Error: ${error.text}`,
            });
          }
        )
        .finally(() => {
          setIsSubmitting(false);
          setTimeout(() => {
            setSubmitStatus(null);
          }, 5000);
        });
    }
  };

  return (
    <section className="relative py-12 overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <img
          src="https://res.cloudinary.com/dd1wrgirm/image/upload/v1753253389/12_Best_Things_to_Do_in_Ahangama_Sri_Lanka_xonaw2.jpg"
          alt="Sri Lanka landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative mt-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 lg:mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-3">
            Let's Craft Your Perfect Sri Lankan Adventure
          </h2>
          <p className="text-amber-100 text-base max-w-2xl mx-auto mb-4">
            Our travel experts are ready to design a personalized itinerary just for you
          </p>
          <div className="flex justify-center">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '80px' }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 shadow-md"
              >
                <div className="bg-amber-600/20 w-10 h-10 rounded-full flex items-center justify-center mb-3">
                  <PhoneIcon className="h-4 w-4 text-amber-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1">Call Us</h3>
                <p className="text-amber-100 text-xs mb-2">Available 24/7 for your inquiries</p>
                <a
                  href="tel:+94703898521"
                  className="text-amber-300 text-sm font-medium hover:text-amber-400 transition-colors"
                >
                  +94 703 898 521
                </a>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 shadow-md"
              >
                <div className="bg-amber-600/20 w-10 h-10 rounded-full flex items-center justify-center mb-3">
                  <EnvelopeIcon className="h-4 w-4 text-amber-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1">Email Us</h3>
                <p className="text-amber-100 text-xs mb-2">We'll respond within 24 hours</p>
                <a
                  href="mailto:hello@srilankatravel.com"
                  className="text-amber-300 text-sm font-medium hover:text-amber-400 transition-colors"
                >
                  hello@srilankatravel.com
                </a>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20 shadow-md md:col-span-2"
              >
                <div className="bg-amber-600/20 w-10 h-10 rounded-full flex items-center justify-center mb-3">
                  <MapPinIcon className="h-4 w-4 text-amber-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-1">Visit Our Office</h3>
                <p className="text-amber-100 text-xs mb-2">Meet us in person in Colombo</p>
                <p className="text-amber-300 text-sm font-medium">
                  21 Hettiyawaththa, Abayawewa, Anuradhapura 50000
                </p>
              </motion.div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-bold text-amber-400 mb-3">Why Choose Our Services?</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-amber-400 mr-2 text-sm">✓</span>
                  <span className="text-white text-sm">100% Tailored Itineraries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-400 mr-2 text-sm">✓</span>
                  <span className="text-white text-sm">Local Expert Guides</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-400 mr-2 text-sm">✓</span>
                  <span className="text-white text-sm">24/7 Customer Support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-400 mr-2 text-sm">✓</span>
                  <span className="text-white text-sm">Best Price Guarantee</span>
                </li>
                <li className="flex items-start">
                  <span className="text-amber-400 mr-2 text-sm">✓</span>
                  <span className="text-white text-sm">Sustainable Tourism Practices</span>
                </li>
              </ul>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 shadow-md"
          >
            <h3 className="text-xl font-bold text-white mb-1">Send Us a Message</h3>
            <p className="text-amber-100 text-sm mb-4">We'll get back to you within 24 hours</p>

            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-amber-100 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="user_name"
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-amber-100/50 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-transparent text-sm"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-amber-100 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="user_email"
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-amber-100/50 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-transparent text-sm"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-amber-100 mb-1">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="user_phone"
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-amber-100/50 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-transparent text-sm"
                  placeholder="+94 ___ ______"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-amber-100 mb-1">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-amber-100/50 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-transparent text-sm"
                  placeholder="Tell us about your dream Sri Lankan adventure..."
                  required
                ></textarea>
              </div>

              {submitStatus && (
                <div
                  className={`p-3 rounded-md text-sm ${
                    submitStatus.success
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-red-500/20 text-red-300'
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <div className="pt-1">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex justify-center items-center px-4 py-3 text-white font-medium rounded-md shadow-md transition-all duration-300 text-sm ${
                    isSubmitting
                      ? 'bg-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700'
                  }`}
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message
                      <PaperAirplaneIcon className="h-4 w-4 ml-2" />
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactJourney;