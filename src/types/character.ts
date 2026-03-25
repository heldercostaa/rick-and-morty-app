export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string; // API returns ISO string
};

export type CharactersResponse = {
  characters: Character[];
};

export type ApiError = {
  message: string;
  errors?: {
    field: string;
    message: string;
  }[];
};
