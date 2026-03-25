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
    background: "#ffe6e6",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
};
