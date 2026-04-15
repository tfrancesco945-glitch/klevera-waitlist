import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyYUVURWchNlUFgPRo5gsCY-Sd9zuLrWFg7E-ru7rlZoYCf23D4m6TG2xnNqmVciL3h/exec";
const MAX_SPOTS = 150;

// ─── PALETTE (da Clevera) ─────────────────────────────────────────────────────
const C = {
  primary:    "#7F56D9",
  primaryHov: "#6941C6",
  primaryDark:"#53389E",
  bg:         "#F9FAFB",
  text:       "#111827",
  card:       "#FFFFFF",
  success:    "#16a34a",
  danger:     "#dc2626",
  muted:      "rgba(17,24,39,0.4)",
  border:     "rgba(17,24,39,0.08)",
};

// ─── GOOGLE FONTS ─────────────────────────────────────────────────────────────
const _fl = document.createElement("link");
_fl.rel = "stylesheet";
_fl.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
document.head.appendChild(_fl);

// ─── CSS ──────────────────────────────────────────────────────────────────────
const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    background: ${C.bg};
    min-height: 100vh;
    color: ${C.text};
    -webkit-font-smoothing: antialiased;
  }
  @keyframes fadeUp  { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
  @keyframes scaleIn { from { opacity:0; transform:scale(.97);       } to { opacity:1; transform:scale(1);    } }
  @keyframes spin    { to { transform: rotate(360deg); } }
  @keyframes float   { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
  .fade-up  { animation: fadeUp  .5s cubic-bezier(.22,1,.36,1) both; }
  .scale-in { animation: scaleIn .4s cubic-bezier(.22,1,.36,1) both; }
  input[type="text"],
  input[type="email"] {
    width: 100%;
    padding: 14px 16px;
    border-radius: 12px;
    border: 1.5px solid transparent;
    background: rgba(127,86,217,0.05);
    font-size: 16px;
    font-family: 'Plus Jakarta Sans', inherit;
    color: ${C.text};
    outline: none;
    transition: all .2s ease;
  }
  input[type="text"]:focus,
  input[type="email"]:focus {
    background: #fff;
    border-color: ${C.primary};
    box-shadow: 0 0 0 3px rgba(127,86,217,0.12);
  }
  input[type="text"]::placeholder,
  input[type="email"]::placeholder { color: #9ca3af; }
  input[type="text"]:disabled,
  input[type="email"]:disabled { opacity:.4; cursor:not-allowed; }
  input[type="checkbox"] {
    width: 17px;
    height: 17px;
    margin-top: 2px;
    accent-color: ${C.primary};
    flex-shrink: 0;
    cursor: pointer;
  }
  button { font-family: 'Plus Jakarta Sans', inherit; cursor: pointer; }
  ::-webkit-scrollbar { width:0; height:0; }

  .apple-btn-primary {
    background: ${C.primary};
    color: #fff;
    border: none;
    border-radius: 980px;
    cursor: pointer;
    font-weight: 700;
    letter-spacing: -0.01em;
    transition: all .2s cubic-bezier(.22,1,.36,1);
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .apple-btn-primary:hover  { background: ${C.primaryHov}; transform: scale(1.02); }
  .apple-btn-primary:active { background: ${C.primaryDark}; transform: scale(0.98); }
  .apple-btn-primary:disabled {
    background: rgba(127,86,217,0.15);
    color: rgba(127,86,217,0.4);
    cursor: not-allowed;
    transform: none;
  }
  .apple-btn-ghost {
    background: rgba(127,86,217,0.07);
    color: ${C.text};
    border: none;
    border-radius: 980px;
    cursor: pointer;
    font-weight: 500;
    transition: all .15s ease;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  .apple-btn-ghost:hover { background: rgba(127,86,217,0.12); }

  .apple-card {
    background: rgba(255,255,255,0.88);
    backdrop-filter: blur(24px) saturate(1.8);
    -webkit-backdrop-filter: blur(24px) saturate(1.8);
    border: 1px solid rgba(255,255,255,0.9);
    box-shadow: 0 2px 24px rgba(127,86,217,0.06), 0 1px 2px rgba(0,0,0,0.04);
    border-radius: 22px;
  }

  .cl-navbar {
    position: sticky; top: 0; z-index: 100;
    background: rgba(249,250,251,0.85);
    backdrop-filter: blur(28px) saturate(1.8);
    -webkit-backdrop-filter: blur(28px) saturate(1.8);
    border-bottom: 1px solid rgba(127,86,217,0.1);
  }
`;

// ─── LOGO ─────────────────────────────────────────────────────────────────────
function ClevеraLogo({ size = 1 }) {
  const s = 36 * size;
  return (
    <div style={{ display:"flex", alignItems:"center", gap: 6 * size }}>
      <div style={{
        width: s, height: s, borderRadius: 8 * size,
        background: "linear-gradient(135deg, #9168E8, #7F56D9)",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, boxShadow: `0 2px 8px rgba(127,86,217,0.35)`,
        overflow: "hidden", position: "relative",
      }}>
        <img src="/klevera-transparente.png" alt="Clevera" style={{ width:"125%", height:"125%", objectFit:"contain", display:"block" }}/>
      </div>
      <div style={{ display:"flex", flexDirection:"column", justifyContent:"center" }}>
        <div style={{ fontSize: 14 * size, fontWeight: 800, letterSpacing: 0.5 * size, color: C.primary, lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Clevera</div>
      </div>
    </div>
  );
}

// ─── BAR ──────────────────────────────────────────────────────────────────────
function Bar({ pct }) {
  return (
    <div style={{ width:"100%", height:4, background:"rgba(127,86,217,0.12)", borderRadius:2, overflow:"hidden" }}>
      <div style={{ width:`${pct}%`, height:"100%", background:C.primary, borderRadius:2, transition:"width .6s cubic-bezier(.22,1,.36,1)" }}/>
    </div>
  );
}

// ─── SPINNER ──────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <div style={{ width:16, height:16, border:"2px solid rgba(255,255,255,0.3)", borderTop:"2px solid #fff", borderRadius:"50%", animation:"spin .7s linear infinite", display:"inline-block" }}/>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function WaitlistPage() {
  const [count,    setCount]    = useState(0);
  const [nome,     setNome]     = useState("");
  const [cognome,  setCognome]  = useState("");
  const [email,    setEmail]    = useState("");
  const [privacy,  setPrivacy]  = useState(false);
  const [status,   setStatus]   = useState("idle");
  const [myPos,    setMyPos]    = useState(null);
  const [fetching, setFetching] = useState(true);

  useEffect(() => { fetchCount(); }, []);

  async function fetchCount() {
    setFetching(true);
    try {
      const res  = await fetch(WEBHOOK_URL);
      const data = await res.json();
      if (data.ok) setCount(data.count);
    } catch {}
    setFetching(false);
  }

  const spots = Math.max(0, MAX_SPOTS - count);
  const pct   = Math.min(100, (count / MAX_SPOTS) * 100);

  const validate = () => {
    if (!nome.trim() || !cognome.trim() || !email.trim()) return false;
    if (!privacy) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  };

  const handleSubmit = async () => {
    if (!validate() || status === "loading") return;
    setStatus("loading");
    try {
      await fetch(WEBHOOK_URL, {
        method:  "POST",
        mode:    "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome:      nome.trim(),
          cognome:   cognome.trim(),
          email:     email.trim(),
          posizione: count + 1,
          data:      new Date().toLocaleDateString("it-IT"),
          ora:       new Date().toLocaleTimeString("it-IT"),
        }),
      });
      const newCount = count + 1;
      setCount(newCount);
      setMyPos(newCount);
      setNome(""); setCognome(""); setEmail(""); setPrivacy(false);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
      <style>{css}</style>

      <div style={{ position:"fixed", inset:0, background:"radial-gradient(ellipse 80% 50% at 50% -5%, rgba(127,86,217,0.09) 0%, transparent 70%)", pointerEvents:"none" }}/>

      {/* Nav */}
      <nav className="cl-navbar">
        <div style={{ maxWidth:720, margin:"0 auto", padding:"12px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <ClevеraLogo size={0.82}/>
          <div style={{ fontSize:13, color:C.muted, fontWeight:500 }}>
            {fetching
              ? <span style={{ opacity:.4 }}>caricamento...</span>
              : spots > 0
                ? <><span style={{ color:C.primary, fontWeight:700 }}>{spots}</span> posti rimasti</>
                : "Lista chiusa"}
          </div>
        </div>
      </nav>

      <main style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"40px 24px 80px", position:"relative", zIndex:1 }}>

        {/* Badge */}
        <div className="fade-up" style={{ animationDelay:".05s", marginBottom:24, display:"inline-flex", alignItems:"center", gap:8, padding:"7px 16px", background:"rgba(255,255,255,0.72)", backdropFilter:"blur(16px)", border:"1px solid rgba(127,86,217,0.12)", borderRadius:980, boxShadow:"0 1px 8px rgba(127,86,217,0.08)" }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background: spots > 0 ? C.success : C.danger }}/>
          <span style={{ fontSize:13, fontWeight:600, color:C.muted }}>
            {fetching
              ? "Caricamento posti..."
              : spots > 0
                ? `${count} iscritti · ${spots} posti disponibili`
                : "Lista chiusa — 150/150"}
          </span>
        </div>

        {/* Headline */}
        <div className="fade-up" style={{ animationDelay:".1s", textAlign:"center", marginBottom:48, maxWidth:520 }}>
          <h1 style={{ fontSize:"clamp(34px, 6vw, 52px)", fontWeight:800, letterSpacing:-1.8, color:C.text, lineHeight:1.08, marginBottom:16, fontFamily:"'Plus Jakarta Sans', sans-serif" }}>
            Il metodo che<br/>funziona davvero.
          </h1>
          <p style={{ fontSize:17, color:C.muted, lineHeight:1.6, fontWeight:400 }}>
            4 layer cognitivi adattati al tuo cervello.<br/>
            Accedi in anteprima — solo 150 posti.
          </p>
        </div>

        {/* Card */}
        <div className="scale-in" style={{ animationDelay:".15s", width:"100%", maxWidth:440 }}>
          <div className="apple-card" style={{ padding:"28px 24px 24px" }}>

            {/* Barra posti */}
            <div style={{ marginBottom:24 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontSize:12, fontWeight:700, color:C.muted, letterSpacing:.3, textTransform:"uppercase" }}>Posti occupati</span>
                <span style={{ fontSize:12, fontWeight:700, color:C.primary }}>{count}/{MAX_SPOTS}</span>
              </div>
              <Bar pct={pct}/>
            </div>

            {/* SUCCESS */}
            {status === "success" && (
              <div style={{ textAlign:"center", padding:"16px 0 8px" }}>
                <div style={{ width:56, height:56, borderRadius:18, background:`linear-gradient(135deg, #9168E8, #7F56D9)`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", boxShadow:`0 8px 24px rgba(127,86,217,0.35)` }}>
                  <CheckCircle size={28} strokeWidth={2} color="#fff"/>
                </div>
                <div style={{ fontSize:20, fontWeight:800, letterSpacing:-.5, marginBottom:8, color:C.text }}>Sei nella lista.</div>
                <div style={{ fontSize:14, color:C.muted, lineHeight:1.65, marginBottom:24 }}>
                  {myPos && <>Sei il <strong style={{ color:C.primary }}>#{myPos}</strong> iscritto su 150.<br/></>}
                  Ti contatteremo prima del lancio.
                </div>
                <button onClick={() => { setStatus("idle"); setMyPos(null); }} className="apple-btn-ghost"
                  style={{ padding:"10px 22px", fontSize:13 }}>
                  Registra un altro
                </button>
              </div>
            )}

            {/* FULL */}
            {status === "full" && (
              <div style={{ textAlign:"center", padding:"16px 0 8px" }}>
                <div style={{ fontSize:40, marginBottom:12 }}>🔒</div>
                <div style={{ fontSize:18, fontWeight:800, marginBottom:8, color:C.text }}>Lista chiusa.</div>
                <div style={{ fontSize:14, color:C.muted, lineHeight:1.65 }}>
                  Tutti i 150 posti sono stati presi.<br/>Seguici per aggiornamenti.
                </div>
              </div>
            )}

            {/* FORM */}
            {status !== "success" && status !== "full" && (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <div style={{ display:"flex", gap:10 }}>
                  <input
                    type="text"
                    value={nome}
                    onChange={e => { setNome(e.target.value); setStatus("idle"); }}
                    onKeyDown={e => e.key === "Enter" && handleSubmit()}
                    placeholder="Nome"
                    disabled={spots === 0}
                  />
                  <input
                    type="text"
                    value={cognome}
                    onChange={e => { setCognome(e.target.value); setStatus("idle"); }}
                    onKeyDown={e => e.key === "Enter" && handleSubmit()}
                    placeholder="Cognome"
                    disabled={spots === 0}
                  />
                </div>

                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setStatus("idle"); }}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                  placeholder="Email"
                  disabled={spots === 0}
                />

                {/* Checkbox privacy */}
                <label style={{ display:"flex", alignItems:"flex-start", gap:10, cursor:"pointer", padding:"2px 0" }}>
                  <input
                    type="checkbox"
                    checked={privacy}
                    onChange={e => setPrivacy(e.target.checked)}
                    disabled={spots === 0}
                  />
                  <span style={{ fontSize:12, color:C.muted, lineHeight:1.65 }}>
                    Accetto il trattamento dei miei dati personali ai sensi del{" "}
                    <a href="/privacy" target="_blank" rel="noreferrer"
                      style={{ color:C.primary, fontWeight:700, textDecoration:"underline", textUnderlineOffset:2 }}>
                      Regolamento GDPR
                    </a>.
                  </span>
                </label>

                {status === "duplicate" && (
                  <div style={{ fontSize:13, color:C.danger, padding:"10px 14px", background:"rgba(220,38,38,0.06)", borderRadius:10, border:"1px solid rgba(220,38,38,0.12)" }}>
                    Questa email è già in lista.
                  </div>
                )}
                {status === "error" && (
                  <div style={{ fontSize:13, color:C.danger, padding:"10px 14px", background:"rgba(220,38,38,0.06)", borderRadius:10 }}>
                    Errore. Riprova tra qualche secondo.
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={!validate() || status === "loading" || spots === 0}
                  className="apple-btn-primary"
                  style={{
                    width:"100%", padding:"15px",
                    borderRadius:14, fontSize:16, fontWeight:700,
                    letterSpacing:-.2, marginTop:4,
                    display:"flex", alignItems:"center", justifyContent:"center", gap:10,
                  }}>
                  {status === "loading"
                    ? <><Spinner/> Un momento...</>
                    : spots === 0 ? "Lista chiusa" : "Entra in lista →"}
                </button>

                <p style={{ textAlign:"center", fontSize:12, color:C.muted, lineHeight:1.5, marginTop:2 }}>
                  Niente spam. Solo una email prima del lancio.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Pills */}
        <div className="fade-up" style={{ animationDelay:".25s", display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center", marginTop:32, maxWidth:480 }}>
          {[
            { icon:"📖", label:"Layer 1: Capisco" },
            { icon:"🎙️", label:"Layer 2: Racconto" },
            { icon:"⚡", label:"Layer 3: Alleno" },
            { icon:"✅", label:"Layer 4: Verifico" },
          ].map((f, i) => (
            <div key={i} style={{ padding:"8px 16px", background:"rgba(255,255,255,0.72)", backdropFilter:"blur(12px)", border:"1px solid rgba(127,86,217,0.1)", borderRadius:980, fontSize:13, color:C.muted, fontWeight:600, display:"flex", alignItems:"center", gap:6, boxShadow:"0 1px 4px rgba(127,86,217,0.06)" }}>
              <span style={{ fontSize:14 }}>{f.icon}</span> {f.label}
            </div>
          ))}
        </div>
      </main>

      <footer style={{ padding:"20px 32px", textAlign:"center", position:"relative", zIndex:1, borderTop:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:8 }}>
          <ClevеraLogo size={0.7}/>
        </div>
        <p style={{ fontSize:12, color:C.muted }}>© 2026 Clevera · Powered by Nomedia · Made in Italy 🇮🇹</p>
      </footer>
    </div>
  );
}