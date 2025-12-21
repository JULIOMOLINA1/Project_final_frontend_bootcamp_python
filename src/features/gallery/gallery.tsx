import { useEffect, useState } from "react";

interface AnimePicture {
  jpg: {
    image_url: string;
    large_image_url: string;
  };
}
export const Gallery = () => {
  const [pictures, setPictures] = useState<AnimePicture[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/anime/269/pictures")
      .then((res) => res.json())
      .then((data) => {
        console.log("FOTOS RECIBIDAS:", data.data);
        setPictures(data.data || []);
      })
      .catch((err) => console.error("Error cargando fotos:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-neutral-900 flex justify-center items-center text-orange-500">
        <span className="animate-pulse text-2xl font-bold">
          Charging Bankai...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 p-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-6xl font-black mb-5 text-center tracking-tighter md:mb-10 text-black dark:text-white">
          GALLERY <span className="text-red-600">ARCHIVE</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2 text-xl md:text-6xl ">
          Some Bleach episodes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {pictures.map((pic, index) => (
          <div
            key={index}
            className="group relative rounded-xl overflow-hidden shadow-xl shadow-black/20 dark:shadow-black/50 border border-neutral-200 dark:border-neutral-800 cursor-pointer"
          >
            <img
              src={pic.jpg.large_image_url || pic.jpg.image_url}
              alt={`Bleach episode ${index + 1}`}
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <a
                href={`https://www.youtube.com/results?search_query=Bleach+Episode+${
                  index + 1
                }`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0"
              ></a>
              <span className="text-orange-300 font-bold border border-white px-4 py-1 rounded-full text-sm">
                Watch
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
