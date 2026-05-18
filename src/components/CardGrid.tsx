import type { Level } from "../types";

interface CardGridProps {
  levels: Level[];
  completed: Set<string>;
  isUnlocked: (id: string) => boolean;
  onSelect: (id: string) => void;
}

export default function CardGrid({ levels, completed, isUnlocked, onSelect }: CardGridProps) {
  const allTopics = levels.flatMap(level =>
    level.nodes.map(node => ({
      ...node,
      levelLabel: level.label,
    }))
  );

  const getSoftColor = (levelLabel: string, isCompleted: boolean, isLocked: boolean) => {
    if (isCompleted) return "#dcfce7";
    if (isLocked) return "#f1f5f9";
    switch (levelLabel) {
      case "Temel": return "#dcfce7";
      case "State & Olay": return "#e0e7ff";
      case "Hooks": return "#ffedd5";
      case "İleri Seviye": return "#fee2e2";
      default: return "#f8fafc";
    }
  };

  const getTextColor = (levelLabel: string, isCompleted: boolean, isLocked: boolean) => {
    if (isCompleted) return "#166534";
    if (isLocked) return "#94a3b8";
    switch (levelLabel) {
      case "Temel": return "#166534";
      case "State & Olay": return "#3730a3";
      case "Hooks": return "#9a3412";
      case "İleri Seviye": return "#991b1b";
      default: return "#334155";
    }
  };

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
      gap: "1rem",
      marginTop: "1.5rem",
    }}>
      {allTopics.map(topic => {
        const isLocked = !isUnlocked(topic.id);
        const isCompleted = completed.has(topic.id);
        const bgColor = getSoftColor(topic.levelLabel, isCompleted, isLocked);
        const textColor = getTextColor(topic.levelLabel, isCompleted, isLocked);

        return (
          <div
            key={topic.id}
            onClick={() => !isLocked && onSelect(topic.id)}
            style={{
              background: bgColor,
              borderRadius: "20px",
              padding: "1.25rem",
              cursor: isLocked ? "not-allowed" : "pointer",
              opacity: isLocked ? 0.5 : 1,
              transition: "all 0.25s ease",
              border: "none",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>{topic.icon}</div>
            <div style={{ fontSize: "1rem", fontWeight: 600, color: textColor }}>{topic.title}</div>
            <div style={{ fontSize: "0.7rem", color: textColor, opacity: 0.7 }}>{topic.levelLabel}</div>
            <div style={{ fontSize: "0.7rem", color: textColor, marginTop: "0.25rem" }}>
              {isCompleted && "✓ Tamamlandı"}
              {isLocked && "🔒 Kilitli"}
              {!isCompleted && !isLocked && "⚡ Tıkla başla"}
            </div>
          </div>
        );
      })}
    </div>
  );
}