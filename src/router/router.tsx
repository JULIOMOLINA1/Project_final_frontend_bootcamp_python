import CharactersScreen from "@/app/characters/characters";
import DetailsScreen from "@/app/details/details";
import GalleryScreen from "@/app/gallery/gallery";
import CharacterScreen from "@/app/home/character/character";
import HomeScreen from "@/app/home/home/home";
import { GeneralFanPage } from "@/layouts/generalpage/general-Fan-Page";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <GeneralFanPage />,
    children: [
      {
        index: true,
        element: <HomeScreen />,
      },
      {
        path: "/characters",
        element: <CharactersScreen />,
      },
      {
        path: "/details",
        element: <DetailsScreen />,
      },

      {
        path: "/gallery",
        element: <GalleryScreen />,
      },

      {
        path: "/characters/:mal_id",
        element: <CharacterScreen />,
      },
    ],
  },
]);
