import React, { useState, memo } from "react";
import { type SkillNodeData } from "../types";
import { ICONS, RARITIES } from "../constants";

interface SkillNodeProps {
  node: SkillNodeData;
  onDragStart: (e: React.MouseEvent<HTMLDivElement>, id: string) => void;
  onClick: (id: string) => void;
  isSelected: boolean;
}

export const SkillNode = memo(({ node, onDragStart, onClick, isSelected }: SkillNodeProps) => {
  const [hovered, setHovered] = useState(false);
  const rarity = RARITIES[node.rarity] || RARITIES.Common;
  const IconComp = ICONS[node.icon] || ICONS.FaStar;

  return (
    <div
      style={{
        position: "absolute",
        left: node.x,
        top: node.y,
        width: 72,
        height: 72,
        cursor: "grab",
        userSelect: "none",
        pointerEvents: "auto",
        zIndex: hovered ? 50 : 10,
      }}
      onMouseDown={(e) => onDragStart(e, node.id)}
      onClick={(e) => { e.stopPropagation(); onClick(node.id); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          position: "absolute", inset: -4,
          borderRadius: "50%",
          boxShadow: `0 0 ${hovered ? 24 : 10}px ${rarity.color}, 0 0 ${hovered ? 48 : 20}px ${rarity.glow}`,
          border: `2.5px solid ${rarity.color}`,
          transition: "box-shadow 0.25s",
          background: isSelected ? `${rarity.color}22` : "transparent",
        }}
      />
      <div
        style={{
          width: "100%", height: "100%",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #1e1b2e 60%, #2a2040)",
          border: `3px solid ${rarity.color}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: rarity.color,
          fontSize: 26,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <IconComp />
        {(node.rarity === "Legendary" || node.rarity === "Mythic") && (
          <div style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background: `radial-gradient(circle at 30% 30%, ${rarity.color}33, transparent 70%)`,
            pointerEvents: "none",
          }} />
        )}
      </div>

      {hovered && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 12px)",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#0f0c1a",
            border: `1.5px solid ${rarity.color}`,
            borderRadius: 10,
            padding: "10px 14px",
            minWidth: 160,
            maxWidth: 220,
            boxShadow: `0 4px 24px ${rarity.glow}, 0 2px 8px #000a`,
            zIndex: 100,
            pointerEvents: "none",
          }}
        >
          <div style={{ color: rarity.color, fontWeight: 700, fontSize: 13, letterSpacing: "0.05em" }}>
            {node.title || "Untitled"}
          </div>
          <div style={{
            color: rarity.color, fontSize: 10, fontWeight: 500,
            textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, opacity: 0.8,
          }}>
            ◆ {rarity.label}
          </div>
          {node.description && (
            <div style={{ color: "#c4b5fd", fontSize: 11, lineHeight: 1.5 }}>
              {node.description}
            </div>
          )}
        </div>
      )}

      <div style={{
        position: "absolute",
        top: "calc(100% + 6px)",
        left: "50%",
        transform: "translateX(-50%)",
        whiteSpace: "nowrap",
        fontSize: 10,
        color: rarity.color,
        fontWeight: 600,
        textShadow: `0 0 8px ${rarity.color}`,
        letterSpacing: "0.05em",
        pointerEvents: "none",
      }}>
        {node.title}
      </div>
    </div>
  );
});

SkillNode.displayName = "SkillNode";