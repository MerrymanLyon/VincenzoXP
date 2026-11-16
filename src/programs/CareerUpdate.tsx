import React from "react";

// "Windows Update" della carriera: la patch che chiude la storia della finestra CVE
interface CareerUpdateProps {
  onClose: () => void;
}

const row = (ok: boolean, label: React.ReactNode, detail: string) => (
  <div style={{ display: "flex", gap: "8px", alignItems: "flex-start", marginBottom: "6px" }}>
    <span
      style={{
        width: "14px",
        height: "14px",
        flexShrink: 0,
        borderRadius: "2px",
        background: ok ? "linear-gradient(#5fd35f, #2a9d2a)" : "linear-gradient(#f07a6a, #c8342a)",
        color: "#fff",
        fontSize: "10px",
        fontWeight: 700,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "1px",
      }}
    >
      {ok ? "✓" : "✕"}
    </span>
    <div>
      <div style={{ fontWeight: 700 }}>{label}</div>
      <div style={{ color: "#555" }}>{detail}</div>
    </div>
  </div>
);

export default function CareerUpdate({ onClose }: CareerUpdateProps) {
  return (
    <div style={{ fontSize: "12px", fontFamily: "Tahoma, sans-serif", color: "#000", background: "#fff" }}>
      {/* testata bianca con il logo, come la pagina di Windows Update */}
      <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid #d6d3c2", background: "linear-gradient(#ffffff, #f4f3ee)" }}>
        <img src="/quo/quointelligence-logo.png" alt="QuoIntelligence" style={{ height: "34px", width: "auto", display: "block" }} />
      </div>

      <div style={{ padding: "12px 16px 14px" }}>
        <strong style={{ fontSize: "13px", color: "#003399" }}>Your career has been updated.</strong>
        <p style={{ margin: "4px 0 10px", lineHeight: 1.4 }}>
          The patch announced by the CVE-AEZAKMI alert has been installed successfully.
        </p>

        {/* barra di avanzamento XP, completa */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
          <div
            style={{
              flex: 1,
              height: "14px",
              border: "1px solid #686868",
              borderRadius: "3px",
              padding: "1px",
              background: "#fff",
              display: "flex",
              gap: "2px",
              overflow: "hidden",
            }}
          >
            {Array.from({ length: 30 }).map((_, i) => (
              <span key={i} style={{ flex: 1, background: "linear-gradient(#acedad, #2bd02b 50%, #acedad)" }} />
            ))}
          </div>
          <span>100%</span>
        </div>

        <div style={{ fontWeight: 700, marginBottom: "6px" }}>Installed updates:</div>
        <div style={{ border: "1px solid #7f9db9", padding: "8px 10px 2px", marginBottom: "14px", lineHeight: 1.35 }}>
          {row(true, "KB2026-PMM: Senior Product Marketing Manager", "Installed at QuoIntelligence")}
          {row(true, "CVE-AEZAKMI security patch", "New professional brand is now live")}
          {row(false, "Open to opportunities", "Removed: no longer needed")}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", flexWrap: "wrap" }}>
          <button
            className="xp-button err-btn"
            style={{ padding: "4px 10px" }}
            onClick={() => window.open("https://quointelligence.eu/", "_blank", "noreferrer")}
          >
            Visit QuoIntelligence
          </button>
          <button className="xp-button err-btn" style={{ fontWeight: "bold", padding: "4px 18px" }} onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
