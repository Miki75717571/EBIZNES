import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import ClientView from './views/ClientView';
import CoordinatorView from './views/CoordinatorView';
import AdminView from './views/AdminView';
import TechnicianView from './views/TechnicianView';
import Home from './views/Home';
import Terms from './views/Terms';
import Privacy from './views/Privacy';
import Login from './views/Login';
import Register from './views/Register';
import ToastContainer from './components/ToastContainer';
import { ToastProvider } from './contexts/ToastContext';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';
import { AuthRole } from './types';

function AppContent() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleRoleChange = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleLabels: Record<AuthRole, string> = {
    client: 'Klient',
    coordinator: 'Koordynator',
    technician: 'Technik',
    admin: 'Admin',
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <header className="bg-white/90 backdrop-blur border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="EventCore Logo" className="h-10 object-contain" />
            <div>
              <span className="font-bold text-xl block leading-tight">EventCore Manager</span>
              <span className="text-xs text-gray-500">System obsługi eventów i rezerwacji</span>
            </div>
          </Link>

          <div className="flex items-center justify-between gap-4 sm:justify-end text-sm">
            <nav className="hidden md:flex items-center gap-6 text-gray-600">
              <Link to="/terms" className="hover:text-gray-900 transition-colors">Regulamin</Link>
              <Link to="/privacy" className="hover:text-gray-900 transition-colors">Prywatność</Link>
            </nav>

            {currentUser ? (
              <>
                <span className="hidden lg:inline text-gray-500">
                  {currentUser.name} · {roleLabels[currentUser.role]}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Wyloguj
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Logowanie
                </Link>
                <Link to="/register" className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Rejestracja
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/client"
            element={
              <ProtectedRoute allowedRoles={['client']}>
                <ClientView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/coordinator"
            element={
              <ProtectedRoute allowedRoles={['coordinator']}>
                <CoordinatorView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/technician"
            element={
              <ProtectedRoute allowedRoles={['technician']}>
                <TechnicianView />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminView />
              </ProtectedRoute>
            }
          />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-white font-semibold mb-3">EventCore Manager</h3>
              <p className="text-sm">System zarządzania na potrzeby branży eventowej.</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Panele</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/client" className="hover:text-white transition-colors">Klient</Link></li>
                <li><Link to="/coordinator" className="hover:text-white transition-colors">Koordynator</Link></li>
                <li><Link to="/technician" className="hover:text-white transition-colors">Technik</Link></li>
                <li><Link to="/admin" className="hover:text-white transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Informacje</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/terms" className="hover:text-white transition-colors">Regulamin</Link></li>
                <li><Link to="/privacy" className="hover:text-white transition-colors">Polityka Prywatności</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Kontakt</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-xs text-gray-500">
            <p>© 2026 EventCore Manager.</p>
          </div>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;