import { Link } from 'react-router-dom';
import { Users, CalendarCheck, Wrench, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-12 py-12">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Witaj w EventCore Manager</h1>
        <p className="text-lg text-gray-600">
          Wybierz panel, do którego chcesz się zalogować, aby przetestować funkcjonalności systemu demonstracyjnego.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <Link to="/client" className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow hover:border-blue-300 group">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100 transition-colors">
            <Users size={32} />
          </div>
          <div className="ml-6">
            <h2 className="text-xl font-semibold text-gray-900">Panel Klienta</h2>
            <p className="text-gray-500 mt-1">Przeglądaj ofertę i składaj zamówienia na sprzęt</p>
          </div>
        </Link>

        <Link to="/coordinator" className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow hover:border-green-300 group">
          <div className="p-4 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-100 transition-colors">
            <CalendarCheck size={32} />
          </div>
          <div className="ml-6">
            <h2 className="text-xl font-semibold text-gray-900">Panel Koordynatora</h2>
            <p className="text-gray-500 mt-1">Zarządzaj rezerwacjami i przypisuj zadania</p>
          </div>
        </Link>

        <Link to="/technician" className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow hover:border-orange-300 group">
          <div className="p-4 bg-orange-50 text-orange-600 rounded-lg group-hover:bg-orange-100 transition-colors">
            <Wrench size={32} />
          </div>
          <div className="ml-6">
            <h2 className="text-xl font-semibold text-gray-900">Panel Technika</h2>
            <p className="text-gray-500 mt-1">Sprawdzaj przypisane zlecenia i lokalizacje</p>
          </div>
        </Link>

        <Link to="/admin" className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow hover:border-purple-300 group">
          <div className="p-4 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-100 transition-colors">
            <Shield size={32} />
          </div>
          <div className="ml-6">
            <h2 className="text-xl font-semibold text-gray-900">Panel Administratora</h2>
            <p className="text-gray-500 mt-1">Zarządzaj sprzętem, magazynem i statystykami</p>
          </div>
        </Link>
      </div>
    </div>
  );
}