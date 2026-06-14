import React, { memo } from "react";
import { type SkillNodeData } from "../types";
import { RARITIES } from "../constants";

export const Edges = memo(({ nodes }: { nodes: SkillNodeData[] }) => {
  const allEdges: { from: SkillNodeData; to: SkillNodeData; key: string }[] = [];
  
  nodes.forEach((node) => {
    node.parents.forEach((pid) => {
      const parent = nodes.find((n) => n.id === pid);
      if (!parent) return;
      allEdges.push({ from: parent, to: node, key: `${pid}-${node.id}` });
    });
  });

  return (
    <svg
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", overflow: "visible",
      }}
    >
      <defs>
        {Object.entries(RARITIES).map(([key, r]) => (
          <linearGradient key={key} id={`grad-${key}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={r.color} stopOpacity="0.7" />
            <stop offset="100%" stopColor={r.color} stopOpacity="0.2" />
          </linearGradient>
        ))}
      </defs>
      {allEdges.map(({ from, to, key }) => {
        const fx = from.x + 36, fy = from.y + 36;
        const tx = to.x + 36,   ty = to.y + 36;
        
        const dy = Math.abs(ty - fy) * 0.5;
        const controlX1 = fx;
        const controlY1 = fy + dy;
        const controlX2 = tx;
        const controlY2 = ty - dy;

        const rarity = RARITIES[to.rarity] || RARITIES.Common;
        return (
          <path
            key={key}
            d={`M${fx},${fy} C${controlX1},${controlY1} ${controlX2},${controlY2} ${tx},${ty}`}
            fill="none"
            stroke={rarity.color}
            strokeWidth="2"
            strokeOpacity="0.5"
            strokeDasharray="6 3"
          />
        );
      })}
    </svg>
  );
});

Edges.displayName = "Edges";