import { useState } from "react";

type Props = {
  onSubmit: (id: number) => void;
  loading: boolean;
};

export function EpisodeForm({ onSubmit, loading }: Props) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const num = Number(value);

    if (!value || Number.isNaN(num) || num <= 0) {
      setError("Please enter a valid episode number");
      return;
    }

    setError(null);
    onSubmit(num);
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="number"
        placeholder="Enter episode number..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={styles.input}
      />

      <button disabled={loading} style={styles.button}>
        {loading ? "Loading..." : "Search"}
      </button>

      {error && <p style={styles.error}>{error}</p>}
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "24px",
  },
  input: {
    flex: 1,
    padding: "12px 14px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "1px solid #1f2933",
    background: "#020617",
    color: "#e5e7eb",
    outline: "none",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "1px solid #1f2933",
    background: "#111827",
    color: "#fff",
    fontWeight: 500,
    cursor: "pointer",
  },
  error: {
    color: "#f87171",
    fontSize: "14px",
  },
};
