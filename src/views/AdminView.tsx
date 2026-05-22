import { BarChart3, Package, Users, FileText, TrendingUp, AlertCircle } from 'lucide-react';

const STATS = [
  { label: 'Przychód (maj)', value: '124 500 PLN', icon: <TrendingUp size={24} />, color: 'text-green-600', bg: 'bg-green-100' },
  { label: 'Aktywne wynajmy', value: '18', icon: <Package size={24} />, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Klienci', value: '1 204', icon: <Users size={24} />, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Sprzęt w naprawie', value: '3', icon: <AlertCircle size={24} />, color: 'text-red-600', bg: 'bg-red-100' },
];

const INVENTORY = [
  { id: 'EQ-001', name: 'Zestaw Nagłośnieniowy PRO', total: 5, available: 2, rented: 3 },
  { id: 'EQ-002', name: 'Ekran LED 4x3m', total: 2, available: 1, rented: 1 },
  { id: 'EQ-003', name: 'Mikrofon Bezprzewodowy Shure', total: 20, available: 15, rented: 5 },
  { id: 'EQ-004', name: 'Namiot Eventowy 10x20m', total: 3, available: 3, rented: 0 },
];

export default function AdminView() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Panel Administratora</h2>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-2">
            <FileText size={18} />
            Generuj Raport
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className={`p-4 rounded-lg ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 size={20} className="text-gray-500" />
            Stan Magazynu
          </h3>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-800">Dodaj sprzęt</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-sm text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Nazwa Sprzętu</th>
                <th className="px-6 py-4 font-semibold text-center">W magazynie</th>
                <th className="px-6 py-4 font-semibold text-center">Wypożyczone</th>
                <th className="px-6 py-4 font-semibold text-center">Razem</th>
                <th className="px-6 py-4 font-semibold text-right">Akcje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {INVENTORY.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-gray-500">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-700 font-bold text-sm">
                      {item.available}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                      {item.rented}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-medium text-gray-700">{item.total}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edytuj</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}