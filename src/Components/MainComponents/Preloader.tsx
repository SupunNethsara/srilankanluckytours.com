import { useEffect, useState } from "react";

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-md transition-opacity duration-500">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-blue-500 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-blue-400 border-l-blue-400 animate-spin-reverse"></div>
          <div className="absolute inset-4 flex items-center justify-center">
            <img
              src="/Logo.png"
              alt="Logo"
              className="w-4/4 h-4/4 object-contain opacity-90"
            />
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-300 text-sm font-medium tracking-wider">
            {progress}%
          </p>
        </div>

        <div className="w-48 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Optional status message */}
        <p className="text-xs text-gray-500 dark:text-gray-400 font-light mt-2">
          Loading your experience...
        </p>
      </div>
    </div>
  );
};

export default Preloader;