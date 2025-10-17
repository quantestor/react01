export default function EmployeeCard({ name, role, dept }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 16,
        margin: 8,
        width: 220,
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{name}</h3>
      <p>{role}</p>
      <small style={{ color: "#555" }}>{dept}</small>
    </div>
  );
}
