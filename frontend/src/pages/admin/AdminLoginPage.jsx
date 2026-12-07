import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';
import SeoHead from '../../components/common/SeoHead';
import { useAuth } from '../../context/AuthContext';

const AdminLoginPage = () => {
  const { admin, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Sign-in failed. Verify your admin credentials and backend connection.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Admin Sign In | HELP AND HAPPINESS"
        description="Authorized administrator sign-in."
        noIndex
      />
      <div className="flex min-h-screen flex-col justify-center bg-navy-950 px-4 py-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 text-center">
            <Link to="/" className="inline-block">
              <BrandLogo light />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white p-8 shadow-elevated">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-navy-900">Admin Dashboard Login</h1>
                <p className="text-xs text-slate-500">HELP AND HAPPINESS Operations Portal</p>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-xs font-bold text-navy-900">
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@helpandhappinesss.com"
                  className="input-field"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-bold text-navy-900"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full justify-center py-3.5 disabled:opacity-60"
              >
                {submitting ? 'Signing In...' : 'Sign In Securely'}
              </button>
            </form>

            <div className="mt-6 rounded-2xl bg-surface-light p-4 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <p>
                  Public registration is disabled for security. Initial admin accounts are
                  provisioned via the backend CLI (<code className="font-mono">npm run create-admin</code>).
                </p>
              </div>
            </div>

            <div className="mt-5 text-center">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 hover:text-brand-600"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Public Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginPage;
