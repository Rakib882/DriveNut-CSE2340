import { useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, Bell, CarFront, ChevronDown, ChevronRight,
  CircleHelp, Command, Gauge, Layers, MapPin, Maximize2, Minus, Plus,
  Search, Settings2, ShieldCheck, SlidersHorizontal, TrafficCone, Users,
  X, ZoomIn,
} from 'lucide-react';
import './map-dashboard.css';

const incidents = [
  { id: 'DN-2109', type: 'alert', title: 'Road obstruction reported', detail: 'Agrabad Access Road · 4 min ago', level: 'Critical', x: 31, y: 25 },
  { id: 'DN-2110', type: 'driver', title: 'Driver nearby', detail: 'CDA Avenue · 2 min ago', level: 'Online', x: 47, y: 34 },
  { id: 'DN-2111', type: 'driver', title: 'Driver nearby', detail: 'GEC Circle · 1 min ago', level: 'Online', x: 66, y: 20 },
  { id: 'DN-2112', type: 'alert', title: 'Heavy traffic', detail: 'Airport Road · 8 min ago', level: 'High', x: 74, y: 63 },
  { id: 'DN-2113', type: 'service', title: 'Fuel station', detail: 'O.R. Nizam Road · Open', level: 'Service', x: 21, y: 66 },
  { id: 'DN-2114', type: 'driver', title: 'Driver nearby', detail: 'Muradpur · Just now', level: 'Online', x: 57, y: 77 },
  { id: 'DN-2115', type: 'alert', title: 'Accident reported', detail: '2 No. Gate · 12 min ago', level: 'Medium', x: 85, y: 39 },
  { id: 'DN-2116', type: 'driver', title: 'Driver nearby', detail: 'Panchlaish · Just now', level: 'Online', x: 38, y: 84 },
];

const notices = [
  { id: 'N-21098', title: 'Road obstruction reported', text: 'A temporary obstruction was reported near Agrabad Access Road.', level: 'Critical', time: '4 min ago' },
  { id: 'N-21097', title: 'Traffic moving slowly', text: 'Expect delays around Airport Road. Consider an alternate route.', level: 'High', time: '8 min ago' },
  { id: 'N-21096', title: 'New driver joined nearby', text: 'A community driver is now active around GEC Circle.', level: 'Info', time: '12 min ago' },
];

