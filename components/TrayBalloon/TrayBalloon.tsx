import React, { useEffect, useState } from "react";
import infoIcon from "../../assets/dialog/info.png";

// Il fumetto giallo della system tray di Windows XP ("Take a tour of Windows XP"),
// con la coda che punta alla prima icona della tray
interface TrayBalloonProps {
  title: string;
  children: React.ReactNode;
  onOpen: () => void;
  onClose: () => void;
}

const WIDTH = 330;

export default function TrayBalloon({ title, children, onOpen, onClose }: TrayBalloonProps) {
  const [anchor, setAnchor] = useState<{ x: number; y: number } | null>(null);
  const [closeHot, setCloseHot] = useState(false);

  useEffect(() => {
    const place = () => {
      const icon = document.querySelector('img[alt="Icon 1"]') as HTMLElement | null;
      const r = icon?.getBoundingClientRect();
      setAnchor(r ? { x: r.left + r.width / 2, y: r.top + 2 } : { x: window.innerWidth - 120, y: window.innerHeight - 30 });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  if (!anchor) return null;
  const width = Math.min(WIDTH, window.innerWidth - 16);
  const left = Math.max(8, Math.min(anchor.x + 34 - width, window.innerWidth - width - 8));
  const tailH = 18;
  const bottom = window.innerHeight - anchor.y + tailH;
  // coda: parte dal bordo inferiore del fumetto, un po' a sinistra dell'icona, e scende obliqua fino all'icona
  const tx = anchor.x - left;

  return (
    <div
      role="alert"
      onClick={onOpen}
      style={{
        position: "fixed",
        left,
        bottom,
        width,
        zIndex: 2000000,
        cursor: "default",
        fontFamily: "Tahoma, Verdana, sans-serif",
        fontSize: "11px",
        color: "#000",
        animation: "xpBalloonIn 0.25s ease-out",
        filter: "drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.3))",
      }}
    >
      <style>{`@keyframes xpBalloonIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <div
        style={{
          position: "relative",
          background: "#ffffe1",
          border: "1px solid #000",
          borderRadius: "7px",
          padding: "8px 26px 10px 10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 700, fontSize: "12px", marginBottom: "6px" }}>
          <img src={infoIcon.src} alt="" width={16} height={16} style={{ display: "block" }} />
          <span>{title}</span>
        </div>
        <div style={{ lineHeight: "1.3" }}>{children}</div>
        <div
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          onMouseEnter={() => setCloseHot(true)}
          onMouseLeave={() => setCloseHot(false)}
          style={{
            position: "absolute",
            top: "6px",
            right: "6px",
            width: "14px",
            height: "14px",
            boxSizing: "border-box",
            border: `1px solid ${closeHot ? "#c46c4a" : "#aca899"}`,
            borderRadius: "2px",
            background: closeHot ? "linear-gradient(#ffeee2, #f9b49b)" : "linear-gradient(#ffffff, #ece9d8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
            <path d="M1 1L7 7M7 1L1 7" stroke={closeHot ? "#a33" : "#8c8a7e"} strokeWidth="1.6" />
          </svg>
        </div>
      </div>
      {/* coda del fumetto */}
      <svg
        width={width}
        height={tailH + 1}
        style={{ position: "absolute", left: 0, top: "calc(100% - 1px)", overflow: "visible" }}
        aria-hidden="true"
      >
        <path d={`M${tx - 22} 0 L${tx} ${tailH} L${tx - 6} 0`} fill="#ffffe1" stroke="#000" strokeWidth="1" />
        <rect x={tx - 21.5} y={-1} width={15} height={1.5} fill="#ffffe1" />
      </svg>
    </div>
  );
}
