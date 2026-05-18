interface HeaderProps {
  completed: number;
  total: number;
}

export default function Header({ completed, total }: HeaderProps) {
  const pct = Math.round((completed / total) * 100);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
      <div>
        <div style={{ fontSize: 15, fontWeight: 500 }}>Yolculuk Haritası</div>
        <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{completed}/{total} tamamlandı</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 80, height: 5, background: "#eee", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: "#1D9E75", borderRadius: 99, transition: "width 0.4s ease" }} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 500, color: "#888" }}>{pct}%</span>
      </div>
    </div>
  );
}