function MapArtwork() {
  return <svg className="map-art" viewBox="0 0 1000 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><pattern id="mapGrid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M 42 0 L 0 0 0 42" fill="none" stroke="#34425a" strokeWidth="1" opacity=".32"/></pattern></defs>
    <rect width="1000" height="760" fill="#171f31"/><rect width="1000" height="760" fill="url(#mapGrid)"/>
    <g fill="#28354b" stroke="#35435b" strokeWidth="2" opacity=".92">
      <path d="M30 30h140l30 48-55 62H24zM220 20h105l44 65-38 55H204l-30-58zM410 28h155l28 48-70 56H390l-35-45zM650 18h140l70 64-42 58H670l-42-53zM850 25h125v130h-90l-42-48z"/>
      <path d="M10 210h170l42 52-70 68H0zM260 180h130l62 54-52 72H250l-35-58zM500 185h125l42 48-56 82H480l-28-58zM720 190h130l58 60-52 76H700l-30-72zM900 210h100v132H880l-32-65z"/>
      <path d="M20 410h120l45 60-58 65H0zM210 400h150l40 55-58 75H190l-35-60zM430 410h140l45 50-60 80H415l-40-65zM660 400h160l40 65-60 70H645l-35-70zM875 420h125v140H860l-25-68z"/>
      <path d="M40 620h160l35 55-50 70H20zM275 620h135l40 50-60 72H255l-30-55zM485 620h145l50 60-55 65H470l-35-62zM700 615h135l55 55-40 80H680l-30-60zM900 610h100v150H875l-30-72z"/>
    </g>
    <g fill="none" stroke="#0d1524" strokeWidth="24" strokeLinecap="round" opacity=".9">
      <path d="M-20 165C170 220 260 160 380 220S620 340 1020 260"/><path d="M100 780C170 600 280 540 400 420S650 200 770 -20"/><path d="M-20 520C160 480 270 540 420 600S740 650 1020 570"/><path d="M280 -20C330 140 430 230 500 360S620 600 690 780"/>
    </g>
    <g fill="none" stroke="#46536a" strokeWidth="3" strokeLinecap="round" opacity=".85">
      <path d="M-20 165C170 220 260 160 380 220S620 340 1020 260"/><path d="M100 780C170 600 280 540 400 420S650 200 770 -20"/><path d="M-20 520C160 480 270 540 420 600S740 650 1020 570"/><path d="M280 -20C330 140 430 230 500 360S620 600 690 780"/>
      <path d="M0 350L220 360 340 300 510 330 670 390 1000 370M120 0L180 190 330 310 350 500 300 760M520 0L580 180 720 300 790 470 830 760M0 680L250 600 440 540 620 540 900 620"/>
    </g>
    <g fill="none" stroke="#d99a52" strokeWidth="8" strokeLinecap="round"><path d="M-10 165C170 220 260 160 380 220S620 340 1020 260"/><path d="M-20 520C160 480 270 540 420 600S740 650 1020 570"/></g>
    <g fill="#dce5f3" fontSize="17" fontWeight="600" opacity=".7"><text x="160" y="190" transform="rotate(12 160 190)">GEC CIRCLE ROAD</text><text x="650" y="320" transform="rotate(-8 650 320)">CDA AVENUE</text><text x="430" y="590" transform="rotate(12 430 590)">AGRABAD ACCESS ROAD</text><text x="735" y="560" transform="rotate(-12 735 560)">AIRPORT ROAD</text></g>
    <g fill="#7d8da7" fontSize="12" opacity=".65"><text x="85" y="300">PANCHLAISH</text><text x="590" y="130">NASIRABAD</text><text x="800" y="460">MURADPUR</text><text x="210" y="700">AGRABAD</text></g>
  </svg>;
}

