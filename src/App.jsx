import React, { useEffect, useMemo, useState } from "react";

export default function ValentineLoveMeter() {
  const [mode, setMode] = useState("ask"); // ask | unsure | yes
  const [meter, setMeter] = useState(35);
  const [selected, setSelected] = useState({});
  const [toast, setToast] = useState("");

  const personName = "You"; // <- customize
  const fromName = "Me"; // <- customize
  const accent = "#ff3d6e";

  const prompts = useMemo(
    () => [
      {
        id: "laugh",
        label: "You make me laugh for real",
        boost: 18,
        emoji: "😂",
      },
      { id: "safe", label: "You feel like home", boost: 20, emoji: "🏡" },
      { id: "cute", label: "You’re dangerously cute", boost: 16, emoji: "🧸" },
      { id: "vibe", label: "Our vibe is elite", boost: 14, emoji: "✨" },
      { id: "food", label: "We’d eat GOOD together", boost: 12, emoji: "🍓" },
      { id: "memes", label: "We’d share top-tier memes", boost: 10, emoji: "📱" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      { title: "Zero awkwardness", body: "We can be silly and it still feels natural.", emoji: "😌" },
      { title: "Snacks are guaranteed", body: "I come with dessert and a cozy playlist.", emoji: "🍫" },
      { title: "Soft vibes only", body: "No stress, just cute moments and good company.", emoji: "🫶" },
      { title: "Photogenic date", body: "We’ll get at least one cute pic. Minimum.", emoji: "📸" },
      { title: "I will hype you up", body: "Unapologetically. Loudly. Consistently.", emoji: "📣" },
    ],
    []
  );

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1600);
    return () => clearTimeout(t);
  }, [toast]);

  const togglePrompt = (p) => {
    setSelected((prev) => {
      const next = { ...prev };
      const already = !!next[p.id];
      if (already) {
        delete next[p.id];
        setMeter((m) => Math.max(0, m - p.boost));
        setToast(`-${p.boost}% (still cute though)`);
      } else {
        next[p.id] = true;
        setMeter((m) => Math.min(100, m + p.boost));
        setToast(`+${p.boost}% 💖`);
      }
      return next;
    });
  };

  const unlocked = meter >= 100;

  return (
    <div style={styles.page}>
      <style>{css(accent)}</style>

      {/* floating hearts */}
      <div aria-hidden="true" style={styles.heartsBg}>
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="float"
            style={{
              left: `${(i * 7 + 10) % 95}%`,
              animationDelay: `${(i % 7) * 0.35}s`,
              fontSize: `${14 + (i % 5) * 6}px`,
              opacity: 0.25 + (i % 4) * 0.12,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div style={styles.card}>
        <div style={styles.topRow}>
          <div style={styles.pill}>💌 Valentine Proposal</div>
          <div style={styles.small}>{fromName} → {personName}</div>
        </div>

        {mode !== "yes" && (
          <>
            <h1 style={styles.h1}>Let’s see if the universe approves…</h1>
            <p style={styles.sub}>
              Build the Love Meter by selecting the most accurate statements. When it hits <b>100%</b>, you’ll unlock a very important question 👀
            </p>

            <div style={styles.meterWrap}>
              <div style={styles.meterTop}>
                <div style={styles.meterLabel}>Love Meter</div>
                <div style={styles.meterPct}>{meter}%</div>
              </div>
              <div style={styles.track}>
                <div
                  style={{
                    ...styles.fill,
                    width: `${meter}%`,
                    filter: `drop-shadow(0 10px 16px rgba(255, 61, 110, ${0.10 + meter / 500}))`,
                  }}
                />
              </div>
              <div style={styles.meterHint}>
                {unlocked ? "Unlocked 🔓" : "Locked 🔒 (needs 100%)"}
              </div>
            </div>

            <div style={styles.grid}>
              {prompts.map((p) => {
                const on = !!selected[p.id];
                return (
                  <button
                    key={p.id}
                    onClick={() => togglePrompt(p)}
                    style={{
                      ...styles.choice,
                      borderColor: on ? `${accent}55` : "rgba(0,0,0,0.10)",
                      background: on ? "rgba(255, 61, 110, 0.10)" : "rgba(255,255,255,0.75)",
                      transform: on ? "translateY(-2px)" : "translateY(0)",
                    }}
                  >
                    <span style={styles.choiceEmoji}>{p.emoji}</span>
                    <span style={styles.choiceText}>{p.label}</span>
                    <span style={styles.choiceBoost}>{on ? "✓" : `+${p.boost}%`}</span>
                  </button>
                );
              })}
            </div>

            <div style={styles.actions}>
              <button
                onClick={() => {
                  if (!unlocked) {
                    setMode("unsure");
                    setToast("Okay okay… let me convince you 😌");
                  } else {
                    setMode("yes");
                  }
                }}
                style={{
                  ...styles.primary,
                  opacity: unlocked ? 1 : 0.92,
                }}
              >
                {unlocked ? "Will you be my Valentine? 💘" : "Not sure 🤔"}
              </button>

              <button
                onClick={() => {
                  setSelected({});
                  setMeter(35);
                  setIdx(0);
                  setMode("ask");
                  setToast("Reset ✨");
                }}
                style={styles.secondary}
              >
                Reset
              </button>
            </div>
          </>
        )}

        {mode === "unsure" && (
          <div style={styles.unsureWrap}>
            <h2 style={styles.h2}>Convince-me carousel</h2>
            <p style={styles.sub2}>
              Fine. Here are a few objectively valid reasons:
            </p>

            <div style={styles.reasonCard}>
              <div style={styles.reasonEmoji}>{reasons[idx].emoji}</div>
              <div>
                <div style={styles.reasonTitle}>{reasons[idx].title}</div>
                <div style={styles.reasonBody}>{reasons[idx].body}</div>
              </div>
            </div>

            <div style={styles.navRow}>
              <button
                onClick={() => setIdx((i) => (i - 1 + reasons.length) % reasons.length)}
                style={styles.navBtn}
              >
                ←
              </button>
              <div style={styles.dots}>
                {reasons.map((_, i) => (
                  <span
                    key={i}
                    style={{
                      ...styles.dot,
                      opacity: i === idx ? 1 : 0.35,
                      transform: i === idx ? "scale(1.2)" : "scale(1)",
                    }}
                  />
                ))}
              </div>
              <button
                onClick={() => setIdx((i) => (i + 1) % reasons.length)}
                style={styles.navBtn}
              >
                →
              </button>
            </div>

            <div style={styles.actions}>
              <button onClick={() => setMode("ask")} style={styles.secondary}>
                Okay go back
              </button>
              <button
                onClick={() => {
                  setMeter(100);
                  setMode("ask");
                  setToast("Love Meter: 100% 😌💖");
                }}
                style={styles.primary}
              >
                I’m convinced 😳
              </button>
            </div>
          </div>
        )}

        {mode === "yes" && (
          <YesScreen accent={accent} fromName={fromName} personName={personName} />
        )}

        {!!toast && <div style={styles.toast}>{toast}</div>}
      </div>
    </div>
  );
}

function YesScreen({ accent, fromName, personName }) {
  return (
    <div style={{ textAlign: "center", paddingTop: 6, position: "relative" }}>
      <div className="burst" aria-hidden="true">
        {Array.from({ length: 26 }).map((_, i) => (
          <span key={i} className="burst-item">
            {["💗", "✨", "💞", "🌸", "💘"][i % 5]}
          </span>
        ))}
      </div>

      <div style={yesStyles.big}>💖</div>
      <h1 style={yesStyles.h1}>YAY {personName}!!</h1>
      <p style={yesStyles.sub}>
        Officially announcing: <b>{fromName}</b> + <b>{personName}</b> = Valentine date 🥰
      </p>

      <div style={yesStyles.ticket}>
        <div style={yesStyles.ticketTop}>
          <div style={yesStyles.ticketTitle}>VALENTINE TICKET</div>
          <div style={yesStyles.ticketStamp} aria-hidden="true">APPROVED</div>
        </div>
        <div style={yesStyles.ticketBody}>
          <div style={yesStyles.row}>
            <span style={yesStyles.k}>Date</span>
            <span style={yesStyles.v}>Feb 14</span>
          </div>
          <div style={yesStyles.row}>
            <span style={yesStyles.k}>Activity</span>
            <span style={yesStyles.v}>You choose 😌</span>
          </div>
          <div style={yesStyles.row}>
            <span style={yesStyles.k}>Dress code</span>
            <span style={yesStyles.v}>Cute (mandatory)</span>
          </div>
        </div>

        <button
          onClick={() => alert("Claimed ✅ Now text me: movie or dinner? 😄")}
          style={{ ...yesStyles.claim, background: accent }}
        >
          Claim your date 💌
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 18,
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
    background:
      "radial-gradient(1100px 600px at 15% 10%, rgba(255,61,110,0.20), transparent 60%), radial-gradient(900px 520px at 85% 30%, rgba(255, 180, 200, 0.28), transparent 60%), linear-gradient(135deg, #fff5f7, #fff)",
    overflow: "hidden",
  },
  heartsBg: { position: "fixed", inset: 0, pointerEvents: "none" },

  card: {
    width: "min(820px, 94vw)",
    background: "rgba(255,255,255,0.84)",
    border: "1px solid rgba(255, 61, 110, 0.18)",
    borderRadius: 28,
    boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
    padding: "26px 22px",
    position: "relative",
    overflow: "hidden",
    backdropFilter: "blur(8px)",
  },
  topRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 },
  pill: {
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(255,61,110,0.10)",
    border: "1px solid rgba(255,61,110,0.22)",
    color: "rgba(122, 10, 40, 0.95)",
    fontWeight: 800,
    fontSize: 13,
  },
  small: { color: "rgba(0,0,0,0.55)", fontWeight: 700, fontSize: 13 },

  h1: { margin: "14px 0 0", fontSize: 34, letterSpacing: -0.6, color: "#1b0b10" },
  sub: { margin: "10px 0 0", color: "rgba(0,0,0,0.65)", lineHeight: 1.55, fontSize: 15 },

  meterWrap: {
    marginTop: 16,
    padding: 14,
    borderRadius: 20,
    background: "rgba(255,255,255,0.70)",
    border: "1px solid rgba(0,0,0,0.08)",
  },
  meterTop: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  meterLabel: { fontWeight: 900, color: "rgba(0,0,0,0.70)", fontSize: 13, letterSpacing: 0.6, textTransform: "uppercase" },
  meterPct: { fontWeight: 900, fontSize: 16, color: "rgba(0,0,0,0.78)" },
  track: {
    marginTop: 10,
    height: 14,
    borderRadius: 999,
    background: "rgba(0,0,0,0.06)",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 999,
    background: "linear-gradient(90deg, rgba(255,61,110,1), rgba(255,160,190,1))",
    transition: "width 220ms ease",
  },
  meterHint: { marginTop: 10, fontSize: 13, color: "rgba(0,0,0,0.58)", fontWeight: 700 },

  grid: {
    marginTop: 14,
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 10,
  },
  choice: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    borderRadius: 18,
    padding: "12px 12px",
    border: "1px solid rgba(0,0,0,0.10)",
    cursor: "pointer",
    transition: "transform 120ms ease, background 120ms ease, border-color 120ms ease",
    textAlign: "left",
  },
  choiceEmoji: { fontSize: 20 },
  choiceText: { fontWeight: 850, color: "rgba(0,0,0,0.78)", fontSize: 14, flex: 1 },
  choiceBoost: { fontWeight: 900, color: "rgba(0,0,0,0.55)", fontSize: 13 },

  actions: { marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" },
  primary: {
    padding: "12px 16px",
    borderRadius: 999,
    border: "none",
    background: "#ff3d6e",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
    boxShadow: "0 14px 30px rgba(255,61,110,0.24)",
  },
  secondary: {
    padding: "12px 16px",
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.12)",
    background: "rgba(255,255,255,0.75)",
    color: "rgba(0,0,0,0.78)",
    fontWeight: 900,
    cursor: "pointer",
  },

  unsureWrap: { marginTop: 14 },
  h2: { margin: 0, fontSize: 22, letterSpacing: -0.2, color: "#1b0b10" },
  sub2: { margin: "8px 0 0", color: "rgba(0,0,0,0.65)", lineHeight: 1.55, fontSize: 15 },

  reasonCard: {
    marginTop: 14,
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
    padding: 14,
    borderRadius: 20,
    background: "rgba(255, 61, 110, 0.08)",
    border: "1px solid rgba(255,61,110,0.20)",
  },
  reasonEmoji: { fontSize: 26 },
  reasonTitle: { fontWeight: 950, color: "rgba(0,0,0,0.78)", fontSize: 15 },
  reasonBody: { marginTop: 6, color: "rgba(0,0,0,0.65)", lineHeight: 1.5, fontWeight: 650, fontSize: 14 },

  navRow: { marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 },
  navBtn: {
    width: 40, height: 40, borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.12)",
    background: "rgba(255,255,255,0.8)",
    cursor: "pointer",
    fontWeight: 900,
  },
  dots: { display: "flex", gap: 8, alignItems: "center" },
  dot: { width: 8, height: 8, borderRadius: 999, background: "rgba(255,61,110,0.85)" },

  toast: {
    position: "absolute",
    right: 16,
    top: 16,
    padding: "10px 12px",
    borderRadius: 14,
    background: "rgba(0,0,0,0.78)",
    color: "white",
    fontWeight: 850,
    fontSize: 13,
  },
};

