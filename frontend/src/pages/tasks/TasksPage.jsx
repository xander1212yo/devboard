import { useEffect, useState } from 'react';
import { CheckSquare, Calendar, ArrowRight } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { StatusBadge, PriorityBadge } from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';
import { formatDate } from '../../utils/formatDate';
import { useNavigate } from 'react-router-dom';
import Avatar from '../../components/common/Avatar';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'todo', label: 'To Do' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'in_review', label: 'In Review' },
  { id: 'done', label: 'Done' },
];

const TasksPage = () => {
  const { tasks, loading, fetchMyTasks } = useTasks();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchMyTasks(); }, []);

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  const counts = TABS.reduce((acc, t) => {
    acc[t.id] = t.id === 'all' ? tasks.length : tasks.filter(tk => tk.status === t.id).length;
    return acc;
  }, {});

  return (
    <div className="fade-in" style={{padding:'28px 32px',maxWidth:1000,margin:'0 auto'}}>
      <div style={{marginBottom:24}}>
        <h1 style={{fontSize:'1.5rem',fontWeight:800,color:'white',letterSpacing:'-0.03em'}}>My Tasks</h1>
        <p style={{fontSize:'0.85rem',color:'var(--text-secondary)',marginTop:2}}>{tasks.length} task{tasks.length !== 1 ? 's' : ''} assigned to you</p>
      </div>

      {/* Filter tabs */}
      <div style={{display:'flex',gap:6,marginBottom:20,padding:'4px',background:'var(--bg-surface)',border:'1px solid var(--border)',borderRadius:12,width:'fit-content'}}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setFilter(t.id)}
            style={{
              padding:'6px 14px', borderRadius:9, fontSize:'0.8rem', fontWeight:600,
              border:'none', cursor:'pointer', transition:'all 0.15s',
              background: filter === t.id ? 'var(--accent)' : 'transparent',
              color: filter === t.id ? 'white' : 'var(--text-secondary)',
              display:'flex', alignItems:'center', gap:5,
            }}>
            {t.label}
            {counts[t.id] > 0 && (
              <span style={{fontSize:'0.65rem',fontWeight:700,padding:'1px 5px',borderRadius:99,background: filter === t.id ? 'rgba(255,255,255,0.25)' : 'var(--bg-elevated)'}}>
                {counts[t.id]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Task list */}
      {loading ? (
        <div style={{display:'flex',justifyContent:'center',padding:80}}><Spinner size="lg" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={CheckSquare} title="No tasks found" description="Tasks assigned to you will appear here." />
      ) : (
        <div className="stagger" style={{display:'flex',flexDirection:'column',gap:8}}>
          {filtered.map(task => (
            <div key={task._id} onClick={() => navigate(`/tasks/${task._id}`)}
              className="glass card-lift"
              style={{padding:'14px 18px',cursor:'pointer',display:'flex',alignItems:'center',gap:14}}>

              {/* Status dot */}
              <div style={{width:8,height:8,borderRadius:'50%',flexShrink:0,background:{todo:'#94a3b8',in_progress:'#60a5fa',in_review:'#fbbf24',done:'#34d399'}[task.status]}} />

              <div style={{flex:1,minWidth:0}}>
                <p style={{fontSize:'0.9rem',fontWeight:600,color:'var(--text-primary)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',marginBottom:3}}>{task.title}</p>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  {task.project && <span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{task.project?.title}</span>}
                  {task.dueDate && (
                    <span style={{display:'flex',alignItems:'center',gap:3,fontSize:'0.72rem',color:'var(--text-muted)'}}>
                      <Calendar size={10} />{formatDate(task.dueDate)}
                    </span>
                  )}
                </div>
              </div>

              <div style={{display:'flex',alignItems:'center',gap:8,flexShrink:0}}>
                {task.assignee && <Avatar name={task.assignee?.name || '?'} size="sm" />}
                <PriorityBadge priority={task.priority} />
                <StatusBadge status={task.status} />
                <ArrowRight size={14} style={{color:'var(--text-muted)'}} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default TasksPage;
