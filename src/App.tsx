import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ClientView from './views/ClientView';
import CoordinatorView from './views/CoordinatorView';
import AdminView from './views/AdminView';
import TechnicianView from './views/TechnicianView';
import Home from './views/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="EventCore Logo" className="h-10" />
              <span className="font-bold text-xl hidden sm:block">EventCore Manager</span>
            </Link>
            <nav className="flex gap-4 text-sm font-medium">
              <Link to="/client" className="hover:text-blue-600">Klient</Link>
              <Link to="/coordinator" className="hover:text-blue-600">Koordynator</Link>
              <Link to="/technician" className="hover:text-blue-600">Technik</Link>
              <Link to="/admin" className="hover:text-blue-600">Admin</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/client" element={<ClientView />} />
            <Route path="/coordinator" element={<CoordinatorView />} />
            <Route path="/technician" element={<TechnicianView />} />
            <Route path="/admin" element={<AdminView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;