const yesStyles = {
  big: { fontSize: 68, filter: "drop-shadow(0 12px 18px rgba(255,61,110,0.25))" },
  h1: { margin: "10px 0 0", fontSize: 36, letterSpacing: -0.6, color: "#1b0b10" },
  sub: { margin: "10px auto 0", maxWidth: 560, color: "rgba(0,0,0,0.65)", lineHeight: 1.55, fontSize: 15 },
  ticket: {
    margin: "18px auto 0",
    width: "min(520px, 96%)",
    borderRadius: 22,
    background: "rgba(255,255,255,0.80)",
    border: "1px solid rgba(255,61,110,0.18)",
    boxShadow: "0 14px 40px rgba(0,0,0,0.10)",
    overflow: "hidden",
    position: "relative",
  },
  ticketTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 16px",
    background: "rgba(255,61,110,0.10)",
    borderBottom: "1px solid rgba(255,61,110,0.18)",
  },
  ticketTitle: { fontWeight: 950, color: "rgba(122, 10, 40, 0.95)", letterSpacing: 0.8, textTransform: "uppercase", fontSize: 13 },
  ticketStamp: {
    padding: "8px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,61,110,0.30)",
    color: "rgba(122, 10, 40, 0.95)",
    fontWeight: 950,
    fontSize: 12,
    transform: "rotate(-6deg)",
    background: "rgba(255,255,255,0.65)",
  },
  ticketBody: { padding: 16 },
  row: { display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px dashed rgba(0,0,0,0.10)" },
  k: { fontWeight: 900, color: "rgba(0,0,0,0.55)", textTransform: "uppercase", letterSpacing: 0.8, fontSize: 12 },
  v: { fontWeight: 900, color: "rgba(0,0,0,0.78)", fontSize: 13 },
  claim: {
    width: "calc(100% - 24px)",
    margin: 12,
    padding: "12px 16px",
    borderRadius: 999,
    border: "none",
    color: "white",
    fontWeight: 950,
    cursor: "pointer",
    boxShadow: "0 14px 30px rgba(255,61,110,0.24)",
  },
};

