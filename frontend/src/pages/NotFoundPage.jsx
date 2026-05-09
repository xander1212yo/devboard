import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { Home } from 'lucide-react';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{minHeight:'100vh',background:'var(--bg-base)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div className="fade-in" style={{textAlign:'center'}}>
        <p className="mono" style={{fontSize:'7rem',fontWeight:900,background:'linear-gradient(135deg,#3b82f6,#8b5cf6)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',lineHeight:1,marginBottom:16}}>404</p>
        <h1 style={{fontSize:'1.4rem',fontWeight:800,color:'white',marginBottom:8,letterSpacing:'-0.02em'}}>Page not found</h1>
        <p style={{fontSize:'0.875rem',color:'var(--text-secondary)',marginBottom:28}}>The page you're looking for doesn't exist or was moved.</p>
        <Button onClick={() => navigate('/dashboard')}><Home size={15} />Go to Dashboard</Button>
      </div>
    </div>
  );
};
export default NotFoundPage;
