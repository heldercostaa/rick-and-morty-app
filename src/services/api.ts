import type { CharactersResponse, ApiError } from '../types/character';

const BASE_URL = 'http://localhost:3333';

export async function getEpisodeCharacters(id: number): Promise<CharactersResponse> {
  const response = await fetch(`${BASE_URL}/episode-characters/${id}`);

  const data = await response.json();

  if (!response.ok) {
    throw data as ApiError;
  }

  return data;
}
