import { useState } from "react";
import { LEVELS, PREREQS } from "./data/levels";
import Header from "./components/Header";
import LevelSection from "./components/LevelSection";
import DetailPanel from "./components/DetailPanel";
import CardGrid from "./components/CardGrid";

export default function App() {
  const [completed, setCompleted] = useState<Set<string>>(
    new Set()
  );
  const [selected, setSelected] = useState<string | null>(null);

  const allNodes = LEVELS.flatMap((l) => l.nodes);

  const isUnlocked = (id: string): boolean => {
    const pre = PREREQS[id];
    return !pre || pre.every((p) => completed.has(p));
  };

  const toggleDone = (id: string) => {
    if (!isUnlocked(id)) return;
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelect = (id: string) => {
    setSelected((prev) => (prev === id ? null : id));
  };

  const selNode = selected ? allNodes.find((n) => n.id === selected) ?? null : null;
  const selLevel = selected
    ? LEVELS.find((l) => l.nodes.some((n) => n.id === selected)) ?? null
    : null;

  const isDetailOpen = !!selNode && !!selLevel;

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "sans-serif" }}>
      <div
        style={{
          width: isDetailOpen ? 350 : "100%",
          flex: isDetailOpen ? "0 0 auto" : 1,
          minWidth: isDetailOpen ? "350px" : "auto",
          padding: "1.5rem",
          borderRight: isDetailOpen ? "0.5px solid #e5e5e5" : "none",
          overflowY: "auto",
          transition: "all 0.35s ease",
        }}
      >
        <Header completed={completed.size} total={allNodes.length} />

        {isDetailOpen ? (
          LEVELS.map((level, i) => (
            <LevelSection
              key={i}
              level={level}
              completed={completed}
              selectedId={selected}
              isUnlocked={isUnlocked}
              onSelect={handleSelect}
            />
          ))
        ) : (
          <CardGrid
            levels={LEVELS}
            completed={completed}
            isUnlocked={isUnlocked}
            onSelect={handleSelect}
          />
        )}
      </div>

      {isDetailOpen && (
        <DetailPanel
          node={selNode}
          level={selLevel}
          isCompleted={completed.has(selNode.id)}
          onToggle={() => toggleDone(selNode.id)}
        />
      )}
    </div>
  );
}