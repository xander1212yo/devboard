const palettes = [
  ['#3b82f6','#1d4ed8'],['#8b5cf6','#6d28d9'],['#10b981','#047857'],
  ['#f59e0b','#b45309'],['#ef4444','#b91c1c'],['#06b6d4','#0e7490'],
];
const Avatar = ({ name = '', size = 'md' }) => {
  const dim = { sm: 28, md: 36, lg: 48 }[size];
  const fontSize = { sm: '0.65rem', md: '0.8rem', lg: '1rem' }[size];
  const [from, to] = palettes[name.charCodeAt(0) % palettes.length];
  return (
    <div style={{width:dim,height:dim,borderRadius:'50%',background:`linear-gradient(135deg,${from},${to})`,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:'white',fontSize,flexShrink:0,letterSpacing:'-0.01em'}}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
};
export default Avatar;
