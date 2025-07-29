import { useState } from 'react';
import { motion } from 'framer-motion';

const GallerySection = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const galleryItems = [
        { id: 1, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794722/IMG_2628_unnvab.jpg', category: 'culture' },
        { id: 2, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794813/IMG_4383_ebipxe.jpg', category: 'culture' },
        { id: 3, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794865/IMG_1805_o7temk.jpg', category: 'adventure' },
        { id: 4, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794780/IMG_1241_fqdfqr.jpg', category: 'nature' },
        { id: 5, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794842/IMG_4462_dmhq9s.jpg', category: 'culture' },
        { id: 6, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794847/IMG_1813_tc7jz4.jpg', category: 'wildlife' },
        { id: 7, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794799/IMG_3573_hhto7l.jpg', category: 'adventure' },
        { id: 8, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794826/IMG_1811_e7uhee.jpg', category: 'wildlife' },
        { id: 9, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794721/IMG_2631_ghhyxv.jpg', category: 'nature' },
        { id: 10, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794715/IMG_0542_vmbfna.jpg', category: 'wildlife' },
        { id: 11, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794672/IMG_2012_tqpoao.jpg', category: 'adventure' },
        { id: 12, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794744/IMG_0671_m5efd0.jpg', category: 'culture' },
        { id: 13, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794754/IMG_0666_c7do5t.jpg', category: 'adventure' },
        { id: 14, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794782/IMG_4220_migc39.jpg', category: 'wildlife' },
        { id: 15, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794794/IMG_1775_mrjfz4.jpg', category: 'adventure' },
        { id: 16, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794730/IMG_0546_q8tm1r.jpg', category: 'adventure' },
        { id: 17, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794813/IMG_4226_ywkcg6.jpg', category: 'wildlife' },
        { id: 18, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794676/IMG_1841_ubkw5v.jpg', category: 'nature' },
        { id: 19, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794675/IMG_2376_d3aqls.jpg', category: 'culture' },
        { id: 20, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753794754/IMG_3429_vdpwvr.jpg', category: 'wildlife' },
    ];

    const filteredItems = activeFilter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeFilter);

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Explore Our <span className="text-transparent bg-clip-text bg-[#e68217]">Gallery</span>
                    </h2>

                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {['all', 'nature', 'culture', 'adventure', 'wildlife'].map((filter) => (
                            <motion.button
                                key={filter}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-6 py-2 rounded-full font-medium capitalize transition-all ${
                                    activeFilter === filter
                                        ? ' bg-[#e68217] text-white shadow-lg'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:border-[#e68217]'
                                }`}
                            >
                                {filter}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {filteredItems.map((item) => (
                        <motion.div
                            key={item.id}
                            layout // Animate position changes
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.4 }}
                            className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <img
                                src={item.src}
                                alt={`Gallery item ${item.id}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                <span className="text-white font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                                    {item.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 rounded-full bg-[#e68217] text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all"
                    >
                        View More Photos
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default GallerySection;