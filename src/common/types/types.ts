export interface Images {
  jpg: {
    image_url: string;
  };
}

export interface CharacterInfo {
  mal_id: number;
  name: string;
  about: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
}

export interface Character {
  character: CharacterInfo;
  role: string;
  favorites: number;
}

export interface CompleteResponse {
  data: Character[];
}

export interface CharacterProfile {
  mal_id: number;
  name: string;
  name_kanji?: string; 
  about?: string;
  favorites?: number;
  images: Images;    
}