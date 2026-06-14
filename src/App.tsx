import React, { useState, useRef, useCallback } from "react";
import type { SkillNodeData, FormState, DragRefData, RarityType, RarityConfig } from "./types";
import { DEFAULT_FORM, RARITIES } from "./constants";
import { uid } from "./utils";
import { Edges } from "./components/Edges";
import { SkillNode } from "./components/SkillNode";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const [nodes, setNodes] = useState<SkillNodeData[]>([
    {
      id: "n1", title: "Fire Spark", description: "Ignite a small flame to deal minor fire damage.",
      rarity: "Common", icon: "FaFire", parents: [], x: 320, y: 100,
    },
    {
      id: "n2", title: "Fireball", description: "Launch a blazing orb that explodes on impact.",
      rarity: "Rare", icon: "FaBolt", parents: ["n1"], x: 220, y: 250,
    },
    {
      id: "n3", title: "Dragon's Breath", description: "Unleash a torrent of mythical dragonfire.",
      rarity: "Legendary", icon: "FaDragon", parents: ["n2"], x: 320, y: 400,
    },
  ]);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const dragRef = useRef<DragRefData | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleAdd = () => {
    if (!form.title.trim()) return;
    const canvas = canvasRef.current;
    const rect = canvas?.getBoundingClientRect() || { width: 800, height: 600 };
    const x = 80 + Math.random() * (rect.width - 200);
    const y = 80 + Math.random() * (rect.height - 200);
    
    const newNode: SkillNodeData = { ...form, id: uid(), x, y };
    setNodes((prev) => [...prev, newNode]);
    setForm(DEFAULT_FORM);
  };

  const handleUpdate = () => {
    setNodes((prev) => prev.map((n) => n.id === editingId ? { ...n, ...form } : n));
    setEditingId(null);
    setForm(DEFAULT_FORM);
  };

  const handleDelete = () => {
    setNodes((prev) => prev
      .filter((n) => n.id !== editingId)
      .map((n) => ({ ...n, parents: n.parents.filter((p) => p !== editingId) }))
    );
    setEditingId(null);
    setForm(DEFAULT_FORM);
  };

  const handleNodeClick = useCallback((id: string) => {
    const node = nodes.find((n) => n.id === id);
    if (!node) return;
    setEditingId(id);
    setForm({ title: node.title, description: node.description, rarity: node.rarity, icon: node.icon, parents: node.parents });
  }, [nodes]);

  const handleDragStart = useCallback((e: React.MouseEvent<HTMLDivElement>, id: string) => {
    e.preventDefault();
    const node = nodes.find((n) => n.id === id);
    if (!node) return;

    dragRef.current = {
      id,
      startX: e.clientX - node.x,
      startY: e.clientY - node.y,
    };

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const { id, startX, startY } = dragRef.current;
      setNodes((prev) => prev.map((n) => n.id === id
        ? { ...n, x: ev.clientX - startX, y: ev.clientY - startY }
        : n
      ));
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [nodes]);

  return (
    <div style={{
      display: "flex", height: "100vh", width: "100vw",
      background: "#0a0814", fontFamily: "'Inter', sans-serif", overflow: "hidden",
    }}>
      <Sidebar
        nodes={nodes}
        form={form}
        setForm={setForm}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        editingId={editingId}
        setEditingId={setEditingId}
        onLoad={setNodes}
      />

      <div
        ref={canvasRef}
        style={{
          flex: 1, position: "relative", overflow: "hidden",
          background: "radial-gradient(ellipse at 50% 30%, #1a1030 0%, #0a0814 70%)",
        }}
        onClick={() => { setEditingId(null); setForm(DEFAULT_FORM); }}
      >
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.15 }}>
          <defs>
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#a855f7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        <Edges nodes={nodes} />

        {nodes.map((node) => (
          <SkillNode
            key={node.id}
            node={node}
            onDragStart={handleDragStart}
            onClick={handleNodeClick}
            isSelected={editingId === node.id}
          />
        ))}

        {nodes.length === 0 && (
          <div style={{
            position: "absolute", inset: 0, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", color: "#3b3060", pointerEvents: "none",
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>⬡</div>
            <div style={{ fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Add your first skill
            </div>
          </div>
        )}

        <div style={{
          position: "absolute", bottom: 20, right: 20, background: "#0f0c1acc",
          border: "1px solid #1e1b2e", borderRadius: 10, padding: "10px 14px", backdropFilter: "blur(8px)",
        }}>
          <div style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
            Rarity
          </div>
          {(Object.entries(RARITIES) as [RarityType, RarityConfig][]).map(([key, r]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <div style={{
                width: 10, height: 10, borderRadius: "50%",
                background: r.color, boxShadow: `0 0 6px ${r.color}`,
              }} />
              <span style={{ color: r.color, fontSize: 11, fontWeight: 500 }}>{r.label}</span>
            </div>
          ))}
        </div>

        <div style={{ position: "absolute", top: 16, right: 16, color: "#3b3060", fontSize: 11, letterSpacing: "0.06em" }}>
          Drag nodes · Click to edit
        </div>
      </div>
    </div>
  );
}