import { useEffect, useState } from "react";
import { ArrowUpRight, CarFront, CircleHelp, Gauge, MapPin, Pause, Play, Radio, RotateCcw, Shield } from "lucide-react";
import { GameScene } from "./game/GameScene";
import { useGameStore, type Role } from "./store/gameStore";

type Mission = { id: string; title: string; role: Role; origin: string; destination: string; duration: string; description: string };

export default function App() {
  const { screen, role, setRole, setScreen, speed, camera, setCamera, paused, setPaused, mission, setMission } = useGameStore();
  const [missions, setMissions] = useState<Mission[]>([]);
  const [apiStatus, setApiStatus] = useState("Menghubungkan API…");

  useEffect(() => {
    fetch("/api/health").then(r => r.json()).then(d => setApiStatus(d.ok ? "API ONLINE" : "API OFFLINE")).catch(() => setApiStatus("MODE LOKAL"));
    fetch("/api/missions").then(r => r.json()).then(d => setMissions(d.missions ?? [])).catch(() => setMissions([]));
  }, []);

  const start = (selectedRole: Role) => {
    setRole(selectedRole);
    const first = missions.find(m => m.role === selectedRole);
    if (first) setMission(first.title);
    setPaused(false);
    setScreen("game");
  };

  if (screen === "menu") {
    return (
      <main className="menu-shell">
        <div className="menu-top">
          <div className="brand"><span className="brand-mark">RS</span><span>RING <b>SATU</b><small>OFFICIAL MOTORCADE SIMULATOR</small></span></div>
          <div className="status"><span className="status-dot" /> {apiStatus}</div>
        </div>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> SIMULATOR PENGEMUDI RESMI</div>
            <h1>BEHIND EVERY<br /><em>OFFICIAL</em> JOURNEY.</h1>
            <p>Rasakan pengalaman mengemudikan kendaraan dinas dan menjadi bagian dari perjalanan rombongan pejabat dalam kota fiktif Nusantara.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => start("chauffeur")}><Play size={17} fill="currentColor" /> MULAI SIMULASI</button>
              <span className="build-label">PROTOTYPE V0.1 <i /> BROWSER EDITION</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-caption"><span>01 / VEHICLE</span><b>EXECUTIVE SEDAN</b></div>
            <div className="visual-car"><CarFront size={210} strokeWidth={0.65} /></div>
            <div className="visual-line" />
          </div>
        </section>
        <section className="mode-section">
          <div className="section-heading"><div><span className="eyebrow">PILIH PENGALAMAN</span><h2>SELECT YOUR ROLE</h2></div><span className="section-note">DUA MODE SIMULASI</span></div>
          <div className="mode-grid">
            <button className="mode-card" onClick={() => start("chauffeur")}>
              <div className="mode-icon"><CarFront /></div><span className="mode-number">01 / CHAUFFEUR</span><h3>Personal Chauffeur</h3><p>Kemudikan sedan eksekutif, jalankan penjemputan, dan antar penumpang ke lokasi agenda.</p><span className="card-link">MULAI MODE <ArrowUpRight size={15}/></span>
            </button>
            <button className="mode-card" onClick={() => start("escort")}>
              <div className="mode-icon"><Shield /></div><span className="mode-number">02 / MOTORCADE</span><h3>Escort Driver</h3><p>Ikuti perjalanan kendaraan utama, jaga jarak aman, dan selesaikan tugas rombongan.</p><span className="card-link">MULAI MODE <ArrowUpRight size={15}/></span>
            </button>
          </div>
        </section>
        <footer className="menu-footer"><span>RING SATU © 2026 · FICTIONAL SIMULATION</span><span><CircleHelp size={13}/> V0.1 — FITUR AKAN DIKEMBANGKAN</span></footer>
      </main>
    );
  }

  return (
    <main className="game-shell">
      <div className="game-topbar">
        <div className="brand compact"><span className="brand-mark">RS</span><span>RING <b>SATU</b><small>{role === "chauffeur" ? "PERSONAL CHAUFFEUR" : "MOTORCADE ESCORT"}</small></span></div>
        <div className="mission-pill"><MapPin size={14}/><span>{mission}</span></div>
        <button className="icon-btn" onClick={() => setPaused(!paused)} title="Pause"><Pause size={17}/></button>
        <button className="icon-btn" onClick={() => setScreen("menu")} title="Menu"><RotateCcw size={17}/></button>
      </div>
      <div className="scene-wrap"><GameScene /></div>
      <div className="hud">
        <div className="hud-left"><span className="hud-label">KECEPATAN</span><div className="speed"><b>{Math.round(speed)}</b><small>KM/H</small></div><div className="gear">D <span>· AUTOMATIC</span></div></div>
        <div className="hud-center"><div className="mini-map"><div className="map-road r1"/><div className="map-road r2"/><div className="map-road r3"/><div className="map-pin"><MapPin size={15}/></div></div><span className="map-caption">NUSANTARA CITY · SEKTOR 01</span></div>
        <div className="hud-right"><div className="hud-label">KONTROL</div><div className="key-row"><kbd>W</kbd><span>Gas</span><kbd>S</kbd><span>Rem</span></div><div className="key-row"><kbd>A</kbd><span>Kiri</span><kbd>D</kbd><span>Kanan</span></div><div className="key-row"><kbd>C</kbd><span>Kamera</span><kbd>H</kbd><span>Klakson</span></div></div>
      </div>
      {paused && <div className="pause-overlay"><div className="pause-card"><span className="eyebrow">SIMULASI DIJEDA</span><h2>PAUSED</h2><button className="primary-btn" onClick={() => setPaused(false)}><Play size={16}/> LANJUTKAN</button><button className="secondary-btn" onClick={() => setScreen("menu")}>KEMBALI KE MENU</button></div></div>}
      <div className="camera-chip" onClick={() => setCamera(camera === "driver" ? "third" : "driver")}><Gauge size={14}/>{camera === "driver" ? "DRIVER VIEW" : "THIRD PERSON"} <span>C</span></div>
      <div className="radio-chip"><Radio size={14}/> RADIO SIMULASI <span>READY</span></div>
      <div className="mobile-controls"><button onTouchStart={() => window.dispatchEvent(new KeyboardEvent("keydown",{key:"a"}))} onTouchEnd={() => window.dispatchEvent(new KeyboardEvent("keyup",{key:"a"}))}>◀</button><button onTouchStart={() => window.dispatchEvent(new KeyboardEvent("keydown",{key:"w"}))} onTouchEnd={() => window.dispatchEvent(new KeyboardEvent("keyup",{key:"w"}))}>GAS</button><button onTouchStart={() => window.dispatchEvent(new KeyboardEvent("keydown",{key:"s"}))} onTouchEnd={() => window.dispatchEvent(new KeyboardEvent("keyup",{key:"s"}))}>REM</button><button onTouchStart={() => window.dispatchEvent(new KeyboardEvent("keydown",{key:"d"}))} onTouchEnd={() => window.dispatchEvent(new KeyboardEvent("keyup",{key:"d"}))}>▶</button></div>
    </main>
  );
}