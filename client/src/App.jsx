import { useEffect, useState } from "react";
import { Activity, AlertCircle, ArrowUpRight, CheckCircle2, ClipboardList, LogOut, Plus, Search, ShieldCheck, Trash2, X } from "lucide-react";
import api from "./api";

const emptyForm = { title: "", description: "", category: "Technical", priority: "Medium" };
const statusClass = s => s.toLowerCase().replace(" ", "-");
function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [auth, setAuth] = useState({ name: "", email: "", password: "" });
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, inProgress: 0, resolved: 0 });
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => { const saved = localStorage.getItem("resolveit_user"); if (saved) { try { setUser(JSON.parse(saved)); } catch { localStorage.removeItem("resolveit_user"); } } }, []);
  useEffect(() => { if (user) refresh(); }, [user, filter]);
  async function refresh() {
    try {
      const [list, summary] = await Promise.all([
        api.get("/complaints", { params: filter === "All" ? {} : { status: filter } }),
        api.get("/complaints/stats")
      ]);
      setItems(list.data.complaints); setStats(summary.data);
    } catch (e) { setError(e.response?.data?.message || "Could not load complaints."); }
  }
  async function submitAuth(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const { data } = await api.post(endpoint, auth);
      localStorage.setItem("resolveit_token", data.token); localStorage.setItem("resolveit_user", JSON.stringify(data.user));
      setUser(data.user); setAuth({ name: "", email: "", password: "" });
    } catch (e) { setError(e.response?.data?.message || "Authentication failed."); }
    finally { setBusy(false); }
  }
  function logout() { localStorage.removeItem("resolveit_token"); localStorage.removeItem("resolveit_user"); setUser(null); setItems([]); }
  function openNew() { setEditing(null); setForm(emptyForm); setError(""); setShowForm(true); }
  function openEdit(item) { setEditing(item._id); setForm({ title: item.title, description: item.description, category: item.category, priority: item.priority }); setError(""); setShowForm(true); }
  async function saveComplaint(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      if (editing) await api.patch(`/complaints/${editing}`, form); else await api.post("/complaints", form);
      setShowForm(false); setForm(emptyForm); setEditing(null); setNotice(editing ? "Complaint updated successfully." : "Complaint submitted successfully.");
      await refresh(); setTimeout(() => setNotice(""), 3000);
    } catch (e) { setError(e.response?.data?.message || "Could not save complaint."); }
    finally { setBusy(false); }
  }
  async function changeStatus(item, status) {
    try { await api.patch(`/complaints/${item._id}`, { status }); await refresh(); }
    catch (e) { setError(e.response?.data?.message || "Status update failed."); }
  }
  async function remove(item) {
    if (!window.confirm("Delete this complaint permanently?")) return;
    try { await api.delete(`/complaints/${item._id}`); await refresh(); setNotice("Complaint deleted."); setTimeout(() => setNotice(""), 2500); }
    catch (e) { setError(e.response?.data?.message || "Delete failed."); }
  }
  const visible = items.filter(x => `${x.title} ${x.description} ${x.category}`.toLowerCase().includes(search.toLowerCase()));

  if (!user) return <main className="auth-wrap"><div className="auth-card"><div className="brand-mark"><ShieldCheck size={24}/></div><p className="eyebrow">COMPLAINT MANAGEMENT</p><h1>ResolveIt</h1><p className="muted">A clearer path from issue to resolution.</p>
    <div className="auth-tabs"><button className={authMode === "login" ? "active" : ""} onClick={() => {setAuthMode("login");setError("");}}>Sign in</button><button className={authMode === "register" ? "active" : ""} onClick={() => {setAuthMode("register");setError("");}}>Create account</button></div>
    <form onSubmit={submitAuth} className="stack">{authMode === "register" && <label>Full name<input required minLength="2" maxLength="60" value={auth.name} onChange={e => setAuth({...auth,name:e.target.value})} placeholder="Your name"/></label>}<label>Email address<input required type="email" value={auth.email} onChange={e => setAuth({...auth,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input required minLength={authMode === "register" ? 8 : 1} type="password" value={auth.password} onChange={e => setAuth({...auth,password:e.target.value})} placeholder="At least 8 characters"/></label>{error && <p className="error">{error}</p>}<button className="primary full" disabled={busy}>{busy ? "Please wait…" : authMode === "login" ? "Sign in" : "Create account"} <ArrowUpRight size={17}/></button></form>
    <p className="tiny muted">New accounts are created with standard user access.</p></div></main>;

  return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark"><ShieldCheck size={22}/></div><span>ResolveIt</span></div><div className="side-label">WORKSPACE</div><div className="nav-item selected"><ClipboardList size={18}/> Complaints</div><div className="side-bottom"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div className="user-meta"><strong>{user.name}</strong><small>{user.role}</small></div><button className="icon-btn" title="Sign out" onClick={logout}><LogOut size={18}/></button></div></aside>
    <main className="main"><header className="topbar"><div><p className="eyebrow">OVERVIEW</p><h1>Complaint dashboard</h1></div><button className="primary" onClick={openNew}><Plus size={18}/> New complaint</button></header>
      {error && <div className="alert"><AlertCircle size={17}/>{error}<button onClick={() => setError("")}><X size={16}/></button></div>}{notice && <div className="notice"><CheckCircle2 size={17}/>{notice}</div>}
      <section className="stats-grid"><Stat icon={<ClipboardList/>} label="Total complaints" value={stats.total} tone="blue"/><Stat icon={<AlertCircle/>} label="Open" value={stats.open} tone="orange"/><Stat icon={<Activity/>} label="In progress" value={stats.inProgress} tone="purple"/><Stat icon={<CheckCircle2/>} label="Resolved" value={stats.resolved} tone="green"/></section>
      <section className="panel"><div className="panel-head"><div><h2>All complaints</h2><p className="muted">Track and manage submitted issues.</p></div><div className="searchbox"><Search size={17}/><input placeholder="Search complaints…" value={search} onChange={e => setSearch(e.target.value)}/></div></div>
      <div className="filters">{["All","Open","In Progress","Resolved","Rejected"].map(s=><button key={s} className={filter===s?"filter active":"filter"} onClick={()=>setFilter(s)}>{s}</button>)}</div>
      {visible.length === 0 ? <div className="empty"><ClipboardList size={34}/><h3>No complaints found</h3><p>{search ? "Try a different search term." : "Create your first complaint to get started."}</p>{!search && <button className="primary" onClick={openNew}><Plus size={16}/> Create complaint</button>}</div> :
      <div className="table-wrap"><table><thead><tr><th>COMPLAINT</th><th>CATEGORY</th><th>PRIORITY</th><th>STATUS</th><th>CREATED</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(item=><tr key={item._id}><td><strong>{item.title}</strong><small className="description">{item.description}</small>{user.role==="admin" && <small className="muted">By {item.createdBy?.name || "User"}</small>}</td><td>{item.category}</td><td><span className={`priority ${item.priority.toLowerCase()}`}>{item.priority}</span></td><td>{user.role==="admin" ? <select className={`status-select ${statusClass(item.status)}`} value={item.status} onChange={e=>changeStatus(item,e.target.value)}><option>Open</option><option>In Progress</option><option>Resolved</option><option>Rejected</option></select> : <span className={`status ${statusClass(item.status)}`}>{item.status}</span>}</td><td>{new Date(item.createdAt).toLocaleDateString()}</td><td><div className="actions"><button className="text-btn" onClick={()=>openEdit(item)} disabled={user.role!=="admin" && item.status!=="Open"}>Edit</button><button className="icon-btn danger" onClick={()=>remove(item)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
      </section><footer>ResolveIt · Built with MongoDB, Express, React and Node.js</footer>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false);}}><div className="modal"><div className="modal-head"><div><p className="eyebrow">{editing?"UPDATE":"NEW"}</p><h2>{editing?"Edit complaint":"Submit a complaint"}</h2></div><button className="icon-btn" onClick={()=>setShowForm(false)}><X/></button></div><form onSubmit={saveComplaint} className="stack"><label>Title<input required minLength="5" maxLength="100" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Briefly describe the issue"/></label><label>Description<textarea required minLength="10" maxLength="2000" rows="5" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Add details that will help us resolve it"/></label><div className="two-col"><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["Technical","Billing","Service","Delivery","Other"].map(x=><option key={x}>{x}</option>)}</select></label><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{["Low","Medium","High"].map(x=><option key={x}>{x}</option>)}</select></label></div>{error && <p className="error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary" disabled={busy}>{busy?"Saving…":editing?"Save changes":"Submit complaint"}</button></div></form></div></div>}
  </div>;
}
function Stat({icon,label,value,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></div>; }
export default App;