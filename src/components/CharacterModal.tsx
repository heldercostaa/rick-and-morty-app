import type { Character } from "../types/character";

type Props = {
  character: Character | null;
  onClose: () => void;
};

export function CharacterModal({ character, onClose }: Props) {
  if (!character) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        <button style={styles.close} onClick={onClose}>
          ✕
        </button>

        <div style={styles.content}>
          <img src={character.image} style={styles.image} />

          <div style={styles.info}>
            <h2>{character.name}</h2>

            <p style={styles.meta}>
              {character.species} {character.type && `• ${character.type}`}
            </p>

            <div style={styles.grid}>
              <Info label="Status" value={character.status} />
              <Info label="Gender" value={character.gender} />
              <Info label="Origin" value={character.origin.name} />
              <Info label="Location" value={character.location.name} />
              <Info
                label="Episodes"
                value={character.episode.length.toString()}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.infoItem}>
      <span style={styles.label}>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed" as const,
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    backdropFilter: "blur(4px)",
  },

  modal: {
    background: "#020617",
    border: "1px solid #1f2937",
    borderRadius: "16px",
    width: "90%",
    maxWidth: "700px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.8)",
    animation: "fadeIn 0.2s ease",
    position: "relative" as const,
  },

  close: {
    position: "absolute" as const,
    top: "12px",
    right: "12px",
    background: "transparent",
    border: "none",
    color: "#9ca3af",
    fontSize: "20px",
    cursor: "pointer",
  },

  content: {
    display: "flex",
    flexDirection: "column" as const,
  },

  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover" as const,
    borderTopLeftRadius: "16px",
    borderTopRightRadius: "16px",
  },

  info: {
    padding: "20px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },

  meta: {
    color: "#9ca3af",
    margin: 0,
  },

  grid: {
    marginTop: "10px",
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "12px",
  },

  infoItem: {
    background: "#020617",
    border: "1px solid #1f2937",
    borderRadius: "10px",
    padding: "10px",
  },

  label: {
    display: "block",
    fontSize: "12px",
    color: "#6b7280",
    marginBottom: "4px",
  },
};
