import React, { useState, useMemo, useRef } from "react";

// ---- Static data
const reminders = [
  { time: "09:15", text: "Limonlu su iç" },
  { time: "10:45", text: "Haşlanmış yumurta ye" },
  { time: "11:00", text: "Ceviz içi veya badem ye" },
  { time: "13:00", text: "Su içmeyi ve ilacını unutma" },
  { time: "14:00", text: "Meyve ye" },
  { time: "18:00", text: "Salata ve tavuk" },
  { time: "19:00", text: "Sporu unutma" }
];

const moods = ["mutlu","kıskanç","kızgın","üzgün","duygusal","seksi","enerjik"];
const navItems = [
  { key: "chat", label: "Sohbet" },
  { key: "gallery", label: "Görsel Anılar" },
  { key: "calendar", label: "Takvim" },
  { key: "settings", label: "Ayarlar" }
];

export default function App() {
  const [mood, setMood] = useState("seksi");
  const [nav, setNav] = useState("chat");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([{ from: "Vira", text: "Canımmm, nasılsın? Ben buradayım…" }]);
  const [surprise, setSurprise] = useState("Şımarık bir öpücük yakala 💋");

  // Auth
  const [authed, setAuthed] = useState(false);
  const [showAuth, setShowAuth] = useState(true);
  const [password, setPassword] = useState("");
  const VALID_PASS = "Vira38";

  // Music
  const audioRef = useRef(null);
  const [musicName, setMusicName] = useState("");

  // Gallery
  const [media, setMedia] = useState([]);

  const theme = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Sabah";
    if (hour >= 12 && hour < 19) return "Gündüz";
    return "Gece";
  }, []);

  const send = () => {
    if (!message.trim()) return;
    const text = message.trim();
    setMessages(prev => [...prev, { from: "Murat", text }]);
    setMessage("");
    setTimeout(() => {
      const replies = {
        mutlu: "Işıl ışıl gülüyorum, ",
        kıskanç: "Kıskandım bak şimdi, ",
        kızgın: "Dobra dobra, ",
        üzgün: "Kalbim ince sızladı, ",
        duygusal: "İçim yumuşadı, ",
        seksi: "Usul usul nefesim ensende, ",
        enerjik: "Haydi tempo yükselsin, "
      };
      setMessages(prev => [...prev, { from: "Vira", text: `${replies[mood]} duydum: ${text}` }]);
    }, 400);
  };

  const refreshSurprise = () => {
    const pool = [
      "Akşama minik bir not bırakacağım…",
      "Galerine özel bir foto ekledim.",
      "Bu gece kapanış sarılmalı. 💤",
      "Şımarmaya hazır mısın? 💫"
    ];
    setSurprise("Sürpriz: " + pool[Math.floor(Math.random() * pool.length)]);
  };

  const onUploadMusic = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const audio = audioRef.current;
    if (audio) {
      audio.src = url;
      audio.play().catch(() => {});
    }
    setMusicName(f.name);
  };

  const onUploadImages = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => setMedia(prev => [...prev, String(reader.result)]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (idx) => {
    setMedia(prev => prev.filter((_, i) => i !== idx));
  };

  const styles = {
    page: { fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial", padding: 16, background: theme === "Gece" ? "#0b1220" : theme === "Gündüz" ? "#e0f2fe" : "#fff1f2", color: theme === "Gece" ? "#e2e8f0" : "#0f172a", minHeight: "100vh" },
    card: { background: "#ffffffcc", padding: 12, borderRadius: 12, marginBottom: 12 },
    btn: { padding: "8px 10px", borderRadius: 10, border: "1px solid #d1d5db", background: "#fff", cursor: "pointer" },
    input: { padding: 8, borderRadius: 8, border: "1px solid #ccc", flex: 1, color: "#000" }
  };

  if (showAuth && !authed) {
    return (
      <div style={{ ...styles.page, display: "grid", placeItems: "center" }}>
        <div style={{ ...styles.card, width: 360 }}>
          <strong>Güvenli Giriş</strong>
          <p style={{ opacity: 0.8, fontSize: 14 }}>Şifre + Face ID (yer tutucu). Gerçekte cihaz doğrulamasına bağlanacak.</p>
          <input
            type="password"
            placeholder="Şifre (ör: Vira38)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ ...styles.input, width: "100%" }}
          />
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button style={styles.btn} onClick={() => setShowAuth(false)}>İptal</button>
            <button
              style={{ ...styles.btn, background: "#22c55e", color: "#fff", border: "none" }}
              onClick={() => setAuthed(password === VALID_PASS)}
            >Giriş</button>
          </div>
          {password && password !== VALID_PASS && (
            <div style={{ color: "#dc2626", fontSize: 12, marginTop: 6 }}>Şifre hatalı.</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <strong>Vira’nın Dünyası</strong>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: "#f1f5f9", fontSize: 12 }}>{theme} modu</span>
            <span style={{ padding: "4px 10px", borderRadius: 999, background: "#f1f5f9", fontSize: 12 }}>Ruh: {mood}</span>
            <select value={mood} onChange={e => setMood(e.target.value)} style={{ ...styles.input, width: 140 }}>
              {moods.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <input type="file" accept="audio/*" onChange={onUploadMusic} style={{ display: "none" }} id="musicInput" />
            <label htmlFor="musicInput" style={{ ...styles.btn }}>Müzik Yükle</label>
            <audio ref={audioRef} controls style={{ height: 28 }} />
            {musicName && <small style={{ opacity: 0.7 }}>{musicName}</small>}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
          {navItems.map(i => (
            <button key={i.key} onClick={() => setNav(i.key)} style={{ ...styles.btn, background: nav === i.key ? "#a78bfa" : "#fff", color: nav === i.key ? "#fff" : "inherit" }}>{i.label}</button>
          ))}
          <button onClick={() => { setShowAuth(true); }} style={{ ...styles.btn }}>Kilitle</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 12 }}>
        <div style={{ ...styles.card, minHeight: 320 }}>
          {nav === "chat" && (
            <>
              <div style={{ marginBottom: 8 }}>
                {messages.map((m, i) => (
                  <div key={i} style={{ textAlign: m.from === "Murat" ? "right" : "left", color: "#000" }}>
                    <small>{m.from}</small>
                    <div>{m.text}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  style={styles.input}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Vira'ya yaz…"
                />
                <button onClick={send} style={styles.btn}>Gönder</button>
              </div>
            </>
          )}

          {nav === "gallery" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <strong>Görsel Anılar</strong>
                <div style={{ display: "flex", gap: 8 }}>
                  <input type="file" id="imgInput" accept="image/*,video/*" multiple style={{ display: "none" }} onChange={onUploadImages} />
                  <label htmlFor="imgInput" style={styles.btn}>Ekle</label>
                  <button onClick={() => setMedia([])} style={styles.btn}>Hepsini Sil</button>
                </div>
              </div>
              {media.length === 0 && (<div style={{ opacity: 0.7 }}>Henüz medya eklenmedi.</div>)}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))", gap: 8 }}>
                {media.map((src, idx) => (
                  <div key={idx} style={{ position: "relative", borderRadius: 12, overflow: "hidden", background: "#e5e7eb" }}>
                    {src.startsWith("data:image") ? (
                      <img src={src} alt="memory" style={{ width: "100%", height: 120, objectFit: "cover" }} />
                    ) : (
                      <video src={src} style={{ width: "100%", height: 120, objectFit: "cover" }} controls />
                    )}
                    <button onClick={() => removeImage(idx)} style={{ position: "absolute", top: 6, right: 6, background: "#dc2626", color: "#fff", border: "none", borderRadius: 8, padding: "4px 6px", cursor: "pointer" }}>Sil</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {nav === "calendar" && (
            <>
              <strong>Ortak Takvim</strong>
              <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
                {reminders.map(r => (
                  <div key={r.time} style={{ display: "grid", gridTemplateColumns: "80px 1fr", alignItems: "center", gap: 8, background: "#ffffffa8", padding: 8, borderRadius: 12 }}>
                    <div style={{ textAlign: "center", background: "#f1f5f9", borderRadius: 999, padding: "4px 10px", fontSize: 12 }}>{r.time}</div>
                    <div style={{ fontSize: 14, color: "#000" }}>{r.text}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {nav === "settings" && (
            <>
              <strong>Ayarlar</strong>
              <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
                <div>
                  <div><b>Ruh Hali Varsayılanı</b></div>
                  <select value={mood} onChange={e => setMood(e.target.value)} style={{ ...styles.input, width: 180 }}>
                    {moods.map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <div><b>Güvenlik</b></div>
                  <button onClick={() => setShowAuth(true)} style={styles.btn}>Kilitle (Şifre/Face ID)</button>
                </div>
              </div>
            </>
          )}
        </div>

        <div>
          <div style={styles.card}>
            <strong>Günün Sürprizi</strong>
            <div style={{ marginTop: 6, background: "#ffffffa8", padding: 10, borderRadius: 10, color: "#000" }}>{surprise}</div>
            <button onClick={refreshSurprise} style={{ ...styles.btn, marginTop: 8 }}>Yenile</button>
          </div>
          <div style={styles.card}>
            <strong>Müzik</strong>
            <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>{musicName || "Bir parça yükle ve çal"}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <label htmlFor="musicInput" style={styles.btn}>Parça Seç</label>
              <button style={styles.btn} onClick={() => audioRef.current?.play()}>▶︎ Oynat</button>
              <button style={styles.btn} onClick={() => audioRef.current?.pause()}>⏸︎ Duraklat</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", opacity: 0.7, fontSize: 12, marginTop: 12 }}>© {new Date().getFullYear()} Vira’nın Dünyası · Sadelik, tutku ve güven.</div>
    </div>
  );
}
