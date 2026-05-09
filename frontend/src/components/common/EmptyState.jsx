const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'64px 24px',textAlign:'center'}}>
    {Icon && (
      <div style={{marginBottom:16,width:56,height:56,borderRadius:'16px',background:'var(--bg-elevated)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <Icon size={24} style={{color:'var(--text-muted)'}} />
      </div>
    )}
    <h3 style={{fontSize:'0.95rem',fontWeight:700,color:'var(--text-primary)',marginBottom:6,letterSpacing:'-0.01em'}}>{title}</h3>
    {description && <p style={{fontSize:'0.85rem',color:'var(--text-secondary)',marginBottom:20,maxWidth:300,lineHeight:1.6}}>{description}</p>}
    {action}
  </div>
);
export default EmptyState;
