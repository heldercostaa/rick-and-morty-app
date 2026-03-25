import { useState } from "react";
import { EpisodeForm } from "./components/EpisodeForm";
import { CharactersGrid } from "./components/CharactersGrid";
import { ErrorMessage } from "./components/ErrorMessage";
import { getEpisodeCharacters } from "./services/api";
import type { Character, ApiError } from "./types/character";
import { CharacterModal } from "./components/CharacterModal";

export function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null,
  );

  async function handleSearch(id: number) {
    setLoading(true);
    setError(null);

    try {
      const data = await getEpisodeCharacters(id);
      setCharacters(data.characters);
    } catch (err) {
      setCharacters([]);
      setError(err as ApiError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <h1>Episode Characters</h1>

      <EpisodeForm onSubmit={handleSearch} loading={loading} />

      {error && <ErrorMessage error={error} />}

      {!loading && !error && characters.length > 0 && (
        <CharactersGrid
          characters={characters}
          onSelect={setSelectedCharacter}
        />
      )}

      {!loading && !error && characters.length === 0 && (
        <p>No data yet. Try an episode.</p>
      )}

      <CharacterModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
      />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1100px",
    margin: "40px auto",
    padding: "0 20px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: "#e5e7eb",
  },
};
