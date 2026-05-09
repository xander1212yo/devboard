import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, Calendar, FolderKanban, CheckSquare } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { StatusBadge, PriorityBadge } from '../../components/common/Badge';
import CommentSection from '../../components/tasks/CommentSection';
import TaskForm from '../../components/tasks/TaskForm';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import Avatar from '../../components/common/Avatar';
import { formatDate, timeAgo } from '../../utils/formatDate';
import { addComment, deleteComment } from '../../services/taskService';
import useTaskStore from '../../store/taskStore';

const TaskDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTask, fetchTask, editTask, deleteTask } = useTasks();
  const { updateTask } = useTaskStore();
  const { user } = useAuth();
  const toast = useToast();
  const [editModal, setEditModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => { fetchTask(id); }, [id]);

  const handleEdit = async (data) => {
    setFormLoading(true);
    try { await editTask(id, data); toast.success('Task updated!'); setEditModal(false); fetchTask(id); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed to update'); }
    finally { setFormLoading(false); }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this task?')) return;
    try { await deleteTask(id); toast.success('Task deleted'); navigate(-1); }
    catch { toast.error('Failed to delete task'); }
  };

  const handleAddComment = async (text) => {
    setCommentLoading(true);
    try { const res = await addComment(id, { body: text }); updateTask(res.data.data); fetchTask(id); }
    catch { toast.error('Failed to add comment'); }
    finally { setCommentLoading(false); }
  };

  const handleDeleteComment = async (commentId) => {
    try { const res = await deleteComment(id, commentId); updateTask(res.data.data); fetchTask(id); }
    catch { toast.error('Failed to delete comment'); }
  };

  if (!currentTask) return <div style={{display:'flex',justifyContent:'center',padding:80}}><Spinner size="lg" /></div>;

  const canManage = ['admin','manager'].includes(user?.role) || currentTask.assignee?._id === user?._id;

  return (
    <div className="fade-in" style={{padding:'24px 28px',maxWidth:1100,margin:'0 auto'}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:24}}>
        <button onClick={() => navigate(-1)}
          style={{width:34,height:34,borderRadius:10,background:'var(--bg-elevated)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-secondary)',cursor:'pointer',transition:'all 0.15s'}}
          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-bright)'; e.currentTarget.style.color='white'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-secondary)'; }}>
          <ArrowLeft size={16} />
        </button>
        <div style={{flex:1,minWidth:0}}>
          <h1 style={{fontSize:'1.2rem',fontWeight:800,color:'white',letterSpacing:'-0.02em'}}>{currentTask.title}</h1>
          <p style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:2}}>Created {timeAgo(currentTask.createdAt)}</p>
        </div>
        {canManage && (
          <div style={{display:'flex',gap:8}}>
            <Button variant="secondary" size="sm" onClick={() => setEditModal(true)}><Edit2 size={13} />Edit</Button>
            {['admin','manager'].includes(user?.role) && <Button variant="danger" size="sm" onClick={handleDelete}><Trash2 size={13} /></Button>}
          </div>
        )}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 280px',gap:20}}>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div className="glass" style={{padding:'20px'}}>
            <h2 style={{fontSize:'0.78rem',fontWeight:700,color:'var(--text-muted)',letterSpacing:'0.06em',textTransform:'uppercase',marginBottom:12}}>Description</h2>
            <p style={{fontSize:'0.9rem',color: currentTask.description ? 'var(--text-primary)' : 'var(--text-muted)',lineHeight:1.7}}>
              {currentTask.description || 'No description provided.'}
            </p>
          </div>
          <div className="glass" style={{padding:'20px'}}>
            <CommentSection comments={currentTask.comments || []} onAdd={handleAddComment} onDelete={handleDeleteComment} loading={commentLoading} />
          </div>
        </div>

        <div className="glass" style={{padding:'20px',alignSelf:'start'}}>
          <h2 style={{fontSize:'0.78rem',fontWeight:700,color:'var(--text-muted)',letterSpacing:'0.06em',textTransform:'uppercase',marginBottom:12}}>Details</h2>

          <div style={{padding:'10px 0',borderBottom:'1px solid var(--border)'}}>
            <p style={{fontSize:'0.7rem',color:'var(--text-muted)',fontWeight:600,letterSpacing:'0.04em',textTransform:'uppercase',marginBottom:6}}>Status</p>
            <StatusBadge status={currentTask.status} />
          </div>

          <div style={{padding:'10px 0',borderBottom:'1px solid var(--border)'}}>
            <p style={{fontSize:'0.7rem',color:'var(--text-muted)',fontWeight:600,letterSpacing:'0.04em',textTransform:'uppercase',marginBottom:6}}>Priority</p>
            <PriorityBadge priority={currentTask.priority} />
          </div>

          {currentTask.assignee && (
            <div style={{padding:'10px 0',borderBottom:'1px solid var(--border)'}}>
              <p style={{fontSize:'0.7rem',color:'var(--text-muted)',fontWeight:600,letterSpacing:'0.04em',textTransform:'uppercase',marginBottom:6}}>Assignee</p>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <Avatar name={currentTask.assignee?.name || '?'} size="sm" />
                <div>
                  <p style={{fontSize:'0.85rem',fontWeight:600,color:'var(--text-primary)'}}>{currentTask.assignee?.name}</p>
                  <p style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{currentTask.assignee?.email}</p>
                </div>
              </div>
            </div>
          )}

          {currentTask.dueDate && (
            <div style={{padding:'10px 0',borderBottom:'1px solid var(--border)'}}>
              <p style={{fontSize:'0.7rem',color:'var(--text-muted)',fontWeight:600,letterSpacing:'0.04em',textTransform:'uppercase',marginBottom:6}}>Due Date</p>
              <div style={{display:'flex',alignItems:'center',gap:6}}>
                <Calendar size={13} style={{color:'var(--text-muted)'}} />
                <span style={{fontSize:'0.85rem',color: new Date(currentTask.dueDate) < new Date() && currentTask.status !== 'done' ? '#f87171' : 'var(--text-primary)',fontWeight:500}}>
                  {formatDate(currentTask.dueDate)}
                </span>
              </div>
            </div>
          )}

          {currentTask.project && (
            <div style={{padding:'10px 0'}}>
              <p style={{fontSize:'0.7rem',color:'var(--text-muted)',fontWeight:600,letterSpacing:'0.04em',textTransform:'uppercase',marginBottom:6}}>Project</p>
              <button onClick={() => navigate(`/projects/${currentTask.project?._id}`)}
                style={{display:'flex',alignItems:'center',gap:6,color:'var(--accent)',background:'none',border:'none',cursor:'pointer',fontSize:'0.85rem',fontWeight:600,padding:0}}>
                <FolderKanban size={13} />{currentTask.project?.title}
              </button>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Task" size="lg">
        <TaskForm onSubmit={handleEdit} loading={formLoading} defaultValues={currentTask} members={currentTask.project?.members || []} />
      </Modal>
    </div>
  );
};
export default TaskDetailPage;
