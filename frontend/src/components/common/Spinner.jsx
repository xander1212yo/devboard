const Spinner = ({ size = 'md' }) => {
  const dim = { sm: 14, md: 28, lg: 44 }[size];
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
      <svg width={dim} height={dim} viewBox="0 0 24 24" fill="none" style={{animation:'spin 0.7s linear infinite'}}>
        <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
        <circle cx="12" cy="12" r="9" stroke="var(--border-bright)" strokeWidth="2.5"/>
        <path d="M12 3a9 9 0 0 1 9 9" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    </div>
  );
};
export default Spinner;
