import { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;
  const maxW = { sm: 440, md: 560, lg: 720, xl: 900 }[size];

  return (
    <div style={{position:'fixed',inset:0,zIndex:50,display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
      <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.75)',backdropFilter:'blur(6px)'}} onClick={onClose} />
      <div className="fade-in" style={{position:'relative',width:'100%',maxWidth:maxW,background:'var(--bg-surface)',border:'1px solid var(--border-bright)',borderRadius:18,boxShadow:'0 25px 60px rgba(0,0,0,0.5)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'18px 22px',borderBottom:'1px solid var(--border)'}}>
          <h2 style={{fontSize:'1rem',fontWeight:700,color:'white',letterSpacing:'-0.02em'}}>{title}</h2>
          <button onClick={onClose} style={{color:'var(--text-muted)',padding:'4px',borderRadius:'6px',transition:'all 0.15s',display:'flex'}}
            onMouseEnter={e => { e.currentTarget.style.color='white'; e.currentTarget.style.background='var(--bg-elevated)'; }}
            onMouseLeave={e => { e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.background='transparent'; }}>
            <X size={18} />
          </button>
        </div>
        <div style={{padding:'22px'}}>{children}</div>
      </div>
    </div>
  );
};
export default Modal;
