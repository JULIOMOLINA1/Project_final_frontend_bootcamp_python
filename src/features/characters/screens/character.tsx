import type { CharacterProfile } from "@/common/types/types";
import { ArrowLeft, Calendar, Heart, Music, Ruler, Sparkles, Weight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function Character() {
  const { mal_id } = useParams();

  const [character, setCharacter] = useState<CharacterProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mal_id) return;

    fetch(`https://api.jikan.moe/v4/characters/${mal_id}`)
      .then((response) => response.json())
      .then((result) => {
        setCharacter(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [mal_id]);

  if (loading || !character) {
    return (
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white flex items-center justify-center">
        <h2 className="animate-pulse text-xl font-bold text-red-600">
          Charging reiatsu...
        </h2>
      </div>
    );
  }

  const extractStat = (
    text: string | undefined,
    regex: RegExp
  ): string | null => {
    if (!text) return null;
    const match = text.match(regex);
    return match ? match[1].trim() : null;
  };

  const stats = {
    bloodType: extractStat(character?.about, /Blood type:\s*([^\n]+)/i),
    height: extractStat(character?.about, /Height:\s*([^\n]+)/i),
    weight: extractStat(character?.about, /Weight:\s*([^\n]+)/i),
    birthday: extractStat(character?.about, /Birthday:\s*([^\n]+)/i),
    zodiac: extractStat(character?.about, /Zodiac:\s*([^\n]+)/i),
    themeSong: extractStat(character?.about, /Theme\s*Song:\s*([^\n]+)/i),
  };

  const cleanAbout = character?.about
    ?.replace(/Blood type:.*(\n|$)/gi, "")
    .replace(/Height:.*(\n|$)/gi, "")
    .replace(/Weight:.*(\n|$)/gi, "")
    .replace(/Birthday:.*(\n|$)/gi, "")
    .replace(/Zodiac:.*(\n|$)/gi, "")
    .replace(/Theme\s*Song:.*(\n|$)/gi, "")
    .trim();

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white p-6 pt-12 flex flex-col items-center">
      <div className="w-full max-w-4xl mb-8">
        <Link
          to={"/characters"}
          className="text-zinc-600 dark:text-zinc-500 hover:text-black dark:hover:text-white transition-colors font-bold uppercase text-sm flex"
        >
          <ArrowLeft 
        className="w-5 h-5 group-hover:text-black dark:group-hover:text-white transition-colors" 
      />
          <span>Back to the list</span>
        </Link>
      </div>

      <div className="max-w-4xl w-full grid md:grid-cols-[350px_1fr] gap-10 animate-in fade-in duration-700">
        <div className="rounded-lg border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl shadow-red-900/20">
          <img
            src={character.images.jpg.image_url}
            alt={character.name}
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="bg-gray-100 dark:bg-zinc-900 p-4 text-center border-t border-zinc-200 dark:border-zinc-800 flex gap-5 flex-col justify-center pb-10">
          <span className="text-zinc-500 text-xs uppercase block">
            Favoritos
          </span>
          <span className="text-black dark:text-white font-bold">{character.favorites}</span>
          <div className="grid grid-cols-2 gap-3 text-center">
            {stats.zodiac && (
              <div className="bg-white dark:bg-zinc-950 p-2 rounded border border-zinc-200 dark:border-zinc-800 col-span-2 ">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold lg:text-[15px]">
                  Zodiac
                </span>
                <span className="text-black dark:text-white text-xs font-medium flex items-center justify-center gap-1 lg:text-[15px]">
                  <Sparkles className="w-4 h-4 text-yellow-500" />{" "}
                  {stats.zodiac}
                </span>
              </div>
            )}
            {stats.themeSong && (
              <div className="bg-white dark:bg-zinc-950 p-3 rounded border border-zinc-200 dark:border-zinc-800 col-span-2 mt-2">
                <span className="block text-[10px] text-red-500 uppercase font-bold mb-1 lg:text-[15px]">
                  Theme Song
                </span>
                <span className="text-zinc-600 dark:text-zinc-300 text-xs italic leading-tight flex items-center justify-center gap-2 lg:text-[15px]">
                  <Music className="w-3 h-3 text-red-500" />
                  {stats.themeSong}
                </span>
              </div>
            )}

            {stats.birthday && (
              <div className="bg-white dark:bg-zinc-950 p-2 rounded border border-zinc-200 dark:border-zinc-800 md:col-span-1 lg:col-span-1 col-span-2">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold lg:text-[15px]">
                  Birthday
                </span>
                <span className="text-black dark:text-white text-xs font-medium flex items-center justify-center gap-4 lg:text-[15px]">
                  <Calendar className="w-4 h-4 text-zinc-500" />
                  {stats.birthday}
                </span>
              </div>
            )}

            {stats.bloodType && (
              <div className="bg-white dark:bg-zinc-950 p-2 rounded border border-zinc-200 dark:border-zinc-800 md:col-span-1 lg:col-span-1 col-span-2">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold lg:text-[15px]">
                  Blood Type
                </span>
                <span className="text-black dark:text-white text-xs font-medium flex items-center justify-center gap-4 lg:text-[15px]">
                  <Heart className="w-6 h-6 text-red-600 fill-red-600" />
                  {stats.bloodType}
                </span>
              </div>
            )}

            {stats.height && (
              <div className="bg-white dark:bg-zinc-950 p-2 rounded border border-zinc-200 dark:border-zinc-800 col-span-2">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold lg:text-[15px]">
                  Height
                </span>
                <span className="text-black dark:text-white text-xs font-medium flex items-center justify-center gap-4 lg:text-[15px]">
                  <Ruler className="w-4 h-4 text-zinc-500" />
                  {stats.height}
                </span>
              </div>
            )}

            {stats.weight && (
              <div className="bg-white dark:bg-zinc-950 p-2 rounded border border-zinc-200 dark:border-zinc-800 col-span-2">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold lg:text-[15px]">
                  Weight
                </span>
                <span className="text-black dark:text-white text-xs font-medium flex items-center justify-center gap-4 lg:text-[15px]">
                  <Weight className="w-4 h-4 text-zinc-500" />
                  {stats.weight}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-5xl font-black uppercase tracking-tighter text-black dark:text-white mb-2">
          {character.name}
        </h1>
        <h2 className="text-2xl text-red-600 font-serif italic mb-6">
          {character.name_kanji}
        </h2>
        <div className="prose prose-invert max-w-none">
          <h3 className="text-zinc-500 uppercase text-sm font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-4 lg:text-[20px]">
            Biographi
          </h3>
          <p className="text-zinc-600 dark:text-zinc-300 whitespace-pre-line leading-relaxed text-sm md:text-base lg:text-[20px]">
            {cleanAbout ||
              "There isn't any available information about this character."}{" "}
          </p>
        </div>
      </div>
    </div>
  );
}
