import { BarChart3, Package, Users, FileText, TrendingUp, AlertCircle, Download } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { useLocalStorage } from '../hooks/useLocalStorage';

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
  const { addToast } = useToast();
  const [inventory, setInventory] = useLocalStorage('eventcore_inventory', INVENTORY);

  const generateReport = () => {
    addToast('[SYMULACJA] Generowanie raportu miesięcznego...', 'info', 2000);
    setTimeout(() => {
      addToast('✓ Raport wygenerowany i wysłany na email', 'success', 3000);
    }, 2000);
  };

  const downloadReport = () => {
    addToast('[SYMULACJA] Pobieranie raportu finansowego...', 'info', 2000);
    const link = document.createElement('a');
    link.href = '/sample-report.html';
    link.download = 'raport-maj-2026-WZOR.html';
    link.click();
  };

  const restockEquipment = (id: string) => {
    setInventory(inventory.map(item =>
      item.id === id ? { ...item, available: item.available + 2, total: item.total + 2 } : item
    ));
    addToast(`[TEST] Sprzęt ${id} dołożony do magazynu`, 'success', 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Panel Administratora</h2>
        <div className="flex gap-3">
          <button
            onClick={generateReport}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-2 transition-colors"
          >
            <FileText size={18} />
            Generuj Raport
          </button>
          <button
            onClick={downloadReport}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2 transition-colors"
          >
            <Download size={18} />
            Pobierz PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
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
          <span className="text-xs text-gray-500 font-medium">[DANE TESTOWE] Zaktualizowane: {new Date().toLocaleTimeString('pl-PL')}</span>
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
              {inventory.map((item, idx) => (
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
                    <button
                      onClick={() => restockEquipment(item.id)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Uzupełnij
                    </button>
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