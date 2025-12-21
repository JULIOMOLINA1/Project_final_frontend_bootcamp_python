import type { Character } from "@/common/types/types";
import { Link } from "react-router-dom";

interface SectionProps {
  title: string;
  characters: Character[];
  color: string;
}

export const CharacterSection = ({
  title,
  characters,
  color,
}: SectionProps) => {

  if (!characters || characters.length === 0) return null;

  return (
    <section className="mb-16">
        {/* Section title */}
      <div className="flex items-center gap-4 mb-6 px-4 md:px-0">
        <h2
          className={`text-2xl md:text-4xl font-black uppercase tracking-tighter ${color} md:text-3xl hover:text-red-600`}
        >
          {title}
        </h2>
        <div className="h-px bg-zinc-300 dark:bg-zinc-600 flex-1"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 px-4 md:px-0 ">
        {characters.map((item) => (
          <div
            key={item.character.mal_id}
            className="group relative border border-zinc-200 dark:border-zinc-900 rounded overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
          >
            <div className="aspect-3/4 overflow-hidden">
              <img
                src={item.character.images.jpg.image_url}
                alt={item.character.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
              />
            </div>

            <div className="p-3 text-center relative z-10">
              <h3 className="text-black dark:text-white font-bold text-sm truncate">
                {item.character.name}
              </h3>
              <Link
                to={`/characters/${item.character.mal_id}`}
                className="mt-3 block w-full py-2 text-xs font-bold uppercase bg-gray-200 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-red-600 hover:text-white transition-colors rounded"
              >
                ver datos
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
