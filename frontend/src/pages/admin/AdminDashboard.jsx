import { useEffect, useState } from 'react';
import { Users, FolderKanban, CheckSquare, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import StatsCard from '../../components/dashboard/StatsCard';
import { getUsers } from '../../services/userService';
import { getProjects } from '../../services/projectService';
import Spinner from '../../components/common/Spinner';
import Avatar from '../../components/common/Avatar';
import { useNavigate } from 'react-router-dom';

const ROLE_CONFIG = {
  admin:     { color: '#f87171', bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.2)'   },
  manager:   { color: '#a78bfa', bg: 'rgba(139,92,246,0.1)',  border: 'rgba(139,92,246,0.2)'  },
  developer: { color: '#60a5fa', bg: 'rgba(59,130,246,0.1)',  border: 'rgba(59,130,246,0.2)'  },
};

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getUsers(), getProjects()])
      .then(([u, p]) => { setUsers(u.data.data); setProjects(p.data.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{display:'flex',justifyContent:'center',padding:80}}><Spinner size="lg" /></div>;

  const roleCount = (role) => users.filter(u => u.role === role).length;

  return (
    <div className="fade-in" style={{padding:'28px 32px',maxWidth:1300,margin:'0 auto'}}>
      <div style={{marginBottom:28}}>
        <h1 style={{fontSize:'1.5rem',fontWeight:800,color:'white',letterSpacing:'-0.03em'}}>Admin Dashboard</h1>
        <p style={{fontSize:'0.85rem',color:'var(--text-secondary)',marginTop:2}}>System overview and user management</p>
      </div>

      <div className="stagger" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:14,marginBottom:24}}>
        <StatsCard title="Total Users" value={users.length} icon={Users} gradient="linear-gradient(135deg,#3b82f6,#1d4ed8)" subtitle="Registered accounts" />
        <StatsCard title="Total Projects" value={projects.length} icon={FolderKanban} gradient="linear-gradient(135deg,#8b5cf6,#6d28d9)" subtitle="Active projects" />
        <StatsCard title="Managers" value={roleCount('manager')} icon={Shield} gradient="linear-gradient(135deg,#a78bfa,#8b5cf6)" subtitle="Project managers" />
        <StatsCard title="Developers" value={roleCount('developer')} icon={CheckSquare} gradient="linear-gradient(135deg,#10b981,#047857)" subtitle="Team developers" />
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:18}}>
        {/* Users */}
        <div className="glass" style={{padding:'20px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
            <h2 style={{fontSize:'0.9rem',fontWeight:700,color:'white'}}>Recent Users</h2>
            <button onClick={() => navigate('/admin/users')} style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.78rem',color:'var(--accent)',background:'none',border:'none',cursor:'pointer',fontWeight:500}}>
              Manage <ArrowRight size={12} />
            </button>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {users.slice(0,6).map(u => {
              const cfg = ROLE_CONFIG[u.role] || ROLE_CONFIG.developer;
              return (
                <div key={u._id} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 12px',borderRadius:10,background:'var(--bg-elevated)',border:'1px solid var(--border)'}}>
                  <Avatar name={u.name} size="sm" />
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:'0.85rem',fontWeight:600,color:'var(--text-primary)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{u.name}</p>
                    <p style={{fontSize:'0.72rem',color:'var(--text-muted)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{u.email}</p>
                  </div>
                  <span style={{fontSize:'0.68rem',fontWeight:700,padding:'3px 8px',borderRadius:99,background:cfg.bg,color:cfg.color,border:`1px solid ${cfg.border}`,textTransform:'capitalize',whiteSpace:'nowrap'}}>
                    {u.role}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projects */}
        <div className="glass" style={{padding:'20px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
            <h2 style={{fontSize:'0.9rem',fontWeight:700,color:'white'}}>All Projects</h2>
            <button onClick={() => navigate('/projects')} style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.78rem',color:'var(--accent)',background:'none',border:'none',cursor:'pointer',fontWeight:500}}>
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {projects.slice(0,6).map((p,i) => {
              const colors = ['linear-gradient(135deg,#3b82f6,#8b5cf6)','linear-gradient(135deg,#10b981,#3b82f6)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#8b5cf6,#ec4899)'];
              return (
                <div key={p._id} onClick={() => navigate(`/projects/${p._id}`)}
                  style={{display:'flex',alignItems:'center',gap:12,padding:'10px 12px',borderRadius:10,background:'var(--bg-elevated)',border:'1px solid var(--border)',cursor:'pointer',transition:'all 0.15s'}}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-bright)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; }}>
                  <div style={{width:32,height:32,borderRadius:9,background:colors[i%colors.length],display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.85rem',fontWeight:800,color:'white',flexShrink:0}}>
                    {p.title.charAt(0)}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:'0.85rem',fontWeight:600,color:'var(--text-primary)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{p.title}</p>
                    <p style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{p.members?.length || 0} members</p>
                  </div>
                  <ArrowRight size={13} style={{color:'var(--text-muted)',flexShrink:0}} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
