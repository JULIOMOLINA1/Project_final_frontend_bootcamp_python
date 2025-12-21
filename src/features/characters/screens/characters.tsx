import { GROUP_KEYWORDS } from "@/common/constants/constants";
import type { Character, CompleteResponse } from "@/common/types/types";
import { useEffect, useState } from "react";

import { CharacterSection } from "../components/character-section/character-section";

export const Characters = () => {
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.jikan.moe/v4/anime/269/characters`)
      .then((res) => res.json())
      .then((result: CompleteResponse) => {
        setAllCharacters(result.data || []);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  const mainCharacters = allCharacters.filter((c) => c.role === "Main");

  const goteiCharacters = allCharacters.filter(
    (c) =>
      c.role === "Supporting" &&
      GROUP_KEYWORDS.GOTEI_13.some((k) => c.character.name.includes(k))
  );

  const espadaCharacters = allCharacters.filter(
    (c) =>
      c.role === "Supporting" &&
      GROUP_KEYWORDS.ESPADAS.some((k) => c.character.name.includes(k))
  );

  const bountCharacters = allCharacters.filter(
    (c) =>
      c.role === "Supporting" &&
      GROUP_KEYWORDS.BOUNTS.some((k) => c.character.name.includes(k))
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center text-black dark:text-white">
        <h2 className="text-xl animate-pulse">Cargando sociedad de almas...</h2>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black text-black dark:text-white pb-32 pt-10">
      <h1 className="text-4xl md:text-6xl font-black mb-5 text-center tracking-tighter md:mb-15 ">
        CHARACTERS <span className="text-red-600">ARCHIVE</span>
      </h1>
      <div className="max-w-7xl mx-auto">
        <CharacterSection
          title="Main Characters"
          characters={mainCharacters}
          color="text-black dark:text-gray-300"
        />

        <CharacterSection
          title="Soul Society"
          characters={goteiCharacters}
          color="text-orange-400 dark:text-orange-200"
        />

        <CharacterSection
          title="Espada & Arrancar"
          characters={espadaCharacters}
          color="text-green-800 dark:text-green-600"
        />

        <CharacterSection
          title="The Bounts"
          characters={bountCharacters}
          color="text-blue-600 dark:text-blue-400"
        />
      </div>
    </div>
  );
};
