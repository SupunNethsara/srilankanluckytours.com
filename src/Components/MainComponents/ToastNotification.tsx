import { useEffect } from 'react';
import { FiCheckCircle, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

type ToastProps = {
    message: string;
    show: boolean;
    onClose: () => void;
    duration?: number;
    type?: 'success' | 'error' | 'warning' | 'info';
};

const ToastNotification = ({
                               message,
                               show,
                               onClose,
                               duration = 3000,
                               type = 'success'
                           }: ToastProps) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [show, duration, onClose]);

    const getColorStyles = () => {
        switch(type) {
            case 'error':
                return 'bg-red-500 border-red-600';
            case 'warning':
                return 'bg-amber-500 border-amber-600';
            case 'info':
                return 'bg-blue-500 border-blue-600';
            case 'success':
            default:
                return 'bg-[#e68217] border-orange-600';
        }
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none"
                >
                    <div className={`${getColorStyles()} text-white px-6 py-4 rounded-xl shadow-xl border flex items-center gap-3 max-w-md pointer-events-auto`}>
                        <FiCheckCircle className="text-xl flex-shrink-0" />
                        <span className="flex-grow">{message}</span>
                        <button
                            onClick={onClose}
                            className="text-white/80 hover:text-white transition-colors ml-2"
                        >
                            <FiX className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ToastNotification;