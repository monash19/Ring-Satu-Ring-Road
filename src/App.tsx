import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CarFront, Check, ChevronRight, Clock3, Cloud, CloudRain, Crown, Gauge, MapPin, Moon, Play, Settings, Shield, Sun, Trophy, UserRound, Volume2, X } from 'lucide-react';
import { GameScene } from './game/GameScene';
import { useGameStore, type Role } from './store/gameStore';

type Page = 'home' | 'destination' | 'passenger' | 'vehicle' | 'ambience' | 'settings' | 'leaderboard' | 'help';
type Trip = { name: string; region: string; distance: string; route: string; time: string };
const trips: Trip[] = [
  { name: 'Kawasan Kota Lama', region: 'Semarang', distance: '8,4 km', route: 'Jalan Pemuda · Tugu Muda · Kota Lama', time: '18 menit' },
  { name: 'Kompleks Pemerintahan', region: 'Nusantara City', distance: '11,6 km', route: 'Jalan Protokol · Bundaran Merdeka', time: '24 menit' },
  { name: 'Bandara Internasional', region: 'Nusantara City', distance: '18,2 km', route: 'Boulevard Utama · Jalan Lingkar', time: '32 menit' },
  { name: 'Pusat Konvensi', region: 'Semarang', distance: '13,1 km', route: 'Simpang Lima · Jalan Veteran', time: '27 menit' },
];
const passengers = [
  { name: 'Bapak Arman Wijaya', title: 'Menteri Infrastruktur Fiktif', quote: 'Mohon perjalanan yang tenang dan tepat waktu.', initials: 'AW' },
  { name: 'Ibu Ratna Prameswari', title: 'Kepala Badan Pembangunan', quote: 'Kita punya agenda penting pagi ini.', initials: 'RP' },
  { name: 'Bapak Dimas Santosa', title: 'Gubernur Wilayah Nusantara', quote: 'Silakan gunakan rute yang paling nyaman.', initials: 'DS' },
];
const vehicles = [
  { name: 'Executive Sedan', type: 'Sedan · Automatic', detail: '2.0L Turbo · 245 HP', max: '210 km/jam', price: 'Kendaraan dinas' },
  { name: 'Presidential SUV', type: 'SUV · Automatic', detail: '3.0L V6 · 309 HP', max: '220 km/jam', price: 'Kendaraan dinas' },
];
const colors = ['#10151d','#e7e7e3','#777d85','#aab0b7','#253c32','#4c8299','#233b83','#6c1e2a','#8a7056'];

