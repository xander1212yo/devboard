import { useNavigate } from 'react-router-dom';
import { Users, CheckSquare, Calendar, Trash2, ArrowUpRight } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

const ProjectCard = ({ project, onDelete, canDelete }) => {
  const navigate = useNavigate();
  const done = project.tasks?.filter(t => t.status === 'done').length || 0;
  const total = project.tasks?.length || 0;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const colors = ['linear-gradient(135deg,#3b82f6,#8b5cf6)','linear-gradient(135deg,#10b981,#3b82f6)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#8b5cf6,#ec4899)'];
  const grad = colors[project.title.charCodeAt(0) % colors.length];

  return (
    <div className="glass card-lift accent-top" onClick={() => navigate(`/projects/${project._id}`)}
      style={{padding:'20px',cursor:'pointer',display:'flex',flexDirection:'column',gap:16}}>

      {/* Header */}
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:12}}>
        <div style={{width:42,height:42,borderRadius:12,background:grad,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.1rem',fontWeight:800,color:'white'}}>
          {project.title.charAt(0)}
        </div>
        <div style={{display:'flex',gap:6,marginLeft:'auto'}}>
          {canDelete && (
            <button onClick={e => { e.stopPropagation(); onDelete(project._id); }}
              style={{padding:'5px',borderRadius:'7px',color:'var(--text-muted)',background:'transparent',border:'none',cursor:'pointer',transition:'all 0.15s'}}
              onMouseEnter={e => { e.currentTarget.style.color='var(--danger)'; e.currentTarget.style.background='rgba(239,68,68,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.background='transparent'; }}>
              <Trash2 size={14} />
            </button>
          )}
          <div style={{padding:'5px',borderRadius:'7px',color:'var(--text-muted)',background:'var(--bg-elevated)',border:'1px solid var(--border)'}}>
            <ArrowUpRight size={14} />
          </div>
        </div>
      </div>

      {/* Title & desc */}
      <div>
        <h3 style={{fontSize:'0.95rem',fontWeight:700,color:'white',marginBottom:4,letterSpacing:'-0.02em'}}>{project.title}</h3>
        <p style={{fontSize:'0.8rem',color:'var(--text-secondary)',lineHeight:1.5,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{project.description}</p>
      </div>

      {/* Progress */}
      <div>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
          <span style={{fontSize:'0.72rem',color:'var(--text-muted)',fontWeight:600}}>Progress</span>
          <span style={{fontSize:'0.72rem',color:'var(--text-secondary)',fontWeight:700}}>{pct}%</span>
        </div>
        <div style={{height:4,background:'var(--bg-hover)',borderRadius:99,overflow:'hidden'}}>
          <div style={{height:'100%',width:`${pct}%`,background:grad,borderRadius:99,transition:'width 0.4s ease'}} />
        </div>
      </div>

      {/* Footer */}
      <div style={{display:'flex',alignItems:'center',gap:12,paddingTop:8,borderTop:'1px solid var(--border)'}}>
        <span style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.75rem',color:'var(--text-muted)'}}>
          <Users size={11} />{project.members?.length || 0}
        </span>
        <span style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.75rem',color:'var(--text-muted)'}}>
          <CheckSquare size={11} />{done}/{total}
        </span>
        <span style={{display:'flex',alignItems:'center',gap:4,fontSize:'0.75rem',color:'var(--text-muted)',marginLeft:'auto'}}>
          <Calendar size={11} />{formatDate(project.createdAt)}
        </span>
      </div>
    </div>
  );
};
export default ProjectCard;
