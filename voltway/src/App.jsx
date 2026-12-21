import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  Activity, BatteryCharging, Bell, CalendarDays, ChevronDown, CircleDollarSign,
  Clock3, CloudRain, Compass, CreditCard, Download, History, Home, Leaf,
  LogOut, MapPin, Menu, Moon, Navigation, QrCode, Search, Settings, ShieldCheck,
  Star, Sun, UserRound, Users, X, Zap, BarChart3, Plus, SlidersHorizontal,
  TrendingUp, AlertTriangle, CheckCircle2, ArrowRight, Eye, EyeOff
} from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { QRCodeSVG } from 'qrcode.react'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { stations, notificationsSeed } from './data'

const chartDemand = [
  { time: '6 AM', demand: 32, wait: 12 }, { time: '9 AM', demand: 48, wait: 18 },
  { time: '12 PM', demand: 76, wait: 26 }, { time: '3 PM', demand: 58, wait: 20 },
  { time: '6 PM', demand: 92, wait: 38 }, { time: '9 PM', demand: 62, wait: 16 },
]

function Logo({ compact = false }) {
  return <Link className="logo" to="/"><span className="logo-mark"><Zap size={18} fill="currentColor" /></span>{!compact && <span>VOLTWAY</span>}</Link>
}

function Header({ publicView = false, notifications, setNotifications }) {
  const [open, setOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const unread = Array.isArray(notifications) ? notifications.filter(n => n.unread).length : 0
  return (
    <header className={publicView ? 'topbar public' : 'topbar'}>
      <Logo />
      {publicView ? (
        <nav className={mobile ? 'nav-links open' : 'nav-links'}>
          <a href="#features">Features</a><a href="#how">How it works</a><a href="#about">About</a><a href="#faq">FAQ</a>
        </nav>
      ) : (
        <div className="header-search"><Search size={17}/><input aria-label="Search" placeholder="Search stations, bookings..." /></div>
      )}
      <div className="header-actions">
        {publicView ? (
          <><Link className="btn ghost" to="/login">Log in</Link><Link className="btn primary" to="/dashboard">Get started</Link></>
        ) : (
          <>
            <button className="icon-button" aria-label="Notifications" onClick={() => setOpen(!open)}><Bell size={19}/>{unread > 0 && <span className="badge">{unread}</span>}</button>
            {open && <div className="notification-popover">
              <div className="popover-head"><b>Notifications</b><button onClick={() => setNotifications(ns => ns.map(n => ({...n, unread:false})))}>Mark all read</button></div>
              {notifications.slice(0,4).map(n => <div className={`notice ${n.unread?'unread':''}`} key={n.id}><div className="notice-dot"/><div><b>{n.type}</b><p>{n.text}</p><small>{n.time}</small></div></div>)}
              <Link className="text-link" to="/notifications" onClick={() => setOpen(false)}>View notification center</Link>
            </div>}
            <Link className="avatar" to="/profile" aria-label="Open profile">GH</Link>
          </>
        )}
        <button className="mobile-menu" onClick={() => setMobile(!mobile)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button>
      </div>
    </header>
  )
}

function Sidebar() {
  const items = [
    ['/dashboard','Overview',Home], ['/stations','Find a station',MapPin], ['/journey','Journey planner',Navigation],
    ['/booking','Book a slot',CalendarDays], ['/qr','QR check-in',QrCode], ['/calculator','Cost calculator',CircleDollarSign],
    ['/analytics','Analytics',BarChart3], ['/history','Charging history',History], ['/reviews','Reviews',Star], ['/notifications','Notifications',Bell],
  ]
  return <aside className="sidebar">
    <nav>{items.map(([to,label,Icon]) => <NavLink key={to} to={to} className={({isActive})=>isActive?'active':''}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
    <div className="sidebar-bottom"><NavLink to="/profile"><Settings size={18}/><span>Settings</span></NavLink><NavLink to="/admin"><ShieldCheck size={18}/><span>Admin console</span></NavLink></div>
  </aside>
}

function AppLayout({ children, notifications, setNotifications }) {
  return <div className="app-shell"><Header notifications={notifications} setNotifications={setNotifications}/><Sidebar/><main className="main-content">{children}</main></div>
}

function Page({ title, subtitle, action, children }) {
  return <div className="page"><div className="page-heading"><div><p className="eyebrow">VOLTWAY PLATFORM</p><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</div>
}

function StatCard({ icon: Icon, label, value, change, tone='cyan' }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div><p>{label}</p><h3>{value}</h3>{change && <small><TrendingUp size={13}/> {change}</small>}</div></div>
}

function Landing() {
  return <div className="landing">
    <Header publicView/>
    <section className="hero-section">
      <div className="hero-copy"><div className="live-pill"><span/> LIVE DEMO NETWORK</div><h1>Charge smarter.<br/><em>Travel further.</em></h1><p>Intelligent charging, effortless booking and journey planning—built around your EV.</p><div className="hero-buttons"><Link className="btn primary large" to="/stations"><MapPin size={18}/> Find charging stations</Link><Link className="btn outline large" to="/booking">Book a charging slot</Link></div><div className="hero-trust"><div className="avatars"><span>AM</span><span>RK</span><span>SL</span></div><div><div className="stars">★★★★★</div><small>Trusted by EV drivers</small></div></div></div>
      <div className="hero-visual"><div className="charge-card"><div className="charge-status"><span><Zap size={14} fill="currentColor"/> Charging</span><b>82%</b></div><div className="battery-visual"><div style={{width:'82%'}}/><span></span></div><div className="charge-details"><div><small>Range</small><b>284 km</b></div><div><small>Time left</small><b>18 min</b></div><div><small>Cost</small><b>₹126</b></div></div></div><div className="station-card-float"><div className="station-pin"><Zap size={18}/></div><div><small>Nearest station</small><b>Voltway Central</b><p><span className="green-dot"/> Available · 2.4 km</p></div><ArrowRight size={18}/></div></div>
    </section>
    <section className="metric-strip"><div><b>2,500+</b><span>Demo stations</span></div><div><b>18,000+</b><span>Charging points</span></div><div><b>98%</b><span>Booking reliability</span></div><div><b>24/7</b><span>Smart monitoring</span></div></section>
    <section className="landing-section" id="features"><div className="section-title"><p className="eyebrow">BUILT FOR THE JOURNEY</p><h2>Everything your EV needs,<br/>in one intelligent platform.</h2></div><div className="feature-grid">{[
      [MapPin,'Find your charge','Real-time station discovery and availability filters.'],[Navigation,'Plan with confidence','Smart routes that account for range and charging stops.'],[BatteryCharging,'Optimize every charge','Cost estimates, battery insights and peak-hour guidance.']
    ].map(([Icon,title,text])=> <div className="feature-card" key={title}><div className="feature-icon"><Icon/></div><h3>{title}</h3><p>{text}</p><Link to="/dashboard">Explore <ArrowRight size={14}/></Link></div>)}</div></section>
    <section className="landing-section how" id="how"><div className="section-title"><p className="eyebrow">HOW IT WORKS</p><h2>Three steps to a better charge.</h2></div><div className="steps">{[['01','Discover','Find a nearby compatible station.'],['02','Reserve','Choose a time and charging connector.'],['03','Charge','Scan your QR and start charging.']].map(s=><div className="step" key={s[0]}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div></section>
    <section className="landing-section" id="about"><div className="about-panel"><div><p className="eyebrow">WHY VOLTWAY</p><h2>Better availability.<br/>Lower costs. Less waiting.</h2></div><div className="benefits"><p><CheckCircle2/> Live station status and estimated wait times</p><p><CheckCircle2/> Smart range and weather-aware recommendations</p><p><CheckCircle2/> Transparent, before-you-charge pricing</p></div></div></section>
    <section className="landing-section" id="faq"><div className="section-title"><p className="eyebrow">FAQ</p><h2>Frequently asked questions</h2></div><div className="faq-grid">{[
      ['Is the data in this demo real?','No. Stations, routes, prices and predictions are clearly labelled sample data.'],
      ['Can I reserve a charging slot?','Yes. The demo booking flow supports slot selection, confirmation and cancellation.'],
      ['Does VOLTWAY support QR check-in?','The interface provides a demo QR code and simulated verification.']
    ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <footer><Logo/><p>Smart Charging. Smarter Journeys.</p><div><Link to="/stations">Stations</Link><Link to="/dashboard">Dashboard</Link><Link to="/login">Login</Link></div><small>© 2026 VOLTWAY. Demo platform.</small></footer>
  </div>
}

function AuthPage({ mode='login' }) {
  const [show,setShow]=useState(false)
  const navigate=useNavigate()
  const submit=e=>{e.preventDefault(); navigate('/dashboard')}
  return <div className="auth-page"><div className="auth-brand"><Logo/><div className="auth-visual"><div className="orb"/><h2>Every journey starts<br/>with a smarter charge.</h2><p>Demo experience · no real credentials required</p></div></div><div className="auth-form-wrap"><form className="auth-form" onSubmit={submit}>
    <Link className="back-link" to="/">← Back to website</Link><h1>{mode==='login'?'Welcome back':mode==='register'?'Create your account':'Reset your password'}</h1><p>{mode==='login'?'Sign in to manage your EV charging journey.':mode==='register'?'Set up your VOLTWAY profile.':'Enter your email to receive a reset link.'}</p>
    {mode==='register'&&<label>Full name<input required placeholder="Aarav Mehta"/></label>}<label>Email address<input required type="email" placeholder="you@example.com"/></label>
    {mode!=='forgot'&&<label>Password<div className="password-field"><input required type={show?'text':'password'} placeholder="••••••••"/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff/>:<Eye/>}</button></div></label>}
    {mode==='login'&&<div className="form-row"><label className="check"><input type="checkbox"/> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>}
    <button className="btn primary full" type="submit">{mode==='login'?'Sign in':mode==='register'?'Create account':'Send reset link'} <ArrowRight size={16}/></button>
    {mode==='login'?<p className="auth-switch">New to VOLTWAY? <Link to="/register">Create account</Link></p>:mode==='register'?<p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>:<p className="auth-switch"><Link to="/login">Back to sign in</Link></p>}
  </form></div></div>
}

function DashboardLayout({notifications,setNotifications,children,title}) {
  return <AppLayout notifications={notifications} setNotifications={setNotifications}><Page title={title}>{children}</Page></AppLayout>
}

function Dashboard({notifications,setNotifications}) {
  return <DashboardLayout notifications={notifications} setNotifications={setNotifications} title="Good morning, Aarav"><p className="demo-label">Demo dashboard · Sample vehicle and charging data</p><div className="battery-banner"><div className="battery-ring"><div><b>82%</b><small>Battery</small></div></div><div><p>ESTIMATED RANGE</p><h2>284 km</h2><small>Based on demo vehicle efficiency</small></div><div className="banner-stats"><div><small>Battery capacity</small><b>60 kWh</b></div><div><small>Efficiency</small><b>6.2 km/kWh</b></div></div><Link className="btn outline" to="/battery">View battery</Link></div>
    <div className="stats-grid"><StatCard icon={Zap} label="Total sessions" value="48" change="+8.2%" tone="cyan"/><StatCard icon={BatteryCharging} label="Energy consumed" value="1,284 kWh" change="+12.4%" tone="purple"/><StatCard icon={CircleDollarSign} label="Total expenses" value="₹24,680" change="+4.8%" tone="green"/><StatCard icon={Clock3} label="Avg. waiting time" value="12 min" change="-3 min" tone="amber"/></div>
    <div className="dashboard-grid"><div className="panel wide"><div className="panel-head"><div><p>CHARGING ACTIVITY</p><h3>Weekly consumption</h3></div><select aria-label="Period"><option>Last 7 days</option><option>Last month</option></select></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartDemand}><defs><linearGradient id="demand" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#30d9ef" stopOpacity={0.35}/><stop offset="95%" stopColor="#30d9ef" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#253449"/><XAxis dataKey="time" stroke="#8291a5"/><YAxis stroke="#8291a5"/><Tooltip/><Area type="monotone" dataKey="demand" stroke="#30d9ef" fill="url(#demand)"/></AreaChart></ResponsiveContainer></div></div>
    <div className="panel"><div className="panel-head"><div><p>NEXT RESERVATION</p><h3>Upcoming booking</h3></div><QrCode size={18}/></div><div className="booking-mini"><span className="booking-icon"><Zap/></span><div><b>Voltway Central</b><p>Tomorrow · 10:30 AM</p><small><span className="green-dot"/> Confirmed · Demo</small></div></div><Link className="btn outline full" to="/qr">View QR code</Link></div></div>
    <div className="dashboard-grid bottom"><div className="panel wide"><div className="panel-head"><div><p>NEARBY NOW</p><h3>Recommended stations</h3></div><Link className="text-link" to="/stations">View all</Link></div><div className="station-list">{stations.slice(0,3).map(s=><div className="station-row" key={s.id}><div className="station-pin"><Zap size={16}/></div><div><b>{s.name}</b><p>{s.address}</p></div><div><b>{s.distance} km</b><small>{s.available} points free</small></div><Link className="btn small" to={`/stations/${s.id}`}>Details</Link></div>)}</div></div><div className="panel"><div className="panel-head"><div><p>RECENT</p><h3>Charging activity</h3></div></div>{[{n:'EcoHub Residency',d:'Today, 8:42 PM',v:'18.4 kWh',c:'₹332'}, {n:'Voltway Central',d:'18 Dec, 5:18 PM',v:'31.2 kWh',c:'₹561'}].map(x=><div className="activity" key={x.n}><span><BatteryCharging/></span><div><b>{x.n}</b><p>{x.d}</p></div><div><b>{x.v}</b><p>{x.c}</p></div></div>)}</div></div>
  </DashboardLayout>
}

function BatteryPage(){const [battery,setBattery]=useState(18);const [capacity,setCapacity]=useState(60);const [efficiency,setEfficiency]=useState(6.2);const range=(capacity*(battery/100)*efficiency).toFixed(0);return <DashboardLayout title="Battery monitor"><p className="demo-label">Manual estimate · Not connected to live vehicle telemetry</p><div className="two-col"><div className="panel"><h3>Vehicle inputs</h3><div className="form-grid"><label>Current battery (%)<input type="number" min="0" max="100" value={battery} onChange={e=>setBattery(Number(e.target.value))}/></label><label>Battery capacity (kWh)<input type="number" value={capacity} onChange={e=>setCapacity(Number(e.target.value))}/></label><label>Efficiency (km/kWh)<input type="number" step=".1" value={efficiency} onChange={e=>setEfficiency(Number(e.target.value))}/></label><label>Current location<input defaultValue="Indiranagar, Bengaluru"/></label></div></div><div className="panel estimate"><div className="big-battery"><div style={{height:`${Math.min(battery,100)}%`}}/><span>{battery}%</span></div><p>ESTIMATED REMAINING RANGE</p><h2>{range} km</h2>{battery<20&&<div className="warning"><AlertTriangle/> Low battery: consider charging soon.</div>}<Link className="btn primary" to="/stations">Find nearby charging</Link></div></div></DashboardLayout>}

function StationsPage() {
  const [query,setQuery]=useState('');const [status,setStatus]=useState('All');const [sort,setSort]=useState('distance')
  const filtered=useMemo(()=>stations.filter(s=>(status==='All'||s.status===status)&&(`${s.name} ${s.city}`.toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>sort==='price'?a.price-b.price:sort==='rating'?b.rating-a.rating:a.distance-b.distance),[query,status,sort])
  return <DashboardLayout title="Find charging stations"><p className="demo-label">Sample stations · Map and availability data are illustrative</p><div className="finder-toolbar"><div className="search-box"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search city or station name"/></div><button className="btn outline"><Navigation size={16}/> Use current location</button><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Available</option><option>Limited Availability</option><option>Full</option><option>Out of Service</option></select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="distance">Nearest first</option><option value="price">Lowest cost</option><option value="rating">Highest rating</option></select></div><div className="finder-layout"><div className="station-results">{filtered.map(s=><div className="station-card" key={s.id}><div className="station-card-head"><div className="station-pin"><Zap/></div><div><h3>{s.name}</h3><p><MapPin size={13}/>{s.address}</p></div><div className={`status ${s.status==='Available'?'available':s.status==='Full'?'full':'limited'}`}>{s.status}</div></div><div className="station-facts"><div><small>Distance</small><b>{s.distance} km</b></div><div><small>Charging</small><b>{s.speed}</b></div><div><small>Available</small><b>{s.available}/{s.points}</b></div><div><small>Wait</small><b>{s.wait} min</b></div></div><div className="station-card-foot"><b>₹{s.price}/kWh</b><span><Star size={14} fill="currentColor"/> {s.rating}</span><Link className="btn primary small" to={`/stations/${s.id}`}>View station</Link></div></div>)}</div><div className="map-panel"><MapContainer center={[12.9716,77.5946]} zoom={11} style={{height:'100%',width:'100%'}}><TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap"/>{stations.map(s=><Marker position={[s.lat,s.lng]} key={s.id}><Popup><b>{s.name}</b><br/>Demo station · {s.available} available</Popup></Marker>)}</MapContainer></div></div></DashboardLayout>
}

function StationDetail(){
 const {id}=useParams(); const station=stations.find(s=>String(s.id)===id)||stations[0]
 return <DashboardLayout title={station.name}><p className="demo-label">Demo station profile · Live connectivity not enabled</p><div className="detail-layout"><div><div className="station-hero"><div className="station-hero-bg"><Zap/></div><div className="station-hero-info"><div className={`status ${station.status==='Available'?'available':'limited'}`}>{station.status}</div><h2>{station.address}</h2><p>{station.distance} km away · {station.speed} · {station.connector}</p></div></div><div className="panel detail-facts"><div><small>Available points</small><b>{station.available} / {station.points}</b></div><div><small>Estimated wait</small><b>{station.wait} min</b></div><div><small>Price</small><b>₹{station.price}/kWh</b></div><div><small>Rating</small><b><Star size={15} fill="currentColor"/> {station.rating}</b></div></div></div><div className="panel booking-panel"><h3>Reserve a slot</h3><label>Connector<select><option>CCS2</option><option>CHAdeMO</option><option>Type 2</option></select></label><label>Date<input type="date" defaultValue="2026-12-22"/></label><label>Arrival time<input type="time" defaultValue="10:30"/></label><Link className="btn primary full" to="/booking">Continue to booking</Link></div></div></DashboardLayout>
}

function BookingPage({notifications,setNotifications}) {
 const [selected,setSelected]=useState(2);const [time,setTime]=useState('10:30');const [confirmed,setConfirmed]=useState(false)
 const slots=['Available','Available','Booked','Available','Occupied','Available','Under Maintenance','Available','Available','Booked','Available','Available']
 const confirm=()=>{setConfirmed(true);setNotifications(n=>[{id:Date.now(),type:'Booking successful',text:'Demo reservation confirmed at Voltway Central.',time:'Just now',unread:true,icon:'calendar'},...n])}
 if(confirmed) return <DashboardLayout notifications={notifications} setNotifications={setNotifications} title="Booking confirmed"><div className="confirmation"><div className="success-mark"><CheckCircle2/></div><p className="demo-label">Confirmed demo reservation · Not a verified station booking</p><h2>Your charging slot is reserved.</h2><div className="qr-ticket"><QRCodeSVG value="VOLTWAY-DEMO-BK-2026-1042" size={150}/><div><small>BOOKING ID</small><h3>VW-2026-1042</h3><p><b>Voltway Central</b><br/>22 Dec 2026 · {time}<br/>CCS2 · 45 minutes</p></div></div><div className="confirmation-actions"><Link className="btn primary" to="/qr">View QR check-in</Link><button className="btn outline" onClick={()=>setConfirmed(false)}>Cancel reservation</button></div></div></DashboardLayout>
 return <DashboardLayout notifications={notifications} setNotifications={setNotifications} title="Advance slot booking"><p className="demo-label">Select an available slot · Duplicate demo reservations are prevented</p><div className="booking-layout"><div className="panel"><div className="booking-steps"><span className="done">1 Station</span><span className="active">2 Slot</span><span>3 Review</span></div><div className="form-grid"><label>Charging station<select><option>Voltway Central</option>{stations.slice(1).map(s=><option key={s.id}>{s.name}</option>)}</select></label><label>Date<input type="date" defaultValue="2026-12-22"/></label><label>Arrival time<input type="time" value={time} onChange={e=>setTime(e.target.value)}/></label><label>Connector<select><option>CCS2</option><option>CHAdeMO</option><option>Type 2</option></select></label></div><h3>Select an arrival slot</h3><div className="slot-grid">{slots.map((s,i)=><button disabled={s!=='Available'} className={`slot ${s==='Available'?'available':s.toLowerCase().replaceAll(' ','-')} ${selected===i?'selected':''}`} key={i} onClick={()=>setSelected(i)}><span>{9+(i*.5).toString().replace('.0','')}:00</span><small>{s}</small></button>)}</div></div><div className="panel review"><h3>Booking summary</h3><div className="review-line"><span>Station</span><b>Voltway Central</b></div><div className="review-line"><span>Date</span><b>22 Dec 2026</b></div><div className="review-line"><span>Arrival</span><b>{time}</b></div><div className="review-line"><span>Duration</span><b>45 min</b></div><div className="cost-breakdown"><span>Estimated electricity</span><b>24.0 kWh</b><span>Demo station price</span><b>₹18/kWh</b><span className="total">Estimated cost</span><b className="total">₹432</b></div><button className="btn primary full" onClick={confirm}>Confirm reservation</button></div></div></DashboardLayout>
}

function JourneyPage(){
 const [start,setStart]=useState('Indiranagar');const [destination,setDestination]=useState('Kempegowda Airport')
 return <DashboardLayout title="Smart journey planner"><p className="demo-label">Demo route · No real navigation or turn-by-turn data</p><div className="journey-layout"><div className="panel route-form"><h3>Plan your journey</h3><label>Starting location<div className="input-icon"><MapPin/><input value={start} onChange={e=>setStart(e.target.value)}/></div></label><label>Destination<div className="input-icon"><Navigation/><input value={destination} onChange={e=>setDestination(e.target.value)}/></div></label><div className="form-grid"><label>Battery %<input type="number" defaultValue="64"/></label><label>Efficiency km/kWh<input type="number" defaultValue="6.2"/></label></div><button className="btn primary full" onClick={()=>{}}>Calculate demo route</button></div><div className="panel journey-map"><MapContainer center={[13.02,77.66]} zoom={10} style={{height:'100%',width:'100%'}}><TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>{[stations[0],stations[3]].map(s=><Marker position={[s.lat,s.lng]} key={s.id}><Popup>{s.name}</Popup></Marker>)}</MapContainer></div></div><div className="route-summary"><div><small>DEMO DISTANCE</small><b>32.8 km</b></div><div><small>EST. JOURNEY</small><b>48 min</b></div><div><small>BATTERY USED</small><b>18%</b></div><div><small>EST. ARRIVAL</small><b>3:42 PM</b></div></div><div className="panel"><h3>Recommended charging stops</h3><div className="station-row"><div className="station-pin"><Zap/></div><div><b>Voltway Central</b><p>After approximately 18 km</p></div><div><b>18 min</b><small>Recommended stop</small></div><Link className="btn outline" to="/booking">Book this stop</Link></div></div></DashboardLayout>
}

function CalculatorPage(){
 const [current,setCurrent]=useState(35);const [target,setTarget]=useState(80);const [capacity,setCapacity]=useState(60);const [price,setPrice]=useState(18);const [power,setPower]=useState(150)
 const kwh=Math.max(0,capacity*(target-current)/100);const cost=kwh*price;const duration=power>0?kwh/power*60:0
 return <DashboardLayout title="Charging cost calculator"><p className="demo-label">Before-charge estimate · Final cost depends on charger and billing</p><div className="two-col"><div className="panel"><h3>Charging inputs</h3><div className="form-grid"><label>Current battery %<input type="number" value={current} onChange={e=>setCurrent(+e.target.value)}/></label><label>Target battery %<input type="number" value={target} onChange={e=>setTarget(+e.target.value)}/></label><label>Battery capacity kWh<input type="number" value={capacity} onChange={e=>setCapacity(+e.target.value)}/></label><label>Price per kWh ₹<input type="number" value={price} onChange={e=>setPrice(+e.target.value)}/></label><label>Charger power kW<input type="number" value={power} onChange={e=>setPower(+e.target.value)}/></label></div></div><div className="panel calculator-result"><p>ENERGY REQUIRED</p><h2>{kwh.toFixed(1)} kWh</h2><p>ESTIMATED COST</p><h2>₹{cost.toFixed(0)}</h2><p>EST. CHARGING TIME</p><h3>{duration.toFixed(0)} min</h3><div className="cost-breakdown"><span>Capacity × battery difference</span><b>{kwh.toFixed(1)} kWh</b><span>× Demo price</span><b>₹{price}/kWh</b></div></div></div><div className="panel"><h3>Station cost comparison</h3><div className="comparison">{stations.slice(0,3).map(s=><div key={s.id}><span>{s.name}</span><b>₹{(kwh*s.price).toFixed(0)}</b><small>{s.price}/kWh · {s.distance} km</small></div>)}</div></div></DashboardLayout>
}

function AnalyticsPage(){
 return <DashboardLayout title="Peak-hour analytics"><p className="demo-label">Demo demand forecasts · ML model not connected</p><div className="analytics-filters"><select><option>All stations</option>{stations.map(s=><option key={s.id}>{s.name}</option>)}</select><select><option>Last 7 days</option><option>Last 30 days</option></select></div><div className="dashboard-grid"><div className="panel wide"><div className="panel-head"><div><p>DEMAND PATTERN</p><h3>Busy vs. less busy hours</h3></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartDemand}><CartesianGrid strokeDasharray="3 3" stroke="#253449"/><XAxis dataKey="time" stroke="#8291a5"/><YAxis stroke="#8291a5"/><Tooltip/><Bar dataKey="demand" fill="#30d9ef" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div><div className="panel"><div className="panel-head"><p>PREDICTED PEAK</p></div><div className="peak"><small>Next peak period</small><h2>6:00–7:30 PM</h2><div className="warning"><TrendingUp/> High demo demand expected</div></div></div></div><div className="dashboard-grid"><div className="panel"><div className="panel-head"><p>WAITING-TIME TREND</p></div><div className="chart small-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartDemand}><CartesianGrid strokeDasharray="3 3" stroke="#253449"/><XAxis dataKey="time" stroke="#8291a5"/><YAxis stroke="#8291a5"/><Tooltip/><Line type="monotone" dataKey="wait" stroke="#a78bfa" strokeWidth={3}/></LineChart></ResponsiveContainer></div></div><div className="panel"><div className="panel-head"><p>WEATHER VS. DEMAND</p></div><div className="weather-mini"><CloudRain/><div><b>24°C · Light rain</b><p>Demo weather · 68% rain probability</p></div><b className="green-text">+12% demand</b></div></div></div></DashboardLayout>
}

function QRPage(){
 const [scanning,setScanning]=useState(false)
 return <DashboardLayout title="QR check-in"><p className="demo-label">Demo verification only · Real check-in requires backend validation</p><div className="two-col"><div className="panel qr-page-card"><div className="qr-status"><span className="green-dot"/> Reservation confirmed</div><QRCodeSVG value="VOLTWAY-DEMO-BK-2026-1042" size={220}/><h3>VW-2026-1042</h3><p>Voltway Central</p><small>22 Dec 2026 · 10:30 AM · CCS2</small></div><div className="panel scan-panel"><h3>Scan booking QR</h3><div className={`scanner ${scanning?'active':''}`}><div className="scan-frame"><QrCode/></div></div><button className="btn primary full" onClick={()=>setScanning(!scanning)}>{scanning?'Stop scanner':'Enable camera scanner'}</button><p className="demo-label">Camera access is simulated in this demo.</p><button className="btn outline full" onClick={()=>alert('Demo QR verified: VW-2026-1042')}>Simulate verification</button></div></div></DashboardLayout>
}

function NotificationsPage({notifications,setNotifications}){
 const [preferences,setPreferences]=useState(true)
 const remove=id=>setNotifications(n=>n.filter(x=>x.id!==id))
 return <DashboardLayout title="Notifications"><div className="notification-layout"><div className="panel notification-center"><div className="panel-head"><h3>Recent notifications</h3><button className="text-link" onClick={()=>setNotifications(n=>n.map(x=>({...x,unread:false})))}>Mark all as read</button></div>{notifications.map(n=><div className={`notification-row ${n.unread?'unread':''}`} key={n.id}><div className="notice-dot"/><div><b>{n.type}</b><p>{n.text}</p><small>{n.time}</small></div><button aria-label="Delete notification" onClick={()=>remove(n.id)}><X/></button></div>)}</div><div className="panel preferences"><h3>Notification preferences</h3>{['Booking updates','Low battery warnings','Waiting-time changes','Station availability','Charging reminders'].map(x=><label className="toggle-row" key={x}><span>{x}</span><input type="checkbox" defaultChecked/><i/></label>)}<button className="btn outline full" onClick={()=>setPreferences(!preferences)}>Browser notifications {preferences?'on':'off'}</button></div></div></DashboardLayout>
}

function HistoryPage(){
 const history=[['VW-2026-0981','Voltway Central','18 Dec 2026','5:18 PM','6:06 PM','31.2 kWh','48 min','₹561'],['VW-2026-0912','EcoHub Residency','12 Dec 2026','8:42 PM','9:15 PM','18.4 kWh','33 min','₹332'],['VW-2026-0833','GreenGrid ORR','06 Dec 2026','11:05 AM','11:38 AM','24.8 kWh','33 min','₹422']]
 return <DashboardLayout title="Charging history"><div className="history-toolbar"><div className="search-box"><Search/><input placeholder="Search booking or station"/></div><select><option>All stations</option><option>Voltway Central</option></select><select><option>December 2026</option><option>November 2026</option></select><button className="btn outline" onClick={()=>{const csv='Booking,Station,Date,Start,End,kWh,Duration,Cost\n'+history.map(r=>r.join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='voltway-history.csv';a.click()}}><Download size={16}/> Export CSV</button></div><div className="stats-grid history-stats"><StatCard icon={Zap} label="Demo sessions" value="48" tone="cyan"/><StatCard icon={BatteryCharging} label="Energy consumed" value="1,284 kWh" tone="purple"/><StatCard icon={CircleDollarSign} label="Total spent" value="₹24,680" tone="green"/></div><div className="panel table-panel"><table><thead><tr><th>Booking ID</th><th>Station</th><th>Date</th><th>Time</th><th>Energy</th><th>Duration</th><th>Cost</th></tr></thead><tbody>{history.map(r=><tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}–{r[4]}</td><td>{r[5]}</td><td>{r[6]}</td><td><b>{r[7]}</b></td></tr>)}</tbody></table></div><div className="panel"><div className="panel-head"><h3>Monthly expenditure</h3></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={[{m:'Jul',v:1800},{m:'Aug',v:2400},{m:'Sep',v:2100},{m:'Oct',v:3200},{m:'Nov',v:2900},{m:'Dec',v:3800}]}><CartesianGrid strokeDasharray="3 3" stroke="#253449"/><XAxis dataKey="m" stroke="#8291a5"/><YAxis stroke="#8291a5"/><Tooltip/><Area type="monotone" dataKey="v" stroke="#30d9ef" fill="#30d9ef22"/></AreaChart></ResponsiveContainer></div></div></DashboardLayout>
}

function ReviewsPage(){
 const [rating,setRating]=useState(5);const [review,setReview]=useState('')
 const [reviews,setReviews]=useState([{name:'Rohan K.',rating:5,text:'Fast charging and a very smooth booking experience.',station:'Voltway Central',demo:true},{name:'Meera S.',rating:4,text:'Good availability, though the evening wait can vary.',station:'EcoHub Residency',demo:true}])
 const submit=e=>{e.preventDefault(); if(review.trim()){setReviews(r=>[{name:'Aarav M.',rating,text:review,station:'Voltway Central',demo:false},...r]);setReview('')}}
 return <DashboardLayout title="Ratings and reviews"><p className="demo-label">Demo ratings and sample reviews</p><div className="two-col"><div className="panel review-form"><h3>Leave a review</h3><label>Station<select><option>Voltway Central</option>{stations.slice(1).map(s=><option key={s.id}>{s.name}</option>)}</select></label><label>Your rating</label><div className="star-picker">{[1,2,3,4,5].map(n=><button key={n} onClick={()=>setRating(n)} aria-label={`${n} stars`}><Star fill={n<=rating?'currentColor':'none'} /></button>)}</div><label>Your review<textarea value={review} onChange={e=>setReview(e.target.value)} placeholder="Share your demo experience..."/></label><button className="btn primary" onClick={submit}>Submit review</button></div><div><div className="rating-summary panel"><div><h2>4.8</h2><div className="stars">★★★★★</div><p>From 126 demo ratings</p></div></div><div className="review-list">{reviews.map((r,i)=><div className="panel review-card" key={i}><div className="review-avatar">{r.name[0]}</div><div><b>{r.name}</b>{r.demo&&<small className="demo-tag">Sample review</small>}<div className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div><p>{r.text}</p><small>{r.station}</small></div></div>)}</div></div></div></DashboardLayout>
}

function ProfilePage(){
 const [dark,setDark]=useState(true)
 return <DashboardLayout title="Profile and settings"><div className="profile-layout"><div className="panel profile-card"><div className="profile-avatar">GH</div><h3>Aarav Mehta</h3><p>aarav.demo@example.com</p><span className="status available">Demo account</span></div><div className="panel"><h3>Personal information</h3><div className="form-grid"><label>Full name<input defaultValue="Aarav Mehta"/></label><label>Email<input type="email" defaultValue="aarav.demo@example.com"/></label><label>Phone<input defaultValue="+91 98765 43210"/></label></div></div><div className="panel"><h3>Vehicle information</h3><div className="form-grid"><label>Vehicle model<input defaultValue="Tata Nexon EV"/></label><label>Battery capacity<input defaultValue="60 kWh"/></label><label>Efficiency<input defaultValue="6.2 km/kWh"/></label><label>Preferred connector<select><option>CCS2</option><option>CHAdeMO</option></select></label></div></div><div className="panel"><h3>Preferences</h3><label className="toggle-row"><span>Dark theme</span><input type="checkbox" checked={dark} onChange={e=>setDark(e.target.checked)} /><i/></label><label className="toggle-row"><span>Charging reminders</span><input type="checkbox" defaultChecked/><i/></label><label className="toggle-row"><span>Low battery alerts</span><input type="checkbox" defaultChecked/><i/></label></div></div><div className="profile-actions"><button className="btn primary">Save changes</button><Link className="btn outline" to="/login"><LogOut/> Log out</Link></div></DashboardLayout>
}

function AdminPage(){
 const [tab,setTab]=useState('Overview')
 return <DashboardLayout title="Admin console"><div className="admin-tabs">{['Overview','Stations','Bookings','Users','Reviews'].map(t=><button className={tab===t?'active':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div><p className="demo-label">Protected route preview · Role-based authorization must be enforced by the backend</p><div className="stats-grid"><StatCard icon={Users} label="Registered users" value="18,420" change="+6.2%" tone="cyan"/><StatCard icon={MapPin} label="Charging stations" value="248" change="+12" tone="purple"/><StatCard icon={Zap} label="Occupied points" value="1,284" tone="amber"/><StatCard icon={CircleDollarSign} label="Monthly revenue" value="₹18.6L" change="+9.8%" tone="green"/></div><div className="dashboard-grid"><div className="panel wide"><div className="panel-head"><div><p>REVENUE OVERVIEW</p><h3>Weekly revenue</h3></div><button className="btn outline small"><Plus/> Add station</button></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{d:'Mon',v:42},{d:'Tue',v:58},{d:'Wed',v:51},{d:'Thu',v:72},{d:'Fri',v:68},{d:'Sat',v:88},{d:'Sun',v:76}]}><CartesianGrid strokeDasharray="3 3" stroke="#253449"/><XAxis dataKey="d" stroke="#8291a5"/><YAxis stroke="#8291a5"/><Tooltip/><Bar dataKey="v" fill="#30d9ef" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div><div className="panel"><div className="panel-head"><p>OPERATIONS</p><h3>Station status</h3></div><div className="operations"><p><span className="green-dot"/> Available points <b>1,842</b></p><p><span className="amber-dot"/> Limited stations <b>38</b></p><p><span className="red-dot"/> Out of service <b>12</b></p><p><span className="purple-dot"/> Open bookings <b>684</b></p></div></div></div></DashboardLayout>
}

function NotFound(){
 return <div className="not-found"><Logo/><h1>Route not found</h1><p>This VOLTWAY page could not be located.</p><Link className="btn primary" to="/">Return home</Link></div>
}

function App(){
 const [notifications,setNotifications]=useState(notificationsSeed)
 return <Routes>
  <Route path="/" element={<Landing/>}/>
  <Route path="/login" element={<AuthPage mode="login"/>}/>
  <Route path="/register" element={<AuthPage mode="register"/>}/>
  <Route path="/forgot-password" element={<AuthPage mode="forgot"/>}/>
  <Route path="/dashboard" element={<Dashboard notifications={notifications} setNotifications={setNotifications}/>}/>
  <Route path="/battery" element={<BatteryPage/>}/>
  <Route path="/stations" element={<StationsPage/>}/>
  <Route path="/stations/:id" element={<StationDetail/>}/>
  <Route path="/journey" element={<JourneyPage/>}/>
  <Route path="/booking" element={<BookingPage notifications={notifications} setNotifications={setNotifications}/>}/>
  <Route path="/qr" element={<QRPage/>}/>
  <Route path="/calculator" element={<CalculatorPage/>}/>
  <Route path="/analytics" element={<AnalyticsPage/>}/>
  <Route path="/notifications" element={<NotificationsPage notifications={notifications} setNotifications={setNotifications}/>}/>
  <Route path="/history" element={<HistoryPage/>}/>
  <Route path="/reviews" element={<ReviewsPage/>}/>
  <Route path="/profile" element={<ProfilePage/>}/>
  <Route path="/admin" element={<AdminPage/>}/>
  <Route path="*" element={<NotFound/>}/>
 </Routes>
}

export default App