export default function App() {
  const { screen, setScreen, speed, camera, setCamera, paused, setPaused, setMission } = useGameStore();
  const [page,setPage] = useState<Page>('home');
  const [tripIndex,setTripIndex] = useState(1);
  const [passengerIndex,setPassengerIndex] = useState(0);
  const [vehicleIndex,setVehicleIndex] = useState(1);
  const [paint,setPaint] = useState(colors[0]);
  const [plate,setPlate] = useState('N 1 GN');
  const [weather,setWeather] = useState('Cerah');
  const [timeOfDay,setTimeOfDay] = useState('Sore');
  const [cinematic,setCinematic] = useState(false);
  const [sound,setSound] = useState(true);
  const [fullScreen,setFullScreen] = useState(false);
  const [showToast,setShowToast] = useState('');
  const selectedTrip = trips[tripIndex];
  const selectedPassenger = passengers[passengerIndex];
  const selectedVehicle = vehicles[vehicleIndex];

  useEffect(() => { document.title = 'RING SATU — Independent Chauffeur Simulator'; }, []);
  useEffect(() => { if(showToast){const t=setTimeout(()=>setShowToast(''),2200);return ()=>clearTimeout(t);} },[showToast]);
  const start = () => {
    setMission(selectedTrip.name);
    setPaused(false);
    setScreen('game');
  };
  const go = (p:Page) => setPage(p);
  const pageTitle:Record<Page,string> = {home:'Beranda',destination:'Pilih tujuan',passenger:'Pilih penumpang',vehicle:'Kendaraan',ambience:'Suasana perjalanan',settings:'Pengaturan',leaderboard:'Papan prestasi',help:'Panduan bermain'};
  const pageSub:Record<Page,string> = {home:'Siapkan perjalanan dinas Anda.',destination:'Tentukan rute perjalanan hari ini.',passenger:'Pilih tamu yang akan Anda antar.',vehicle:'Atur kendaraan untuk perjalanan.',ambience:'Atur kondisi lingkungan simulasi.',settings:'Sesuaikan pengalaman bermain.',leaderboard:'Catatan performa pengemudi.',help:'Kontrol dasar simulasi.'};

  if (screen === 'game') return <main className="game-shell">
    <div className="game-topbar"><div className="brand compact"><span className="brand-mark">GN</span><span>RING <b>SATU</b><small>INDEPENDENT SIMULATOR</small></span></div><div className="mission-pill"><MapPin size={14}/><span>{selectedTrip.name} · {selectedTrip.distance}</span></div><button className="icon-btn" onClick={()=>setPaused(!paused)} title="Pause">Ⅱ</button><button className="icon-btn" onClick={()=>setScreen('menu')} title="Menu"><ArrowLeft size={17}/></button></div>
    <div className="scene-wrap"><GameScene /></div>
    <div className="hud"><div className="hud-left"><span className="hud-label">KECEPATAN</span><div className="speed"><b>{Math.round(speed)}</b><small>KM/JAM</small></div><div className="gear">D <span>· AUTOMATIC</span></div></div><div className="hud-center"><div className="mini-map"><div className="map-road r1"/><div className="map-road r2"/><div className="map-road r3"/><div className="map-pin"><MapPin size={15}/></div></div><span className="map-caption">{selectedTrip.region.toUpperCase()} · RUTE SIMULASI</span></div><div className="hud-right"><div className="hud-label">KONTROL</div><div className="key-row"><kbd>W</kbd><span>Gas</span><kbd>S</kbd><span>Rem</span></div><div className="key-row"><kbd>A</kbd><span>Kiri</span><kbd>D</kbd><span>Kanan</span></div><div className="key-row"><kbd>C</kbd><span>Kamera</span><kbd>H</kbd><span>Klakson</span></div></div></div>
    {paused && <div className="pause-overlay"><div className="pause-card"><span className="eyebrow">SIMULASI DIJEDA</span><h2>PAUSED</h2><button className="primary-btn" onClick={()=>setPaused(false)}><Play size={16}/> LANJUTKAN</button><button className="secondary-btn" onClick={()=>setScreen('menu')}>KEMBALI KE MENU</button></div></div>}
    <button className="camera-chip" onClick={()=>setCamera(camera==='driver'?'third':'driver')}><Gauge size={14}/>{camera==='driver'?'DRIVER VIEW':'THIRD PERSON'} <span>C</span></button>
    <div className="mobile-controls"><button onTouchStart={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'a'}))} onTouchEnd={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'a'}))}>◀</button><button onTouchStart={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))} onTouchEnd={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))}>GAS</button><button onTouchStart={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'s'}))} onTouchEnd={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'s'}))}>REM</button><button onTouchStart={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'d'}))} onTouchEnd={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'d'}))}>▶</button></div>
  </main>;

  return <main className="launcher">
    <section className="showcase">
      <header className="top-brand"><div className="brand"><span className="brand-mark">GN</span><span>RING <b>SATU</b><small>INDEPENDENT CHAUFFEUR SIMULATOR</small></span></div><div className="edition-pill">INDEPENDENT EDITION <i/></div></header>
      <div className="showcase-copy"><div className="eyebrow"><span/> SIMULATOR PENGEMUDI KENDARAAN DINAS</div><h1>SETIAP PERJALANAN<br/><em>PUNYA CERITA.</em></h1><p>Ambil kemudi, siapkan perjalanan, dan antar penumpang menuju tujuan dengan aman dan nyaman di kota simulasi Nusantara.</p><div className="hero-stats"><div><b>01</b><span>KENDARAAN DIPILIH</span></div><div><b>04</b><span>RUTE SIMULASI</span></div><div><b>03</b><span>KARAKTER</span></div></div></div>
      <div className="showcase-car"><div className="car-halo"/><div className="car-silhouette"><div className="car-roof"/><div className="car-body"/><div className="car-window front"/><div className="car-window rear"/><div className="car-wheel one"/><div className="car-wheel two"/><div className="car-light"/></div><div className="car-caption"><span>VEHICLE PREVIEW / 02</span><b>{selectedVehicle.name.toUpperCase()}</b></div></div>
      <footer className="showcase-footer"><span>RING SATU · ORIGINAL INDEPENDENT IMPLEMENTATION</span><span>BUILD 0.2.0 · WEB EDITION</span></footer>
    </section>
    <aside className="control-panel">
      <div className="panel-profile"><div className="avatar"><UserRound size={23}/></div><div className="profile-info"><b>Bang Nusa</b><span>Sopir Kendaraan Dinas · Rating 4,8</span></div><div className="rank"><Award size={17}/></div></div>
      <div className="panel-nav">{(['home','destination','passenger','vehicle','ambience'] as Page[]).map((p,i)=><button key={p} className={`nav-row ${page===p?'active':''}`} onClick={()=>go(p)}><span className="nav-index">0{i+1}</span><span>{['Ringkasan','Tujuan perjalanan','Penumpang','Kendaraan','Suasana'][i]}</span><ChevronRight size={17}/></button>)}</div>
      <div className="panel-content">
        <div className="content-heading"><div><span className="eyebrow">PERSIAPAN PERJALANAN</span><h2>{pageTitle[page]}</h2><p>{pageSub[page]}</p></div>{page!=='home'&&<button className="back-link" onClick={()=>go('home')}><ArrowLeft size={14}/> Kembali</button>}</div>
        {page==='home'&&<div className="summary-list">
          <button className="summary-card" onClick={()=>go('destination')}><span className="summary-icon"><MapPin/></span><span><small>TUJUAN</small><b>{selectedTrip.name}, {selectedTrip.region}</b><em>Dari Garasi Dinas · {selectedTrip.distance}</em></span><ChevronRight/></button>
          <button className="summary-card" onClick={()=>go('passenger')}><span className="summary-icon"><UserRound/></span><span><small>PENUMPANG</small><b>{selectedPassenger.name}</b><em>{selectedPassenger.title}</em></span><ChevronRight/></button>
          <button className="summary-card" onClick={()=>go('vehicle')}><span className="summary-icon"><CarFront/></span><span><small>KENDARAAN</small><b>{selectedVehicle.name}</b><em>{selectedVehicle.type} · {plate}</em></span><ChevronRight/></button>
          <button className="summary-card" onClick={()=>go('ambience')}><span className="summary-icon"><Sun/></span><span><small>SUASANA</small><b>{timeOfDay} · {weather}</b><em>Atur waktu dan cuaca simulasi</em></span><ChevronRight/></button>
          <div className="quick-links"><button onClick={()=>go('leaderboard')}><Trophy size={15}/> Prestasi</button><button onClick={()=>go('settings')}><Settings size={15}/> Pengaturan</button><button onClick={()=>go('help')}><Shield size={15}/> Cara main</button></div>
        </div>}
        {page==='destination'&&<div className="option-list"><div className="field-label">PILIH RUTE PERJALANAN</div>{trips.map((t,i)=><button key={t.name} className={`choice-card ${tripIndex===i?'chosen':''}`} onClick={()=>setTripIndex(i)}><span className="choice-radio">{tripIndex===i&&<Check size={12}/>}</span><span className="choice-copy"><b>{t.name}</b><small>{t.region} · {t.route}</small></span><span className="choice-distance">{t.distance}</span></button>)}<div className="route-info"><MapPin size={16}/><span><b>Perkiraan perjalanan: {selectedTrip.time}</b><small>Rute simulasi fiktif · Kondisi lalu lintas normal</small></span></div></div>}
        {page==='passenger'&&<div className="option-list"><div className="field-label">PILIH PENUMPANG</div>{passengers.map((p,i)=><button key={p.name} className={`person-card ${passengerIndex===i?'chosen':''}`} onClick={()=>setPassengerIndex(i)}><span className="person-avatar">{p.initials}</span><span className="choice-copy"><b>{p.name}</b><small>{p.title}</small><em>“{p.quote}”</em></span>{passengerIndex===i&&<Check size={17}/>}</button>)}</div>}
        {page==='vehicle'&&<div className="option-list"><div className="field-label">PILIH KENDARAAN</div>{vehicles.map((v,i)=><button key={v.name} className={`vehicle-card ${vehicleIndex===i?'chosen':''}`} onClick={()=>setVehicleIndex(i)}><span className="vehicle-thumb"><CarFront size={31}/></span><span className="choice-copy"><b>{v.name}</b><small>{v.type}</small><em>{v.detail} · Maks. {v.max}</em></span>{vehicleIndex===i&&<Check size={17}/>}</button>)}<div className="field-label space-top">WARNA KENDARAAN</div><div className="color-row">{colors.map(c=><button key={c} aria-label={`Warna ${c}`} className={`color-dot ${paint===c?'selected':''}`} style={{background:c}} onClick={()=>setPaint(c)}/>)}</div><div className="field-label space-top">NOMOR REGISTRASI SIMULASI</div><div className="plate-input"><input value={plate} maxLength={10} onChange={e=>setPlate(e.target.value.toUpperCase())}/><span>INDONESIA<br/>SIMULASI</span></div></div>}
        {page==='ambience'&&<div className="option-list"><div className="field-label">WAKTU PERJALANAN</div><div className="segmented">{['Pagi','Siang','Sore','Malam'].map(t=><button className={timeOfDay===t?'selected':''} onClick={()=>setTimeOfDay(t)} key={t}>{t==='Malam'?<Moon size={14}/>:<Sun size={14}/>} {t}</button>)}</div><div className="field-label space-top">KONDISI CUACA</div><div className="weather-grid">{[{n:'Cerah',ic:<Sun/>},{n:'Berawan',ic:<Cloud/>},{n:'Hujan',ic:<CloudRain/>}].map(w=><button key={w.n} className={`weather-card ${weather===w.n?'selected':''}`} onClick={()=>setWeather(w.n)}>{w.ic}<b>{w.n}</b></button>)}</div><div className="note-box">Pengaturan cuaca dan waktu akan diterapkan pada lingkungan simulasi. Beberapa efek visual akan dikembangkan pada pembaruan berikutnya.</div></div>}
        {page==='settings'&&<div className="option-list"><div className="setting-row"><span><b>Mode sinematik</b><small>Kamera lebih dinamis saat berkendara</small></span><button className={`toggle ${cinematic?'on':''}`} onClick={()=>setCinematic(!cinematic)} /></div><div className="setting-row"><span><b>Audio permainan</b><small>Suara kendaraan dan lingkungan</small></span><button className={`toggle ${sound?'on':''}`} onClick={()=>setSound(!sound)} /></div><div className="setting-row"><span><b>Layar penuh</b><small>Perluas tampilan permainan</small></span><button className="toggle" onClick={()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.();setFullScreen(!fullScreen)}} /></div></div>}
        {page==='leaderboard'&&<div className="option-list"><div className="field-label">PENGEMUDI TERBAIK · DATA DEMO</div>{['Nusa Driver','Raka Pratama','Dewi Anggraini'].map((n,i)=><div className="leader-row" key={n}><b>0{i+1}</b><span>{n}<small>{['Rating 4,8 · 24 perjalanan','Rating 4,7 · 19 perjalanan','Rating 4,6 · 16 perjalanan'][i]}</small></span><strong>{[9850,8720,8140][i].toLocaleString('id-ID')} XP</strong></div>)}<div className="note-box">Papan prestasi saat ini menggunakan data contoh lokal. Sinkronisasi pemain online akan ditambahkan pada versi berikutnya.</div></div>}
        {page==='help'&&<div className="option-list">{[['W / ↑','Akselerasi'],['S / ↓','Rem dan mundur'],['A / ←','Belok kiri'],['D / →','Belok kanan'],['C','Ganti kamera'],['H','Klakson'],['SPACE','Rem tangan']].map(([k,v])=><div className="help-row" key={k}><kbd>{k}</kbd><span>{v}</span></div>)}<div className="note-box">Berkendaralah dengan halus. Jaga kecepatan, hindari tabrakan, dan selesaikan perjalanan dengan aman.</div></div>}
      </div>
      <div className="panel-bottom"><div className="bottom-meta"><span><Shield size={13}/> SIMULASI FIKTIF</span><span><Clock3 size={13}/> {selectedTrip.time}</span></div><button className="depart-btn" onClick={start}><Play size={17} fill="currentColor"/> MULAI PERJALANAN <ArrowRight size={18}/></button></div>
    </aside>
    {showToast&&<div className="toast">{showToast}</div>}
  </main>;
}
