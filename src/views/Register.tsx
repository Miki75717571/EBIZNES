import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, UserPlus, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const navigate = useNavigate();
  const { registerClient } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [acceptRodo, setAcceptRodo] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!acceptTerms || !acceptPrivacy || !acceptRodo) {
      setLoading(false);
      setError('Aby założyć konto, zaakceptuj regulamin, politykę prywatności oraz zgodę RODO.');
      return;
    }

    try {
      const user = registerClient({ name, email, password });
      navigate(`/${user.role}`, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd rejestracji.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Rejestracja klienta</h1>
          <p className="text-gray-600">Załóż konto klienta i przejdź do panelu po zalogowaniu.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Imię i nazwisko</label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Jan Kowalski"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="klient@twojadomena.pl"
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
                placeholder="Minimum 6 znaków"
                required
              />
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={e => setAcceptTerms(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                required
              />
              <span>
                <strong>Regulamin strony*</strong> — akceptuję treść dokumentu.
              </span>
            </label>

            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={acceptPrivacy}
                onChange={e => setAcceptPrivacy(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                required
              />
              <span>
                <strong>Polityka Prywatności*</strong> — akceptuję zasady przetwarzania danych.
              </span>
            </label>

            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={acceptRodo}
                onChange={e => setAcceptRodo(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                required
              />
              <span>
                <strong>RODO*</strong> — wyrażam zgodę na przetwarzanie danych osobowych w zakresie niezbędnym do utworzenia konta.
              </span>
            </label>

            <p className="text-xs text-gray-500 pt-1">
              * pola obowiązkowe. Zgody są wymagane do utworzenia konta.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
          >
            <UserPlus size={18} />
            {loading ? 'Tworzenie konta...' : 'Załóż konto'}
          </button>
        </form>

        <div className="flex items-center justify-between text-sm">
          <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
            Mam już konto <ArrowRight size={14} />
          </Link>
          <Link to="/" className="text-gray-500 hover:text-gray-700">Powrót</Link>
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl border border-gray-200 p-8 space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Wskazówka</h2>
        <p className="text-gray-700">
          Po zaznaczeniu wymaganych zgód i utworzeniu konta klient zostanie przeniesiony do swojego panelu.
        </p>
      </div>
    </div>
  );
}

