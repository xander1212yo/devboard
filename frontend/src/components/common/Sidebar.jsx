import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, CheckSquare, Users, LogOut, Zap, X, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from './Avatar';

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects', icon: FolderKanban, label: 'Projects' },
  { to: '/tasks', icon: CheckSquare, label: 'My Tasks' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/auth/login'); };

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-20 md:hidden" style={{background:'rgba(0,0,0,0.6)', backdropFilter:'blur(4px)'}} onClick={onClose} />}
      <aside className={`fixed md:static inset-y-0 left-0 z-30 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        style={{width:'240px', background:'var(--bg-surface)', borderRight:'1px solid var(--border)'}}>

        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5" style={{borderBottom:'1px solid var(--border)'}}>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-xl" style={{width:34,height:34,background:'linear-gradient(135deg,#3b82f6,#8b5cf6)'}}>
              <Zap size={16} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-white" style={{fontSize:'0.95rem',letterSpacing:'-0.02em'}}>DevBoard</p>
              <p className="mono" style={{fontSize:'0.6rem',color:'var(--text-muted)',letterSpacing:'0.05em'}}>v1.0.0</p>
            </div>
          </div>
          <button onClick={onClose} className="md:hidden" style={{color:'var(--text-muted)'}}><X size={16} /></button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <p style={{fontSize:'0.65rem',fontWeight:700,letterSpacing:'0.08em',color:'var(--text-muted)',textTransform:'uppercase',padding:'8px 12px 4px'}}>Navigation</p>
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={16} strokeWidth={isActive => isActive ? 2.5 : 1.75} />
              <span>{label}</span>
            </NavLink>
          ))}
          {user?.role === 'admin' && (
            <>
              <p style={{fontSize:'0.65rem',fontWeight:700,letterSpacing:'0.08em',color:'var(--text-muted)',textTransform:'uppercase',padding:'16px 12px 4px'}}>Admin</p>
              <NavLink to="/admin" onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Users size={16} /><span>User Management</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* User */}
        <div className="p-3" style={{borderTop:'1px solid var(--border)'}}>
          <div className="flex items-center gap-3 p-3 rounded-xl" style={{background:'var(--bg-elevated)'}}>
            <Avatar name={user?.name || 'U'} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate" style={{letterSpacing:'-0.01em'}}>{user?.name}</p>
              <p className="mono" style={{fontSize:'0.65rem',color:'var(--accent)',textTransform:'capitalize'}}>{user?.role}</p>
            </div>
            <button onClick={handleLogout} title="Sign out"
              style={{color:'var(--text-muted)',padding:'4px',borderRadius:'6px',transition:'all 0.15s'}}
              onMouseEnter={e => { e.target.style.color='#ef4444'; e.target.style.background='rgba(239,68,68,0.1)'; }}
              onMouseLeave={e => { e.target.style.color='var(--text-muted)'; e.target.style.background='transparent'; }}>
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
export default Sidebar;
