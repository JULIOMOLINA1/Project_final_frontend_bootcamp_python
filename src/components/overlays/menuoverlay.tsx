import { Moon, Sun, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../themes/ThemeContext";

interface MenuOverLayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MenuOverLay = ({ isOpen, onClose }: MenuOverLayProps) => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div
      className={`fixed inset-0 z-50 bg-white dark:bg-black text-black dark:text-white flex transition-all duration-500 ease-in-out ${
        isOpen
          ? "opacity-100 visible"
          : "opacity-0 invisible pointer-events-none "
      }`}
    >
      <div className="w-9 md:w-12 lg:w-14 h-full border-r border-zinc-200 dark:border-zinc-800 flex flex-col items-center pt-8 md:right-0 gap-45">
        <button
          onClick={onClose}
          className="text-black dark:text-white hover:text-red-500 transition-colors"
        >
          <X className="w-10 h-10" />
        </button>
        <button className="p-1 border-black border-2 dark:border-white  hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-sm w-8 items-center flex mb-120" onClick={toggleTheme}>
      {theme === "light" ? (
        <Moon className="text-black" />
      ) : (
        <Sun className="text-gray-100" />
      )
      }
    </button>
        
      </div>
      

      <div className="flex-1 flex items-center pl-20 z-30 absolute text-red-600 md:text-black md:dark:text-white md:relative ml-10 md:ml-0 gap-10 justify-center mt-45 flex-col md:mt-0 font-black md:text-2xl lg:text-4xl">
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
            src="/BLEACH1.jpg"
            className="brightness-100 contrast-125 w-full h-full object-cover z-10"
            alt="ichigo dark"
          />
        ) : (
          <img
            src="/ichigo-light.jpg"
            className="contrast-150 w-full h-full object-cover z-10"
            alt="ichigo light"
          />
        )}
      </div>
    </div>
  );
};
