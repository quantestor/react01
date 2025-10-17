import { useState } from "react";
import { employees } from "./data/employees";
import EmployeeCard from "./components/EmployeeCard";
import Clock from "./components/Clock";

export default function App() {
  const [query, setQuery] = useState("");

  // Derived state: filter employees based on search
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif", textAlign: "center" }}>
      <img
        src="/ganitham-logo.png"
        alt="Ganitham Logo"
        style={{ width: 120, marginBottom: 20 }}
      />

      <h1>Employee Directory</h1>

      {/* Controlled input */}
      <input
        type="text"
        placeholder="Search employee..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{
          padding: "8px 12px",
          borderRadius: 4,
          border: "1px solid #ccc",
          marginBottom: 20,
          width: 250,
        }}
      />

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {filtered.length ? (
          filtered.map(emp => (
            <EmployeeCard key={emp.id} {...emp} />
          ))
        ) : (
          <p>No employees found.</p>
        )}
      </div>
      <div>
        <h1>React useEffect Demo</h1>

      <Clock />
    
      </div>
    </div>
  );
}
