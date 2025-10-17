// src/components/Card.jsx

export default function Card({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        margin: "12px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        width: "300px",
      }}
    >
      {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
