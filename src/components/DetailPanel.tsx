import type { Node, Level } from "../types";

interface DetailPanelProps {
  node: Node;
  level: Level;
  isCompleted: boolean;
  onToggle: () => void;
}

export default function DetailPanel({ node, level, isCompleted, onToggle }: DetailPanelProps) {
  const openInClaude = () => {
    window.open(`https://react.dev/learn`);
  };

  return (
    <div style={{
      flex: 1,
      padding: "1.5rem",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      overflowY: "auto",
      animation: "slideIn 0.25s ease",
    }}>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(18px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .code-block {
          background: #f5f5f5;
          border: 0.5px solid #e5e5e5;
          border-radius: 10px;
          padding: 14px 16px;
          font-family: monospace;
          font-size: 15px;
          line-height: 1.7;
          color: #222;
          overflow-x: auto;
          white-space: pre;
        }
      `}</style>

      {/* Başlık */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 36 }}>{node.icon}</span>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500 }}>{node.title}</div>
          <div style={{ fontSize: 12, color: level.color, marginTop: 2 }}>{level.label} seviyesi</div>
        </div>
      </div>

      {/* Özet */}
      <div style={{ background: level.light, borderRadius: 10, padding: "14px 16px" }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: level.dark, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.8px" }}>
          Özet
        </div>
        <div style={{ fontSize: 15, color: level.dark, lineHeight: 1.7 ,whiteSpace: "pre-line"}}>{node.desc}</div>
      </div>

      {/* Kod */}
      <div>
        <div style={{ fontSize: 12, fontWeight: 500, color: "#888", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.8px" }}>
          Kod örneği
        </div>
        <div className="code-block">{node.code}</div>
      </div>

      {/* Butonlar */}
      <div style={{ display: "flex", gap: 8, marginTop: "auto", paddingTop: 8 }}>
        <button
          onClick={onToggle}
          style={{
            background: isCompleted ? level.light : level.color,
            color: isCompleted ? level.dark : "#fff",
            border: `0.5px solid ${level.color}`,
            borderRadius: 8,
            padding: "9px 18px",
            fontSize: 13,
            cursor: "pointer",
            fontWeight: 500,
            transition: "all 0.2s",
          }}
        >
          {isCompleted ? "✓ Tamamlandı — geri al" : "Tamamlandı olarak işaretle"}
        </button>
        <button
          onClick={openInClaude}
          style={{
            background: "transparent",
            color: "#888",
            border: "0.5px solid #ddd",
            borderRadius: 8,
            padding: "9px 16px",
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          Daha fazla açıkla ↗
        </button>
      </div>
    </div>
  );
}