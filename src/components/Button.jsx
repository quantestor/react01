// src/components/Button.jsx

export default function Button({ label, onClick, type = "primary" }) {
  const styles = {
    base: {
      padding: "8px 16px",
      margin: "4px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "14px",
    },
    primary: {
      background: "#1976d2",
      color: "white",
    },
    secondary: {
      background: "#e0e0e0",
      color: "#333",
    },
  };

  const combinedStyle = {
    ...styles.base,
    ...(type === "primary" ? styles.primary : styles.secondary),
  };

  return (
    <button style={combinedStyle} onClick={onClick}>
      {label}
    </button>
  );
}
