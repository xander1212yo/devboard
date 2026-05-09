import { Bell, Search, Menu, Command } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ onMenuClick }) => {
  const { user } = useAuth();
  return (
    <header className="flex items-center justify-between flex-shrink-0"
      style={{height:58,padding:'0 20px',background:'var(--bg-surface)',borderBottom:'1px solid var(--border)'}}>
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden" style={{color:'var(--text-secondary)',padding:'6px',borderRadius:'8px'}}>
          <Menu size={18} />
        </button>
        <div className="relative hidden md:flex items-center gap-2 rounded-xl px-3 py-2 cursor-text"
          style={{background:'var(--bg-elevated)',border:'1px solid var(--border)',minWidth:240,transition:'border-color 0.15s'}}
          onMouseEnter={e => e.currentTarget.style.borderColor='var(--border-bright)'}
          onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}>
          <Search size={13} style={{color:'var(--text-muted)',flexShrink:0}} />
          <span style={{fontSize:'0.85rem',color:'var(--text-muted)'}}>Search anything...</span>
          <div className="ml-auto flex items-center gap-1" style={{color:'var(--text-muted)'}}>
            <kbd className="mono" style={{fontSize:'0.65rem',padding:'2px 5px',background:'var(--bg-hover)',borderRadius:'4px',border:'1px solid var(--border-bright)'}}>⌘K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative" style={{padding:'8px',borderRadius:'10px',color:'var(--text-secondary)',background:'var(--bg-elevated)',border:'1px solid var(--border)',transition:'all 0.15s'}}
          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-bright)'; e.currentTarget.style.color='var(--text-primary)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-secondary)'; }}>
          <Bell size={16} />
          <span className="pulse-dot absolute" style={{top:7,right:7,width:6,height:6,background:'var(--accent)',borderRadius:'50%',border:'2px solid var(--bg-surface)'}} />
        </button>
        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl" style={{background:'var(--bg-elevated)',border:'1px solid var(--border)'}}>
          <div className="flex items-center justify-center rounded-lg font-bold text-white" style={{width:26,height:26,background:'linear-gradient(135deg,#3b82f6,#8b5cf6)',fontSize:'0.7rem'}}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p style={{fontSize:'0.8rem',fontWeight:600,color:'var(--text-primary)',lineHeight:1.2,letterSpacing:'-0.01em'}}>{user?.name}</p>
            <p className="mono" style={{fontSize:'0.6rem',color:'var(--accent)',textTransform:'capitalize'}}>{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
