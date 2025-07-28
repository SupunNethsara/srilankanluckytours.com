import { useState } from 'react';
import { motion } from 'framer-motion';

const GallerySection = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    // Gallery data with categories
    const galleryItems = [
        { id: 1, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433296/85675971-acb3-4d22-b1a5-6b62b37b6e67_ilckhx.jpg', category: 'nature' },
        { id: 2, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433372/download_fej6ha.jpg', category: 'culture' },
        { id: 3, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433901/dream_holiday_srilanka_manifest_szutlb.jpg', category: 'adventure' },
        { id: 4, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433221/be3dd213-75ab-4eef-bc48-9baf64f3c480_feyppf.jpg', category: 'nature' },
        { id: 5, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433092/If_you_are_headed_to_Sri_Lanka_make_sure_to_check_czjxd7.jpg', category: 'culture' },
        { id: 6, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753433838/Sri_lanka__kaksmy.jpg', category: 'wildlife' },
        { id: 7, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156345/oliver-sjostrom-SDrAcUDJ-Qg-unsplash_ls01du.jpg', category: 'adventure' },
        { id: 8, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156192/farhath-firous-vo0mwCg5FJc-unsplash_rsusxe.jpg', category: 'culture' },
        { id: 9, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156206/visit-mirissa-beach_u26jbt.jpg', category: 'nature' },
        { id: 10, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753431649/IMG_2365_ya7blv.jpg', category: 'wildlife' },
        { id: 11, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156203/row-1-column-1_sjkwcv.jpg', category: 'adventure' },
        { id: 12, src: 'https://res.cloudinary.com/dd1wrgirm/image/upload/v1753156224/row-1-column-2_mkcwzn.jpg', category: 'culture' },
    ];

    // Filter items based on active filter
    const filteredItems = activeFilter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeFilter);

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto">
                {/* Header with filter buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-600">Gallery</span>
                    </h2>

                    {/* Filter buttons */}
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {['all', 'nature', 'culture', 'adventure', 'wildlife'].map((filter) => (
                            <motion.button
                                key={filter}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-6 py-2 rounded-full font-medium capitalize transition-all ${
                                    activeFilter === filter
                                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
                                }`}
                            >
                                {filter}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Masonry Gallery Grid */}
                <motion.div
                    layout // Animate layout changes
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

                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                <span className="text-white font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                                    {item.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View More Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all"
                    >
                        View More Photos
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default GallerySection;