import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail, LogIn } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const SAMPLE_ACCOUNTS = [
  { label: 'Administrator', email: 'admin@eventcore.pl', password: 'admin123' },
  { label: 'Koordynator', email: 'koordynator@eventcore.pl', password: 'koord123' },
  { label: 'Technik', email: 'technik@eventcore.pl', password: 'technik123' },
  { label: 'Klient testowy', email: 'klient@eventcore.pl', password: 'klient123' },
];

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = (location.state as { from?: string } | null)?.from;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = login(email, password);
      navigate(from || `/${user.role}`, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd logowania.');
    } finally {
      setLoading(false);
    }
  };

  const fillSample = (sampleEmail: string, samplePassword: string) => {
    setEmail(sampleEmail);
    setPassword(samplePassword);
  };

  return (
    <div className="max-w-5xl mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Logowanie</h1>
          <p className="text-gray-600">Zaloguj się do odpowiedniego panelu swojej roli.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="np. technik@eventcore.pl"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hasło</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Wpisz hasło"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            <LogIn size={18} />
            {loading ? 'Logowanie...' : 'Zaloguj się'}
          </button>
        </form>

        <div className="flex items-center justify-between text-sm">
          <Link to="/register" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
            Załóż konto klienta <ArrowRight size={14} />
          </Link>
          <Link to="/" className="text-gray-500 hover:text-gray-700">Powrót</Link>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-2">Konta testowe</h2>
          <p className="text-sm text-blue-800 mb-4">
            Role technik/koordynator/admin są już przygotowane. Klient może założyć własne konto.
          </p>
          <div className="space-y-3">
            {SAMPLE_ACCOUNTS.map(sample => (
              <button
                key={sample.email}
                onClick={() => fillSample(sample.email, sample.password)}
                className="w-full text-left bg-white border border-blue-200 rounded-lg px-4 py-3 hover:bg-blue-50 transition-colors"
                type="button"
              >
                <div className="flex justify-between gap-3 items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{sample.label}</p>
                    <p className="text-xs text-gray-500">{sample.email}</p>
                  </div>
                  <span className="text-xs font-medium text-blue-600">Użyj</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

