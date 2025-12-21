import { useTheme } from "../../themes/ThemeContext";
import { Menu, Moon, Sun } from "lucide-react";

interface SidebarProps {
  onOpenMenu: () => void;
}

export const Sidebar = ({ onOpenMenu }: SidebarProps) => {
  const { theme, toggleTheme } = useTheme();
  return (
    <aside className="sticky top-0 h-screen w-9 md:w-12 lg:w-14 flex flex-col justify-between items-center py-8 bg-white dark:bg-black border-r border-gray-300 dark:border-zinc-800 z-40">
      <button
        onClick={onOpenMenu}
        className="text-black dark:text-white p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors"
      >
        <Menu className="w-8 h-8" />
      </button>

     <button className="p-1 border-black border-2 dark:border-white   hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-sm w-8 items-center flex mb-120" onClick={toggleTheme}>
      {theme === "light" ? (
        <Moon className="text-black" />
      ) : (
        <Sun className="text-gray-100" />
      )
      }
    </button>
    </aside>
  );
};
