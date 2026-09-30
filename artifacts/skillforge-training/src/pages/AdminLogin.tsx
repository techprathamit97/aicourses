import { useState, type FormEvent } from 'react';
import { useLocation } from 'wouter';
import { Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { adminLogin } from '@/lib/blogStore';

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (adminLogin(password)) {
        navigate('/admin/blog');
      } else {
        setError('Incorrect password. Please try again.');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-icon">
          <Lock size={26} />
        </div>
        <h1>Admin Login</h1>
        <p>AI Academy — Blog Admin Panel</p>

        <form onSubmit={submit} noValidate className="admin-login-form">
          <div className="field">
            <label htmlFor="admin-password">Admin Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-password"
                type={show ? 'text' : 'password'}
                className="text-input"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="rte-btn"
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none' }}
                onClick={() => setShow(s => !s)}
                aria-label={show ? 'Hide password' : 'Show password'}
              >
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && <p className="error-text" role="alert">{error}</p>}

          <button
            type="submit"
            className="button button-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
            disabled={loading || !password}
          >
            {loading ? 'Checking…' : <>Sign In <ArrowRight size={14} /></>}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: 11, color: 'var(--muted-foreground)', textAlign: 'center' }}>
          This panel is for authorised administrators only.
        </p>
      </div>
    </div>
  );
}
