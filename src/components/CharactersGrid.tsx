import type { Character } from "../types/character";
import { useState } from "react";

type Props = {
  characters: Character[];
  onSelect: (character: Character) => void;
};

export function CharactersGrid({ characters, onSelect }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div style={styles.grid}>
      {characters.map((char) => (
        <div
          key={char.id}
          style={{
            ...styles.card,
            transform: hovered === char.id ? "translateY(-4px)" : "none",
            boxShadow:
              hovered === char.id
                ? "0 20px 40px rgba(0,0,0,0.6)"
                : "0 10px 25px rgba(0,0,0,0.4)",
          }}
          onMouseEnter={() => setHovered(char.id)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onSelect(char)}
        >
          <div style={styles.imageWrapper}>
            <img src={char.image} alt={char.name} style={styles.image} />
            <span
              style={{
                ...styles.badge,
                ...getStatusStyle(char.status),
              }}
            >
              {char.status}
            </span>
          </div>

          <div style={styles.content}>
            <h3 style={styles.name}>{char.name}</h3>

            <p style={styles.meta}>
              {char.species} {char.type && `• ${char.type}`}
            </p>

            <div style={styles.info}>
              <span>Gender:</span>
              <strong>{char.gender}</strong>
            </div>

            <div style={styles.info}>
              <span>Origin:</span>
              <strong>{char.origin.name}</strong>
            </div>

            <div style={styles.info}>
              <span>Location:</span>
              <strong>{char.location.name}</strong>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function getStatusStyle(status: string) {
  switch (status.toLowerCase()) {
    case "alive":
      return { backgroundColor: "#22c55e" };
    case "dead":
      return { backgroundColor: "#ef4444" };
    default:
      return { backgroundColor: "#6b7280" };
  }
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "20px",
  },

  card: {
    borderRadius: "16px",
    overflow: "hidden",
    background: "#020617",
    border: "1px solid #1f2937",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
    transition: "all 0.2s ease",
    cursor: "pointer",
  },

  imageWrapper: {
    position: "relative" as const,
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover" as const,
  },

  badge: {
    position: "absolute" as const,
    top: "10px",
    left: "10px",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 600,
  },

  content: {
    padding: "16px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },

  name: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 600,
    color: "#f9fafb",
  },

  meta: {
    margin: 0,
    color: "#9ca3af",
    fontSize: "14px",
  },

  info: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "8px",
    fontSize: "14px",
    color: "#cbd5f5",
  },
};
