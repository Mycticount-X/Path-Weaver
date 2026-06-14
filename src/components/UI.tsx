import React from "react";

export const inputStyle: React.CSSProperties = {
  width: "100%", background: "#0d0b1a", border: "1px solid #2a2040",
  borderRadius: 8, color: "#e9d5ff", padding: "8px 10px",
  fontSize: 13, marginBottom: 12, outline: "none", boxSizing: "border-box", fontFamily: "inherit",
};

export function Input({ value, onChange, placeholder }: { value: string, onChange: React.ChangeEventHandler<HTMLInputElement>, placeholder?: string }) {
  return <input value={value} onChange={onChange} placeholder={placeholder} style={inputStyle} />;
}

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 11, color: "#8b5cf6", marginBottom: 5,
      textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600,
    }}>
      {children}
    </div>
  );
}

export function btnStyle(color: string): React.CSSProperties {
  return {
    background: `${color}22`, border: `1.5px solid ${color}`, borderRadius: 8,
    color: color, padding: "8px 14px", cursor: "pointer", fontSize: 12,
    fontWeight: 600, fontFamily: "inherit", letterSpacing: "0.04em",
    transition: "background 0.15s", display: "flex", alignItems: "center", gap: 4,
  };
}