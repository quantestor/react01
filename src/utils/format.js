// src/utils/format.js

// Capitalize first letter of a word or sentence
export function capitalize(text = "") {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Convert "Engineering" -> "ENG"
export function shortDept(dept = "") {
  return dept.slice(0, 3).toUpperCase();
}

// Make a URL-safe slug: "Ravi Menon" -> "ravi-menon"
export function slugify(text = "") {
  return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "")
    .replace(/\-+/g, "-");
}

// Format a number as INR (₹) without decimals by default
export function toINR(value, options = { maximumFractionDigits: 0 }) {
  if (value == null || isNaN(Number(value))) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    ...options,
  }).format(value);
}
