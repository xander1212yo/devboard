import { useEffect, useState } from 'react';
import { Plus, FolderKanban, Search } from 'lucide-react';
import { useProjects } from '../../hooks/useProjects';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ProjectCard from '../../components/projects/ProjectCard';
import ProjectForm from '../../components/projects/ProjectForm';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';

const ProjectsPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [search, setSearch] = useState('');
  const { projects, loading, fetchProjects, createProject, deleteProject } = useProjects();
  const { user } = useAuth();
  const toast = useToast();

  useEffect(() => { fetchProjects(); }, []);

  const handleCreate = async (data) => {
    setFormLoading(true);
    try { await createProject(data); toast.success('Project created!'); setModalOpen(false); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed to create project'); }
    finally { setFormLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project and all its tasks?')) return;
    try { await deleteProject(id); toast.success('Project deleted'); }
    catch { toast.error('Failed to delete project'); }
  };

  const canCreate = ['admin', 'manager'].includes(user?.role);
  const filtered = projects.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in" style={{padding:'28px 32px',maxWidth:1300,margin:'0 auto'}}>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24}}>
        <div>
          <h1 style={{fontSize:'1.5rem',fontWeight:800,color:'white',letterSpacing:'-0.03em'}}>Projects</h1>
          <p style={{fontSize:'0.85rem',color:'var(--text-secondary)',marginTop:2}}>{projects.length} project{projects.length !== 1 ? 's' : ''} total</p>
        </div>
        {canCreate && (
          <Button onClick={() => setModalOpen(true)}>
            <Plus size={15} /> New Project
          </Button>
        )}
      </div>

      {/* Search bar */}
      {projects.length > 0 && (
        <div style={{position:'relative',marginBottom:20,maxWidth:320}}>
          <Search size={14} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)'}} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="input" style={{paddingLeft:36}}
          />
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div style={{display:'flex',justifyContent:'center',padding:'80px 0'}}><Spinner size="lg" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title={search ? 'No projects match your search' : 'No projects yet'}
          description={search ? 'Try a different search term.' : 'Create your first project to get started.'}
          action={!search && canCreate ? <Button onClick={() => setModalOpen(true)}><Plus size={15} />New Project</Button> : null}
        />
      ) : (
        <div className="stagger" style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:16}}>
          {filtered.map(p => (
            <ProjectCard key={p._id} project={p} onDelete={handleDelete} canDelete={user?.role === 'admin' || p.owner === user?._id} />
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create New Project">
        <ProjectForm onSubmit={handleCreate} loading={formLoading} />
      </Modal>
    </div>
  );
};
export default ProjectsPage;