export default function MapDashboard() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(incidents[0]);
  const [query, setQuery] = useState('');
  const [showNotices, setShowNotices] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');
  const visible = useMemo(() => incidents.filter(item => (filter === 'all' || item.type === filter) && (item.title + item.detail).toLowerCase().includes(query.toLowerCase())), [filter, query]);

  return <div className="map-dashboard">
    <div className="map-heading"><div><p className="map-kicker">DRIVENUT COMMAND CENTER</p><h1>Live road monitor</h1><p>Community activity and road updates around Chattogram</p></div><div className="map-heading-actions"><span className="live-pill"><i/> Demo live view</span><button className="icon-button" aria-label="Settings"><Settings2 size={18}/></button><button className="profile-chip"><span>RM</span><b>Rakib M.</b><ChevronDown size={14}/></button></div></div>
    <div className="map-workspace">
      <div className="map-canvas">
        <div className="map-art-wrap" style={{transform: `scale(${zoom})`}}><MapArtwork/></div>
        <div className="map-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search road, driver or report..."/><kbd>⌘ K</kbd></div>
        <div className="map-filterbar">{[['all','All activity'],['driver','Drivers'],['alert','Road alerts'],['service','Services']].map(([value,label])=><button key={value} className={filter===value?'selected':''} onClick={()=>setFilter(value)}>{label}</button>)}</div>
        <div className="map-legend" aria-label="Map marker legend">
          <span><i className="legend-dot driver-dot"/> Drivers</span>
          <span><i className="legend-dot alert-dot"/> Road alerts</span>
          <span><i className="legend-dot service-dot"/> Services</span>
        </div>
        <div className="map-markers">{visible.map(item=><button key={item.id} title={item.title} onClick={()=>setSelected(item)} className={'map-marker '+item.type+' '+(selected?.id===item.id?'chosen':'')} style={{left:item.x+'%',top:item.y+'%'}}><MapPin size={17} fill="currentColor"/>{item.type==='driver'&&<span className="marker-pulse"/>}</button>)}</div>
        <div className="map-zoom"><button onClick={()=>setZoom(z=>Math.min(1.5,z+.1))} aria-label="Zoom in"><Plus size={18}/></button><span>{Math.round(zoom*100)}%</span><button onClick={()=>setZoom(z=>Math.max(.8,z-.1))} aria-label="Zoom out"><Minus size={18}/></button><button aria-label="Map layers"><Layers size={18}/></button></div>
        <div className="map-attribution">MAP PREVIEW · SAMPLE ROAD NETWORK · NOT LIVE GPS DATA</div>
        {selected&&<div className="selected-marker-card"><button className="close-card" onClick={()=>setSelected(null)} aria-label="Close"><X size={15}/></button><span className={'event-tag '+selected.type}>{selected.level}</span><b>{selected.title}</b><small>{selected.detail}</small><span className="event-id">{selected.id}</span></div>}
        <div className="map-location"><MapPin size={13}/> Chattogram, Bangladesh</div>
      </div>
      <aside className="map-sidepanels">
        <div className="overview-panel">
          <div className="panel-title"><div><span className="map-kicker">AREA OVERVIEW</span><h2>Chattogram region</h2></div><button className="icon-button" aria-label="More options"><SlidersHorizontal size={16}/></button></div>
          <div className="overview-tabs"><button className={activeTab==='overview'?'on':''} onClick={()=>setActiveTab('overview')}>Overview</button><button className={activeTab==='activity'?'on':''} onClick={()=>setActiveTab('activity')}>Activity</button><button className={activeTab==='safety'?'on':''} onClick={()=>setActiveTab('safety')}>Safety</button></div>
          {activeTab==='overview'?<div className="stat-grid"><div><Users/><strong>128</strong><small>Drivers nearby</small></div><div><AlertTriangle/><strong>06</strong><small>Road alerts</small></div><div><ShieldCheck/><strong>94%</strong><small>Safe routes</small></div><div><Activity/><strong>24</strong><small>Active updates</small></div></div>:activeTab==='activity'?<div className="panel-copy"><b>24 community updates</b><p>Recent reports and driver activity are shown on the map.</p></div>:<div className="panel-copy"><b>Safety status: Good</b><p>6 alerts need attention. Check the notification feed before travelling.</p></div>}
        </div>
        <div className="notifications-panel">
          <div className="panel-title"><div><span className="map-kicker">LIVE UPDATES</span><h2>Notifications <span className="notification-count">03</span></h2></div><button className="icon-button" onClick={()=>setShowNotices(v=>!v)} aria-label="Toggle notifications">{showNotices?<X size={16}/>:<Bell size={16}/>}</button></div>
          {showNotices&&<div className="notice-list">{notices.map(note=><button className="notice-item" key={note.id} onClick={()=>setSelected(incidents.find(i=>i.id.endsWith(note.id.slice(-2)))||incidents[0])}><div className="notice-top"><span className={'severity '+note.level.toLowerCase()}>{note.level}</span><small>{note.time}</small></div><b>{note.title}</b><p>{note.text}</p><small className="notice-id">{note.id}</small></button>)}</div>}
          <button className="all-updates" onClick={()=>{setFilter('alert');setShowNotices(true)}}>View all road alerts <ChevronRight size={15}/></button>
        </div>
        <div className="map-side-footer"><span><i/> System operational</span><span>Updated just now</span></div>
      </aside>
    </div>
    <div className="map-bottom-stats"><div><CarFront/><span><b>128</b><small>Drivers online</small></span></div><div><TrafficCone/><span><b>06</b><small>Road reports</small></span></div><div><Gauge/><span><b>42 km/h</b><small>Avg. traffic speed</small></span></div><div><CircleHelp/><span><b>Need help?</b><small>Visit community support</small></span></div></div>
  </div>;
}
