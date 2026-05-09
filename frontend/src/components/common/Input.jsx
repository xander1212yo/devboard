const Input = ({ label, error, className = '', ...props }) => (
  <div className="w-full">
    {label && <label style={{display:'block',fontSize:'0.8rem',fontWeight:600,color:'var(--text-secondary)',marginBottom:6,letterSpacing:'0.01em'}}>{label}</label>}
    <input className={`input ${error ? 'input-error' : ''} ${className}`} {...props} />
    {error && <p style={{marginTop:5,fontSize:'0.78rem',color:'var(--danger)'}}>{error}</p>}
  </div>
);
export default Input;
