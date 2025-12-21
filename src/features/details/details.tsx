import { Star } from "lucide-react";
import { useEffect, useState } from "react";

interface AnimeImages {
  jpg: {
    large_image_url: string;
    image_url: string;
  };
}

interface GeneralItem {
  name: string;
}

interface AnimeData {
  title: string;
  title_english: string;
  images: AnimeImages;
  synopsis: string;
  score: number;
  scored_by: number;
  rank: number;
  status: string;
  episodes: number;
  rating: string;
  genres: GeneralItem[];
  studios: GeneralItem[];
  year: number;
}

export const Details = () => {
  const [anime, setAnime] = useState<AnimeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await fetch(`https://api.jikan.moe/v4/anime/269/full`);
        const data = await response.json();
        setAnime(data.data);
      } catch (error) {
        console.error("Error fetching anime details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, []);
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-white dark:bg-black text-black dark:text-white">
        <p className="text-xl animate-pulse">Charging Bankai...</p>
      </div>
    );
  }

  if (!anime) return null;

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 text-gray-900 dark:text-gray-100 p-8 font-sans">
      <h1 className="text-4xl md:text-6xl font-black mb-5 text-center tracking-tighter md:mb-15 text-black dark:text-white">
        DETAILS <span className="text-red-600">ARCHIVE</span>
      </h1>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <div className="md:col-span-3 flex flex-col gap-4 md:flex-row md:w-full lg:col-span-4 lg:flex-col lg:justify-center lg:items-center">
          <img
            src={anime.images.jpg.large_image_url}
            alt={anime.title}
            className="rounded-xl shadow-2xl shadow-gray-500/50 w-full object-cover lg:w-1/2"
          />

          <div className="bg-gray-100 dark:bg-neutral-800 p-4 rounded-lg border border-gray-200 dark:border-neutral-700 md:flex md:w-full md:flex-col md:items-center md:justify-center md:gap-5 lg:hidden">
            <h3 className="text-orange-400 font-bold mb-2">Information</h3>
            <ul className="text-sm space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <span className="font-semibold text-black dark:text-white">Chapters: </span>
                {anime.episodes}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">State: </span>
                {anime.status}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">Study: </span>
                {anime.studios.map((s) => s.name).join(", ")}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">Rating: </span>
                {anime.rating}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">Year: </span>
                {anime.year}
              </li>
            </ul>
            <div className=" hidden md:flex md:items-center md:gap-10 md:flex-col ">
              <div className="flex flex-col items-center gap-2 bg-gray-200 dark:bg-gray-600/20 border border-gray-300 dark:border-white/60 px-4 py-2 rounded-2xl w-full">
                <span className="text-2xl font-bold text-black dark:text-white-500 flex gap-4 items-center">
                  <Star size={20} />
                  {anime.score}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({anime.scored_by.toLocaleString()} votes)
                </span>
              </div>
              <div className="px-3 py-1 bg-gray-100 dark:bg-neutral-800 rounded text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700">
                Rank: #{anime.rank}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:bg-gray-300 dark:lg:bg-neutral-800 lg:p-4 lg:rounded-lg lg:border lg:border-gray-200 dark:lg:border-neutral-700 lg:flex lg:col-span-4 lg:w-full lg:justify-center lg:gap-10">
          <div>
            <h3 className="text-orange-400 font-bold mb-2">Information</h3>
            <ul className="text-sm space-y-2 text-gray-700 dark:text-gray-300">
              <li>
                <span className="font-semibold text-black dark:text-white">Chapters: </span>
                {anime.episodes}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">State: </span>
                {anime.status}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">Studio: </span>
                {anime.studios.map((s) => s.name).join(", ")}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">Rating: </span>
                {anime.rating}
              </li>
              <li>
                <span className="font-semibold text-black dark:text-white">Year: </span>
                {anime.year}
              </li>
            </ul>
          </div>

          <div className=" hidden lg:flex lg:flex-col lg:gap-5 lg:items-center lg:justify-center ">
            <div className="flex flex-col items-center gap-2 bg-gray-200 dark:bg-gray-600/20 border border-gray-300 dark:border-white/60 px-4 py-2 rounded-2xl w-full">
              <span className="text-2xl font-bold text-black dark:text-white flex gap-4 items-center">
                <Star size={20} />
                {anime.score}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({anime.scored_by.toLocaleString()} votes)
              </span>
            </div>
            <div className="px-3 py-1 bg-gray-100 dark:bg-neutral-800 rounded text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700">
              Rank: #{anime.rank}
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-6 lg:col-span-4">
          <div className="flex flex-col items-center">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-red-600 mb-2">
              {anime.title}
            </h1>
            <h2 className="text-xl text-gray-400 italic">
              {anime.title_english}
            </h2>
          </div>

          <div className="flex items-center gap-4 flex-col md:flex-row md:hidden">
            <div className="flex flex-col items-center gap-2 bg-gray-200 dark:bg-gray-600/20 border border-gray-300 dark:border-white/60 px-4 py-2 rounded-2xl w-full">
              <span className="text-2xl font-bold text-black dark:text-white-500 flex gap-4 items-center">
                <Star size={20} />
                {anime.score}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({anime.scored_by.toLocaleString()} votes)
              </span>
            </div>
            <div className="px-3 py-1 bg-gray-100 dark:bg-neutral-800 rounded text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700">
              Rank: #{anime.rank}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {anime.genres.map((genre) => (
              <span
                key={genre.name}
                className="px-3 py-1 text-xs font-semibold bg-blue-50 dark:bg-neutral-800 text-blue-600 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-900/50"
              >
                {genre.name}
              </span>
            ))}
          </div>
          <div className="prose prose-invert max-w-none">
            <h3 className="text-2xl font-bold text-black dark:text-white mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
              Synopsis
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-line">
              {anime.synopsis}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
