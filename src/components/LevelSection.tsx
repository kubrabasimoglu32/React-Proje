import type { Level } from "../types";
import NodeCard from "./NodeCard";

interface LevelSectionProps {
  level: Level;
  completed: Set<string>;
  selectedId: string | null;
  isUnlocked: (id: string) => boolean;
  onSelect: (id: string) => void;
}

export default function LevelSection({ level, completed, selectedId, isUnlocked, onSelect }: LevelSectionProps) {
  return (
    <div style={{ marginBottom: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: level.color }} />
        <span style={{ fontSize: 11, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "1px" }}>
          {level.label}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {level.nodes.map(node => (
          <NodeCard
            key={node.id}
            node={node}
            level={level}
            isSelected={selectedId === node.id}
            isCompleted={completed.has(node.id)}
            isUnlocked={isUnlocked(node.id)}
            onClick={() => isUnlocked(node.id) && onSelect(node.id)}
          />
        ))}
      </div>
    </div>
  );
}