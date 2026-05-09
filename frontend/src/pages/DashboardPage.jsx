import { useEffect } from 'react';
import { FolderKanban, CheckSquare, Clock, TrendingUp, ArrowRight, Zap } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../hooks/useProjects';
import { useTasks } from '../hooks/useTasks';
import Spinner from '../components/common/Spinner';
import { StatusBadge, PriorityBadge } from '../components/common/Badge';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';
import Avatar from '../components/common/Avatar';

const DashboardPage = () => {
  const { user } = useAuth();
  const { projects, fetchProjects, loading: pLoading } = useProjects();
  const { tasks, fetchMyTasks, loading: tLoading } = useTasks();
  const navigate = useNavigate();

  useEffect(() => { fetchProjects(); fetchMyTasks(); }, []);

  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
  const overdueTasks = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done').length;

  if (pLoading && tLoading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:400}}><Spinner size="lg" /></div>;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="fade-in" style={{padding:'28px 32px',maxWidth:1300,margin:'0 auto'}}>

      {/* Header */}
      <div style={{marginBottom:32,display:'flex',alignItems:'flex-start',justifyContent:'space-between'}}>
        <div>
          <h1 style={{fontSize:'1.6rem',fontWeight:800,color:'white',letterSpacing:'-0.03em',marginBottom:4}}>
            {greeting}, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p style={{fontSize:'0.875rem',color:'var(--text-secondary)'}}>Here's what's happening across your projects today.</p>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,padding:'8px 14px',borderRadius:10,background:'var(--bg-surface)',border:'1px solid var(--border)'}}>
          <div className="pulse-dot" style={{width:7,height:7,borderRadius:'50%',background:'var(--success)'}} />
          <span style={{fontSize:'0.78rem',color:'var(--text-secondary)',fontWeight:500}}>All systems operational</span>
        </div>
      </div>

      {/* Stats */}
      <div className="stagger" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16,marginBottom:28}}>
        <StatsCard title="Total Projects" value={projects.length} icon={FolderKanban} gradient="linear-gradient(135deg,#3b82f6,#1d4ed8)" subtitle={`${projects.length} active`} />
        <StatsCard title="My Tasks" value={tasks.length} icon={CheckSquare} gradient="linear-gradient(135deg,#8b5cf6,#6d28d9)" subtitle={`${doneTasks} completed`} />
        <StatsCard title="In Progress" value={inProgressTasks} icon={TrendingUp} gradient="linear-gradient(135deg,#10b981,#047857)" subtitle="Tasks active now" />
        <StatsCard title="Overdue" value={overdueTasks} icon={Clock} gradient="linear-gradient(135deg,#ef4444,#b91c1c)" subtitle={overdueTasks > 0 ? 'Need attention' : 'All on track'} />
      </div>

      {/* Main grid */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:20,marginBottom:20}}>

        {/* Recent Tasks */}
        <div className="glass" style={{padding:'20px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
            <h2 style={{fontSize:'0.9rem',fontWeight:700,color:'white',letterSpacing:'-0.01em'}}>My Recent Tasks</h2>
            <button onClick={() => navigate('/tasks')} style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.78rem',color:'var(--accent)',background:'none',border:'none',cursor:'pointer',fontWeight:500}}>
              View all <ArrowRight size={13} />
            </button>
          </div>
          {tasks.length === 0 ? (
            <div style={{textAlign:'center',padding:'40px 0',color:'var(--text-muted)',fontSize:'0.85rem'}}>No tasks assigned yet</div>
          ) : (
            <div style={{display:'flex',flexDirection:'column',gap:8}}>
              {tasks.slice(0, 7).map(task => (
                <div key={task._id} onClick={() => navigate(`/tasks/${task._id}`)}
                  style={{display:'flex',alignItems:'center',gap:12,padding:'10px 12px',borderRadius:10,background:'var(--bg-elevated)',border:'1px solid var(--border)',cursor:'pointer',transition:'all 0.15s'}}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-bright)'; e.currentTarget.style.background='var(--bg-hover)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='var(--bg-elevated)'; }}>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:'0.85rem',fontWeight:600,color:'var(--text-primary)',truncate:true,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{task.title}</p>
                    {task.dueDate && <p style={{fontSize:'0.72rem',color:'var(--text-muted)',marginTop:2}}>{formatDate(task.dueDate)}</p>}
                  </div>
                  <div style={{display:'flex',alignItems:'center',gap:6,flexShrink:0}}>
                    <PriorityBadge priority={task.priority} />
                    <StatusBadge status={task.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Info */}
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          {/* Team */}
          <div className="glass" style={{padding:'20px'}}>
            <h2 style={{fontSize:'0.9rem',fontWeight:700,color:'white',letterSpacing:'-0.01em',marginBottom:14}}>Quick Stats</h2>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {[
                { label: 'Completion Rate', value: tasks.length > 0 ? `${Math.round((doneTasks/tasks.length)*100)}%` : '0%', color: '#10b981' },
                { label: 'In Review', value: tasks.filter(t=>t.status==='in_review').length, color: '#f59e0b' },
                { label: 'Projects Active', value: projects.length, color: '#3b82f6' },
              ].map(({ label, value, color }) => (
                <div key={label} style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <span style={{fontSize:'0.82rem',color:'var(--text-secondary)'}}>{label}</span>
                  <span style={{fontSize:'0.95rem',fontWeight:800,color,letterSpacing:'-0.02em'}}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tip */}
          <div style={{padding:'16px',borderRadius:14,background:'linear-gradient(135deg,rgba(59,130,246,0.1),rgba(139,92,246,0.1))',border:'1px solid rgba(59,130,246,0.2)'}}>
            <div style={{display:'flex',gap:10}}>
              <div style={{width:28,height:28,borderRadius:8,background:'linear-gradient(135deg,#3b82f6,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <Zap size={13} style={{color:'white'}} />
              </div>
              <div>
                <p style={{fontSize:'0.8rem',fontWeight:700,color:'white',marginBottom:3}}>Pro Tip</p>
                <p style={{fontSize:'0.75rem',color:'var(--text-secondary)',lineHeight:1.5}}>Drag tasks between columns on the Kanban board to update their status instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="glass" style={{padding:'20px'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
          <h2 style={{fontSize:'0.9rem',fontWeight:700,color:'white',letterSpacing:'-0.01em'}}>Active Projects</h2>
          <button onClick={() => navigate('/projects')} style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.78rem',color:'var(--accent)',background:'none',border:'none',cursor:'pointer',fontWeight:500}}>
            View all <ArrowRight size={13} />
          </button>
        </div>
        {projects.length === 0 ? (
          <div style={{textAlign:'center',padding:'40px 0',color:'var(--text-muted)',fontSize:'0.85rem'}}>No projects yet</div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:14}}>
            {projects.slice(0, 3).map(p => {
              const done = p.tasks?.filter(t => t.status === 'done').length || 0;
              const total = p.tasks?.length || 0;
              const pct = total > 0 ? Math.round((done/total)*100) : 0;
              const colors = ['linear-gradient(135deg,#3b82f6,#8b5cf6)','linear-gradient(135deg,#10b981,#3b82f6)','linear-gradient(135deg,#f59e0b,#ef4444)'];
              const grad = colors[p.title.charCodeAt(0) % colors.length];
              return (
                <div key={p._id} onClick={() => navigate(`/projects/${p._id}`)}
                  style={{padding:'16px',borderRadius:12,background:'var(--bg-elevated)',border:'1px solid var(--border)',cursor:'pointer',transition:'all 0.15s'}}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-bright)'; e.currentTarget.style.transform='translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateY(0)'; }}>
                  <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}>
                    <div style={{width:32,height:32,borderRadius:9,background:grad,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.85rem',fontWeight:800,color:'white'}}>
                      {p.title.charAt(0)}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <p style={{fontSize:'0.85rem',fontWeight:700,color:'white',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{p.title}</p>
                      <p style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{total} tasks</p>
                    </div>
                  </div>
                  <div>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
                      <span style={{fontSize:'0.7rem',color:'var(--text-muted)'}}>Progress</span>
                      <span style={{fontSize:'0.7rem',fontWeight:700,color:'var(--text-secondary)'}}>{pct}%</span>
                    </div>
                    <div style={{height:3,background:'var(--bg-hover)',borderRadius:99}}>
                      <div style={{height:'100%',width:`${pct}%`,background:grad,borderRadius:99,transition:'width 0.4s'}} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
export default DashboardPage;
