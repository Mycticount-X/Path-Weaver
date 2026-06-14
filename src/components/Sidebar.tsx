import React from "react";
import type { SkillNodeData, FormState, RarityType, IconName } from "../types";
import { RARITIES, ICONS, DEFAULT_FORM } from "../constants";
import { Input, Label, btnStyle, inputStyle } from "./UI";

interface SidebarProps {
  nodes: SkillNodeData[];
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  onAdd: () => void;
  onUpdate: () => void;
  onDelete: () => void;
  editingId: string | null;
  setEditingId: React.Dispatch<React.SetStateAction<string | null>>;
  onLoad: (data: SkillNodeData[]) => void;
}

export function Sidebar({ nodes, form, setForm, onAdd, onUpdate, onDelete, editingId, setEditingId, onLoad }: SidebarProps) {
  const isEditing = editingId !== null;

  return (
    <div className="no-scrollbar" style={{
      width: 300,
      background: "linear-gradient(180deg, #100d1f 0%, #0d0b1a 100%)",
      borderRight: "1px solid #2a2040",
      display: "flex", flexDirection: "column",
      fontFamily: "'Inter', sans-serif",
      overflowY: "auto",
      flexShrink: 0,
    }}>
      <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid #1e1b2e" }}>
        <div style={{
          fontSize: 18, fontWeight: 800, color: "#e9d5ff",
          letterSpacing: "0.06em", textTransform: "uppercase",
          textShadow: "0 0 20px #a855f7",
        }}>
          ⬡ Skill Tree Maker
        </div>
        <div style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>
          {nodes.length} skill{nodes.length !== 1 ? "s" : ""} added
        </div>
      </div>

      <div style={{ padding: "16px 20px", flex: 1 }}>
        <Label>Skill Title</Label>
        <Input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="e.g. Fireball Mastery"
        />

        <Label>Description</Label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Describe the skill..."
          rows={3}
          style={{
            ...inputStyle,
            resize: "none",
            overflow: "hidden",
            fontFamily: "inherit",
          }}
        />

        <Label>Rarity</Label>
        <select
          value={form.rarity}
          onChange={(e) => setForm({ ...form, rarity: e.target.value as RarityType })}
          style={{ ...inputStyle, color: RARITIES[form.rarity]?.color }}
        >
          {(Object.keys(RARITIES) as RarityType[]).map((r) => (
            <option key={r} value={r} style={{ color: RARITIES[r].color, background: "#100d1f" }}>
              {r}
            </option>
          ))}
        </select>

        <Label>Icon</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, marginBottom: 14 }}>
          {(Object.entries(ICONS) as [IconName, React.ElementType][]).map(([name, Ic]) => (
            <button
              key={name}
              title={name}
              onClick={() => setForm({ ...form, icon: name })}
              style={{
                background: form.icon === name ? `${RARITIES[form.rarity].color}33` : "#1a1530",
                border: `1.5px solid ${form.icon === name ? RARITIES[form.rarity].color : "#2a2040"}`,
                borderRadius: 8,
                padding: "6px 0",
                cursor: "pointer",
                color: form.icon === name ? RARITIES[form.rarity].color : "#6b7280",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15,
                transition: "all 0.15s",
              }}
            >
              <Ic />
            </button>
          ))}
        </div>

        <Label>Parent Nodes (multi-select)</Label>
        <div className="no-scrollbar" style={{
          background: "#0d0b1a", border: "1px solid #2a2040", borderRadius: 8,
          maxHeight: 130, overflowY: "auto", marginBottom: 16,
        }}>
          {nodes.filter((n) => n.id !== editingId).length === 0 ? (
            <div style={{ padding: "10px 12px", color: "#4b5563", fontSize: 12 }}>
              No skills yet
            </div>
          ) : (
            nodes.filter((n) => n.id !== editingId).map((n) => {
              const r = RARITIES[n.rarity];
              const checked = form.parents.includes(n.id);
              return (
                <label
                  key={n.id}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "7px 12px", cursor: "pointer",
                    background: checked ? `${r.color}18` : "transparent",
                    borderBottom: "1px solid #1a1530",
                    transition: "background 0.1s",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const next = checked
                        ? form.parents.filter((p) => p !== n.id)
                        : [...form.parents, n.id];
                      setForm({ ...form, parents: next });
                    }}
                    style={{ accentColor: r.color }}
                  />
                  <span style={{ color: r.color, fontSize: 12 }}>{n.title || "Untitled"}</span>
                  <span style={{ color: "#4b5563", fontSize: 10, marginLeft: "auto" }}>{n.rarity}</span>
                </label>
              );
            })
          )}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {isEditing ? (
            <>
              <button onClick={onUpdate} style={btnStyle("#a855f7")}>Update</button>
              <button onClick={onDelete} style={btnStyle("#ef4444")}>Delete</button>
              <button
                onClick={() => { setEditingId(null); setForm(DEFAULT_FORM); }}
                style={btnStyle("#374151")}
              >Cancel</button>
            </>
          ) : (
            <button onClick={onAdd} style={{ ...btnStyle("#a855f7"), flex: 1 }}>
              + Add Skill
            </button>
          )}
        </div>
      </div>

      <div style={{ padding: "0 20px 20px" }}>
        <div style={{ borderTop: "1px solid #1e1b2e", paddingTop: 14 }}>
          <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Export / Import
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => {
                const json = JSON.stringify(nodes, null, 2);
                const blob = new Blob([json], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url; a.download = "skill-tree.json"; a.click();
                URL.revokeObjectURL(url);
              }}
              style={btnStyle("#22c55e")}
            >↓ JSON</button>
            <label style={{ ...btnStyle("#3b82f6"), cursor: "pointer" }}>
              ↑ Load
              <input
                type="file"
                accept=".json"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    try {
                      const result = ev.target?.result as string;
                      const data = JSON.parse(result);
                      if (Array.isArray(data)) {
                        onLoad(data as SkillNodeData[]);
                      }
                    } catch { alert("Invalid JSON file"); }
                  };
                  reader.readAsText(file);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}