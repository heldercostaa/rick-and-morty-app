import type { ApiError } from "../types/character";

export function ErrorMessage({ error }: { error: ApiError }) {
  return (
    <div style={styles.container}>
      <h3>{error.message}</h3>

      {error.errors && (
        <ul>
          {error.errors.map((e, i) => (
            <li key={i}>
              {e.field}: {e.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    background: "#7f1d1d",
    color: "#fee2e2",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "20px",
    border: "1px solid #991b1b",
  },
};
