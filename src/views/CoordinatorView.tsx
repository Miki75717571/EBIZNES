import { useState } from 'react';
import { MapPin, Calendar, Clock, User, Check } from 'lucide-react';

const MOCK_ORDERS = [
  { id: 'ORD-2026-001', client: 'Jan Kowalski', items: ['Zestaw Nagłośnieniowy PRO', 'Mikrofon Bezprzewodowy Shure'], address: 'Hotel Bristol, Warszawa', date: '2026-06-15', status: 'Nowe' },
  { id: 'ORD-2026-002', client: 'Agencja Eventowa "Gwiazda"', items: ['Ekran LED 4x3m', 'Namiot Eventowy 10x20m'], address: 'Stadion Narodowy, Warszawa', date: '2026-06-20', status: 'W realizacji' },
];

const TECHNICIANS = ['Tomasz W.', 'Marek K.', 'Piotr Z.'];

export default function CoordinatorView() {
  const [orders, setOrders] = useState(MOCK_ORDERS);

  const assignTechnician = (orderId: string, tech: string) => {
    setOrders(orders.map(o => 
      o.id === orderId ? { ...o, status: `Przypisano: ${tech}` } : o
    ));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Zarządzanie Zamówieniami</h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
          Aktywne zamówienia: {orders.length}
        </span>
      </div>

      <div className="grid gap-6">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="font-mono font-semibold text-gray-700">{order.id}</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                  order.status === 'Nowe' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-green-100 text-green-800'
                }`}>
                  {order.status}
                </span>
              </div>
              <div className="text-sm text-gray-500 font-medium">Klient: {order.client}</div>
            </div>
            
            <div className="p-6 flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-3">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Szczegóły wydarzenia</h4>
                <div className="flex items-start gap-2 text-gray-700">
                  <MapPin size={18} className="mt-0.5 text-gray-400" />
                  <span>{order.address}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Calendar size={18} className="text-gray-400" />
                  <span>{order.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock size={18} className="text-gray-400" />
                  <span>Montaż: 08:00</span>
                </div>
              </div>

              <div className="flex-1 space-y-3">
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Sprzęt</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {order.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex-1 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <User size={16} />
                  Przypisz technika
                </h4>
                {order.status === 'Nowe' ? (
                  <div className="space-y-2">
                    {TECHNICIANS.map(tech => (
                      <button
                        key={tech}
                        onClick={() => assignTechnician(order.id, tech)}
                        className="w-full text-left px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-md border border-green-200">
                    <Check size={18} />
                    <span className="font-medium">Zadanie przypisane</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}