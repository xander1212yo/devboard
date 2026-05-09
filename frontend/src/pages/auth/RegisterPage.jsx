import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '../../utils/validators';
import { register as registerUser } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { Zap, ArrowRight } from 'lucide-react';

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data) => {
    setLoading(true); setServerError('');
    try {
      const res = await registerUser(data);
      setAuth(res.data.data.user, res.data.data.token);
      navigate('/dashboard');
    } catch (e) { setServerError(e.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh',background:'var(--bg-base)',display:'flex',alignItems:'center',justifyContent:'center',padding:20,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:'20%',right:'15%',width:350,height:350,borderRadius:'50%',background:'radial-gradient(circle,rgba(139,92,246,0.06),transparent 70%)',pointerEvents:'none'}} />
      <div style={{position:'absolute',bottom:'20%',left:'15%',width:280,height:280,borderRadius:'50%',background:'radial-gradient(circle,rgba(59,130,246,0.06),transparent 70%)',pointerEvents:'none'}} />

      <div className="fade-in" style={{width:'100%',maxWidth:420}}>
        <div style={{textAlign:'center',marginBottom:28}}>
          <div style={{width:52,height:52,borderRadius:16,background:'linear-gradient(135deg,#3b82f6,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px',boxShadow:'0 8px 24px rgba(59,130,246,0.3)'}}>
            <Zap size={24} style={{color:'white'}} />
          </div>
          <h1 style={{fontSize:'1.6rem',fontWeight:800,color:'white',letterSpacing:'-0.03em',marginBottom:5}}>Create account</h1>
          <p style={{fontSize:'0.875rem',color:'var(--text-secondary)'}}>Join DevBoard and start managing projects</p>
        </div>

        <div style={{background:'var(--bg-surface)',border:'1px solid var(--border)',borderRadius:20,padding:'28px',boxShadow:'0 25px 50px rgba(0,0,0,0.4)'}}>
          {serverError && (
            <div style={{marginBottom:18,padding:'11px 14px',borderRadius:10,background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',color:'#f87171',fontSize:'0.85rem'}}>
              ⚠ {serverError}
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} style={{display:'flex',flexDirection:'column',gap:14}}>
            <Input label="Full Name" placeholder="John Doe" error={errors.name?.message} {...register('name')} />
            <Input label="Email Address" type="email" placeholder="you@company.com" error={errors.email?.message} {...register('email')} />
            <Input label="Password" type="password" placeholder="Min. 6 characters" error={errors.password?.message} {...register('password')} />
            <Input label="Confirm Password" type="password" placeholder="••••••••" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
            <Button type="submit" loading={loading} style={{width:'100%',justifyContent:'center',marginTop:4}}>
              Create Account <ArrowRight size={15} />
            </Button>
          </form>
          <div style={{marginTop:18,paddingTop:18,borderTop:'1px solid var(--border)',textAlign:'center'}}>
            <p style={{fontSize:'0.83rem',color:'var(--text-secondary)'}}>
              Already have an account?{' '}
              <Link to="/auth/login" style={{color:'var(--accent)',fontWeight:600,textDecoration:'none'}}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
