import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../utils/validators';
import { login } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Zap, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@devboard.com',
      password: 'admin123',
    }
  });

  const onSubmit = async (data) => {
    setLoading(true); setServerError('');
    try {
      const res = await login(data);
      setAuth(res.data.data.user, res.data.data.token);
      navigate('/dashboard');
    } catch (e) { setServerError(e.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh',background:'var(--bg-base)',display:'flex',alignItems:'center',justifyContent:'center',padding:20,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:'15%',left:'10%',width:400,height:400,borderRadius:'50%',background:'radial-gradient(circle,rgba(59,130,246,0.06),transparent 70%)',pointerEvents:'none'}} />
      <div style={{position:'absolute',bottom:'15%',right:'10%',width:300,height:300,borderRadius:'50%',background:'radial-gradient(circle,rgba(139,92,246,0.06),transparent 70%)',pointerEvents:'none'}} />

      <div className="fade-in" style={{width:'100%',maxWidth:420}}>
        <div style={{textAlign:'center',marginBottom:32}}>
          <div style={{width:52,height:52,borderRadius:16,background:'linear-gradient(135deg,#3b82f6,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px',boxShadow:'0 8px 24px rgba(59,130,246,0.3)'}}>
            <Zap size={24} style={{color:'white'}} />
          </div>
          <h1 style={{fontSize:'1.6rem',fontWeight:800,color:'white',letterSpacing:'-0.03em',marginBottom:6}}>Welcome back</h1>
          <p style={{fontSize:'0.875rem',color:'var(--text-secondary)'}}>Sign in to your DevBoard workspace</p>
        </div>

        <div style={{background:'var(--bg-surface)',border:'1px solid var(--border)',borderRadius:20,padding:'28px',boxShadow:'0 25px 50px rgba(0,0,0,0.4)'}}>
          {serverError && (
            <div style={{marginBottom:20,padding:'12px 16px',borderRadius:10,background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',color:'#f87171',fontSize:'0.85rem',display:'flex',alignItems:'center',gap:8}}>
              <span style={{fontSize:'1rem'}}>⚠</span> {serverError}
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} style={{display:'flex',flexDirection:'column',gap:16}}>
            <Input label="Email address" type="email" placeholder="you@company.com" error={errors.email?.message} {...register('email')} />
            <Input label="Password" type="password" placeholder="••••••••" error={errors.password?.message} {...register('password')} />
            <Button type="submit" loading={loading} className="w-full btn-lg" style={{marginTop:4,width:'100%',justifyContent:'center'}}>
              Sign In <ArrowRight size={16} />
            </Button>
          </form>

          <div style={{marginTop:20,paddingTop:20,borderTop:'1px solid var(--border)',textAlign:'center'}}>
            <p style={{fontSize:'0.83rem',color:'var(--text-secondary)'}}>
              Don't have an account?{' '}
              <Link to="/auth/register" style={{color:'var(--accent)',fontWeight:600,textDecoration:'none'}}>Create one free</Link>
            </p>
          </div>
        </div>

        <div style={{marginTop:16,padding:'12px 16px',borderRadius:12,background:'rgba(59,130,246,0.06)',border:'1px solid rgba(59,130,246,0.12)',textAlign:'center'}}>
          <p style={{fontSize:'0.72rem',color:'var(--text-muted)',marginBottom:4,fontWeight:600,letterSpacing:'0.04em',textTransform:'uppercase'}}>Demo Credentials Pre-filled</p>
          <p className="mono" style={{fontSize:'0.75rem',color:'var(--text-secondary)'}}>admin@devboard.com · admin123</p>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;