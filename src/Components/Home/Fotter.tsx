import { motion, useAnimation } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

function Footer() {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: false
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [controls, inView]);

    const containerVariants : any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants : any = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 20
            }
        }
    };

    return (
        <motion.footer
            ref={ref}
            initial="hidden"
            animate={controls}
            className="relative bg-cover bg-center min-h-[400px] flex items-center justify-center"
            style={{
                backgroundImage: "url('https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156349/Tiger_d1rirk.jpg')",
            }}
        >

            <div className="absolute inset-0 bg-black/80 z-0"></div>

            <motion.div
                variants={containerVariants}
                className="container mx-auto px-6 py-16 relative z-10 text-white"
            >
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

                    <motion.div variants={itemVariants}>
                        <img
                            src="/Logo.png"
                            alt="Sri Lankan Lucky Tours Logo"
                            className="w-40 h-16 mb-4 rounded-full shadow-lg"
                        />
                        <p className="text-gray-300 mb-4">
                            Creating unforgettable journeys through the heart of Sri Lanka since 2010.
                        </p>

                      <div className="flex space-x-4 mt-6">
                        {[
                          { name: 'facebook', icon: <FaFacebook /> },
                          { name: 'twitter', icon: <FaTwitter /> },
                          { name: 'instagram', icon: <FaInstagram /> },
                          { name: 'youtube', icon: <FaYoutube /> }
                        ].map((social) => (
                          <motion.a
                            key={social.name}
                            whileHover={{ y: -3 }}
                            href="#"
                            className="text-white hover:text-amber-400 transition-colors text-2xl"
                          >
                            <span className="sr-only">{social.name}</span>
                            {social.icon}
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {['Home', 'Tours', 'About Us', 'Gallery', 'Contact'].map((link) => (
                                <motion.li
                                    key={link}
                                    whileHover={{ x: 5 }}
                                >
                                    <a href="#" className="text-gray-300 hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
                        <address className="not-italic text-gray-300 space-y-3">
                            <div className="flex items-start">
                                <svg className="h-5 w-5 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>21 Hettiyawaththa, Abayawewa, Anuradhapura 50000</span>
                            </div>
                            <div className="flex items-center">
                                <svg className="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span>+94703898521</span>
                            </div>
                            <div className="flex items-center">
                                <svg className="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span>info@luckytours.com</span>
                            </div>
                        </address>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
                        <p className="text-gray-300 mb-4">
                            Subscribe to get updates on our latest tours and offers.
                        </p>
                        <motion.form
                            className="flex"
                            whileHover={{ scale: 1.02 }}
                        >
                            <input
                                type="email"
                                placeholder="Your email"
                                className="px-4 py-2 w-full rounded-l focus:outline-none text-gray-800"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-amber-600 hover:bg-amber-600 text-white px-4 py-2 rounded-r transition-colors"
                            >
                                Subscribe
                            </button>
                        </motion.form>
                    </motion.div>
                </div>

                <motion.div
                    variants={itemVariants}
                    className="border-t border-white/20 mt-16 pt-8 text-center text-gray-400 text-sm"
                >
                    <p>© {new Date().getFullYear()} Sri Lankan Lucky Tours. All rights reserved.</p>
                </motion.div>
            </motion.div>
        </motion.footer>
    );
}

export default Footer;