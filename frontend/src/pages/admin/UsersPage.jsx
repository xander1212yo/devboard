import { useEffect, useState } from 'react';
import { Users, Trash2, Search, Shield } from 'lucide-react';
import { getUsers, updateUserRole, deleteUser } from '../../services/userService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Avatar from '../../components/common/Avatar';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';

const ROLES = ['developer', 'manager', 'admin'];
const ROLE_CONFIG = {
  admin:     { color: '#f87171', bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.2)'  },
  manager:   { color: '#a78bfa', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.2)' },
  developer: { color: '#60a5fa', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.2)' },
};

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { user: currentUser } = useAuth();
  const toast = useToast();

  const fetchUsers = () => {
    setLoading(true);
    getUsers().then(r => setUsers(r.data.data)).finally(() => setLoading(false));
  };
  useEffect(() => { fetchUsers(); }, []);

  const handleRoleChange = async (id, role) => {
    try { await updateUserRole(id, role); toast.success('Role updated'); fetchUsers(); }
    catch { toast.error('Failed to update role'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user? This cannot be undone.')) return;
    try { await deleteUser(id); toast.success('User deleted'); fetchUsers(); }
    catch { toast.error('Failed to delete user'); }
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-in" style={{padding:'28px 32px',maxWidth:1100,margin:'0 auto'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24}}>
        <div>
          <h1 style={{fontSize:'1.5rem',fontWeight:800,color:'white',letterSpacing:'-0.03em'}}>User Management</h1>
          <p style={{fontSize:'0.85rem',color:'var(--text-secondary)',marginTop:2}}>{users.length} registered users</p>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,padding:'6px 14px',borderRadius:10,background:'rgba(59,130,246,0.08)',border:'1px solid rgba(59,130,246,0.2)'}}>
          <Shield size={14} style={{color:'var(--accent)'}} />
          <span style={{fontSize:'0.8rem',color:'var(--accent)',fontWeight:600}}>Admin Only</span>
        </div>
      </div>

      <div style={{position:'relative',marginBottom:20,maxWidth:360}}>
        <Search size={14} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)'}} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or email..." className="input" style={{paddingLeft:36}} />
      </div>

      {loading ? (
        <div style={{display:'flex',justifyContent:'center',padding:80}}><Spinner size="lg" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Users} title="No users found" />
      ) : (
        <div className="glass" style={{overflow:'hidden'}}>
          <div style={{overflowX:'auto'}}>
            <table style={{width:'100%',borderCollapse:'collapse'}}>
              <thead>
                <tr style={{borderBottom:'1px solid var(--border)'}}>
                  {['User','Email','Role','Joined','Actions'].map(h => (
                    <th key={h} style={{textAlign:'left',padding:'12px 18px',fontSize:'0.68rem',fontWeight:700,color:'var(--text-muted)',letterSpacing:'0.08em',textTransform:'uppercase'}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => {
                  const cfg = ROLE_CONFIG[u.role] || ROLE_CONFIG.developer;
                  const isMe = u._id === currentUser?._id;
                  return (
                    <tr key={u._id}
                      style={{borderBottom: i < filtered.length-1 ? '1px solid var(--border)' : 'none', transition:'background 0.15s'}}
                      onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.02)'}
                      onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                      <td style={{padding:'14px 18px'}}>
                        <div style={{display:'flex',alignItems:'center',gap:10}}>
                          <Avatar name={u.name} size="sm" />
                          <div>
                            <p style={{fontSize:'0.875rem',fontWeight:600,color:'var(--text-primary)'}}>{u.name}</p>
                            {isMe && <span style={{fontSize:'0.65rem',color:'var(--accent)',fontWeight:700,letterSpacing:'0.03em'}}>YOU</span>}
                          </div>
                        </div>
                      </td>
                      <td style={{padding:'14px 18px'}}>
                        <p style={{fontSize:'0.82rem',color:'var(--text-secondary)',fontFamily:'DM Mono, monospace'}}>{u.email}</p>
                      </td>
                      <td style={{padding:'14px 18px'}}>
                        {isMe ? (
                          <span style={{fontSize:'0.72rem',fontWeight:700,padding:'4px 10px',borderRadius:99,background:cfg.bg,color:cfg.color,border:`1px solid ${cfg.border}`,textTransform:'capitalize'}}>
                            {u.role}
                          </span>
                        ) : (
                          <select value={u.role} onChange={e => handleRoleChange(u._id, e.target.value)}
                            style={{background:'var(--bg-elevated)',border:'1px solid var(--border)',color:'var(--text-primary)',borderRadius:8,padding:'5px 10px',fontSize:'0.82rem',cursor:'pointer',outline:'none',fontFamily:'inherit',transition:'border-color 0.15s'}}
                            onFocus={e => e.target.style.borderColor='var(--accent)'}
                            onBlur={e => e.target.style.borderColor='var(--border)'}>
                            {ROLES.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}
                          </select>
                        )}
                      </td>
                      <td style={{padding:'14px 18px'}}>
                        <p style={{fontSize:'0.8rem',color:'var(--text-muted)'}}>{new Date(u.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</p>
                      </td>
                      <td style={{padding:'14px 18px'}}>
                        {!isMe && (
                          <button onClick={() => handleDelete(u._id)}
                            style={{width:30,height:30,borderRadius:8,background:'transparent',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-muted)',cursor:'pointer',transition:'all 0.15s'}}
                            onMouseEnter={e => { e.currentTarget.style.background='rgba(239,68,68,0.1)'; e.currentTarget.style.color='#f87171'; e.currentTarget.style.borderColor='rgba(239,68,68,0.3)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text-muted)'; e.currentTarget.style.borderColor='var(--border)'; }}>
                            <Trash2 size={13} />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
export default UsersPage;
