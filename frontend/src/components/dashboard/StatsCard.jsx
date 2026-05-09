const StatsCard = ({ title, value, icon: Icon, gradient, subtitle }) => (
  <div className="glass card-lift" style={{padding:'20px',display:'flex',flexDirection:'column',gap:12}}>
    <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between'}}>
      <div style={{width:40,height:40,borderRadius:12,background:gradient,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
        <Icon size={18} style={{color:'white'}} />
      </div>
      <span style={{fontSize:'0.65rem',fontWeight:700,color:'var(--text-muted)',letterSpacing:'0.06em',textTransform:'uppercase',marginTop:2}}>{title}</span>
    </div>
    <div>
      <p style={{fontSize:'2rem',fontWeight:800,color:'white',letterSpacing:'-0.04em',lineHeight:1}}>{value}</p>
      {subtitle && <p style={{fontSize:'0.78rem',color:'var(--text-secondary)',marginTop:4}}>{subtitle}</p>}
    </div>
  </div>
);
export default StatsCard;
