import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../themes/ThemeContext";

interface MenuOverLayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MenuOverLay = ({ isOpen, onClose }: MenuOverLayProps) => {
  const { theme } = useTheme();

  return (
    <div
      className={`fixed inset-0 z-50 bg-white dark:bg-black text-black dark:text-white flex transition-all duration-500 ease-in-out ${
        isOpen
          ? "opacity-100 visible"
          : "opacity-0 invisible pointer-events-none "
      }`}
    >
      <div className="w-9 md:w-12 lg:w-14 h-full border-r border-zinc-200 dark:border-zinc-800 flex flex-col items-center pt-8 md:right-0">
        <button
          onClick={onClose}
          className="text-black dark:text-white hover:text-red-500 transition-colors"
        >
          <X className="w-10 h-10" />
        </button>
      </div>

      <div className="flex-1 flex items-center pl-10 z-30 absolute md:relative ml-10 md:ml-0 gap-10 justify-center mt-35 flex-col md:mt-0 font-black md:text-2xl lg:text-4xl">
        <Link to={`/`} onClick={onClose} className=" hover:text-red-600">
          <p>Introduction</p>
        </Link>
        <Link to={`/characters`} onClick={onClose} className=" hover:text-red-600">
          <p>Characters</p>
        </Link>
        <Link to={`/gallery`} onClick={onClose} className=" hover:text-red-600">
          <p>Gallery</p>
        </Link>

        <Link to={`/details`} onClick={onClose} className=" hover:text-red-600">
          <p>Details</p>
        </Link>

        {/* md-view */}
      </div>
      <div className="block relative overflow-hidden w-full md:w-auto md:h-full">
        {theme === 'dark' ? (
          <img
            src="/src/assets/bleach-images/BLEACH1.jpg"
            className="brightness-100 contrast-125 w-full h-full object-cover z-10"
            alt="ichigo dark"
          />
        ) : (
          <img
            src="/src/assets/bleach-images/ichigo-light.jpg"
            className="contrast-150 w-full h-full object-cover z-10"
            alt="ichigo light"
          />
        )}
      </div>
    </div>
  );
};
