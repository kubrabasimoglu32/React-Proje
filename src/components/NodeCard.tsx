import type { Node, Level } from "../types";

interface NodeCardProps {
  node: Node;
  level: Level;
  isSelected: boolean;
  isCompleted: boolean;
  isUnlocked: boolean;
  onClick: () => void;
}

export default function NodeCard({ node, level, isSelected, isCompleted, isUnlocked, onClick }: NodeCardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        background: isSelected ? level.light : isCompleted ? level.light + "99" : "#fff",
        border: `${isSelected ? "2px" : "0.5px"} solid ${isSelected ? level.color : isCompleted ? level.color + "60" : "#e5e5e5"}`,
        borderRadius: 10,
        padding: "10px 12px",
        cursor: isUnlocked ? "pointer" : "default",
        opacity: isUnlocked ? 1 : 0.4,
        display: "flex",
        alignItems: "center",
        gap: 10,
        transition: "all 0.2s",
      }}
    >
      <span style={{ fontSize: 20 }}>{node.icon}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: isCompleted ? level.dark : "#111", flex: 1 }}>
        {node.title}
      </span>
      {isCompleted && <span style={{ fontSize: 11, color: level.color }}>✓</span>}
      {!isUnlocked && <span style={{ fontSize: 12 }}>🔒</span>}
    </div>
  );
}