function css(accent) {
  return `
    button:focus{ outline: 3px solid ${accent}33; outline-offset: 2px; }

    .float{
      position:absolute;
      top:110%;
      animation: floatUp 6s ease-in infinite;
      transform: translateY(0);
      user-select:none;
    }
    @keyframes floatUp{
      0%{ transform: translateY(0) rotate(0deg); }
      100%{ transform: translateY(-140vh) rotate(18deg); }
    }

    .burst{
      position:absolute;
      inset:0;
      pointer-events:none;
      overflow:hidden;
      z-index:0;
    }
    .burst-item{
      position:absolute;
      top:-10%;
      left: calc(var(--i) * 3.6%);
      font-size: 18px;
      animation: fall 2.8s ease-in-out infinite;
      animation-delay: calc(var(--i) * 0.06s);
      opacity: 0;
    }
    ${Array.from({ length: 26 })
      .map(
        (_, i) => `
        .burst-item:nth-child(${i + 1}){
          --i:${i + 1};
          left:${(i / 26) * 100}%;
          transform: rotate(${(i * 23) % 360}deg);
          animation-delay:${(i % 10) * 0.14}s;
        }`
      )
      .join("\n")}

    @keyframes fall{
      0%{ transform: translateY(0) rotate(0deg); opacity:0; }
      12%{ opacity:1; }
      100%{ transform: translateY(120vh) rotate(160deg); opacity:0; }
    }

    @media (max-width: 640px){
      /* stack the choices on small screens */
      ._gridFix { grid-template-columns: 1fr !important; }
    }
  `;
}
