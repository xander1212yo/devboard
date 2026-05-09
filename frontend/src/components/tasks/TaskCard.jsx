import { useNavigate } from 'react-router-dom';
import { Calendar, MessageSquare, GripVertical } from 'lucide-react';
import { PriorityBadge } from '../common/Badge';
import Avatar from '../common/Avatar';
import { formatDate } from '../../utils/formatDate';

const TaskCard = ({ task, provided }) => {
  const navigate = useNavigate();
  return (
    <div ref={provided?.innerRef} {...provided?.draggableProps}
      className="task-card" onClick={() => navigate(`/tasks/${task._id}`)}>
      <div style={{display:'flex',alignItems:'flex-start',gap:8}}>
        <div {...provided?.dragHandleProps} style={{color:'var(--text-muted)',marginTop:2,flexShrink:0,cursor:'grab'}} onClick={e => e.stopPropagation()}>
          <GripVertical size={14} />
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:8,marginBottom:10}}>
            <p style={{fontSize:'0.85rem',fontWeight:600,color:'var(--text-primary)',lineHeight:1.4,flex:1}}>{task.title}</p>
            <PriorityBadge priority={task.priority} />
          </div>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              {task.assignee && <Avatar name={task.assignee?.name || '?'} size="sm" />}
              {task.dueDate && (
                <span style={{display:'flex',alignItems:'center',gap:3,fontSize:'0.72rem',color:'var(--text-muted)'}}>
                  <Calendar size={10} />{formatDate(task.dueDate)}
                </span>
              )}
            </div>
            {task.comments?.length > 0 && (
              <span style={{display:'flex',alignItems:'center',gap:3,fontSize:'0.72rem',color:'var(--text-muted)'}}>
                <MessageSquare size={10} />{task.comments.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default TaskCard;
