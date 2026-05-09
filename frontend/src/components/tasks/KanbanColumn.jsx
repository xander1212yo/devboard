import { Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';
import { STATUS_LABELS } from '../../utils/constants';

const STATUS_CONFIG = {
  todo:        { color: '#94a3b8', bg: 'rgba(100,116,139,0.08)', border: 'rgba(100,116,139,0.15)' },
  in_progress: { color: '#60a5fa', bg: 'rgba(59,130,246,0.08)',  border: 'rgba(59,130,246,0.15)'  },
  in_review:   { color: '#fbbf24', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.15)'  },
  done:        { color: '#34d399', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.15)'  },
};

const KanbanColumn = ({ status, tasks, onAddTask }) => {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.todo;
  return (
    <div style={{width:272,flexShrink:0,display:'flex',flexDirection:'column',gap:10}}>
      {/* Column header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 4px'}}>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{width:8,height:8,borderRadius:'50%',background:cfg.color}} />
          <span style={{fontSize:'0.78rem',fontWeight:700,color:cfg.color,letterSpacing:'0.04em',textTransform:'uppercase'}}>
            {STATUS_LABELS[status]}
          </span>
          <span style={{fontSize:'0.72rem',fontWeight:700,color:'var(--text-muted)',background:'var(--bg-elevated)',border:'1px solid var(--border)',borderRadius:99,padding:'1px 7px'}}>
            {tasks.length}
          </span>
        </div>
        <button onClick={onAddTask}
          style={{width:24,height:24,borderRadius:7,background:'var(--bg-elevated)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-muted)',cursor:'pointer',transition:'all 0.15s'}}
          onMouseEnter={e => { e.currentTarget.style.borderColor=cfg.color; e.currentTarget.style.color=cfg.color; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-muted)'; }}>
          <Plus size={13} />
        </button>
      </div>

      {/* Drop zone */}
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div ref={provided.innerRef} {...provided.droppableProps}
            style={{
              flex:1, minHeight:120, borderRadius:14, padding:8,
              background: snapshot.isDraggingOver ? cfg.bg : 'var(--bg-surface)',
              border: `1px solid ${snapshot.isDraggingOver ? cfg.border : 'var(--border)'}`,
              transition:'all 0.15s ease',
              display:'flex', flexDirection:'column', gap:8,
            }}>
            {tasks.map((task, i) => (
              <Draggable key={task._id} draggableId={task._id} index={i}>
                {(p, snap) => (
                  <div style={{opacity: snap.isDragging ? 0.85 : 1, transform: snap.isDragging ? 'rotate(1.5deg)' : 'none', transition:'opacity 0.15s'}}>
                    <TaskCard task={task} provided={p} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div style={{textAlign:'center',padding:'24px 12px',color:'var(--text-muted)',fontSize:'0.78rem'}}>
                Drop tasks here
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
};
export default KanbanColumn;
