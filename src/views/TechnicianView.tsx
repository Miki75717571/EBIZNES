import { useState } from 'react';
import { MapPin, Navigation, CheckSquare, Phone, AlertTriangle } from 'lucide-react';

const TASKS = [
  { 
    id: 'ORD-2026-001', 
    client: 'Jan Kowalski', 
    phone: '+48 123 456 789',
    address: 'Hotel Bristol, Warszawa', 
    time: '08:00',
    items: ['Zestaw Nagłośnieniowy PRO', 'Mikrofon Bezprzewodowy Shure'],
    status: 'pending'
  }
];

export default function TechnicianView() {
  const [tasks, setTasks] = useState(TASKS);

  const completeTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'completed' } : t));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
          <span className="font-bold text-xl">TW</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Witaj, Tomasz</h2>
          <p className="text-gray-500">Twój harmonogram na dzisiaj (22 maja 2026)</p>
        </div>
      </div>

      <div className="space-y-6">
        {tasks.map(task => (
          <div key={task.id} className={`bg-white rounded-xl border ${task.status === 'completed' ? 'border-green-200 bg-green-50/30' : 'border-gray-200'} shadow-sm overflow-hidden`}>
            <div className={`px-6 py-3 border-b flex justify-between items-center ${task.status === 'completed' ? 'bg-green-100 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
              <span className="font-mono font-semibold text-gray-700">{task.id}</span>
              <span className="font-bold text-lg">{task.time}</span>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{task.address}</h3>
                    <div className="flex items-center gap-2 text-gray-600 mt-1">
                      <Phone size={16} />
                      <span>{task.client} ({task.phone})</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Sprzęt do montażu</h4>
                    <ul className="space-y-1">
                      {task.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700">
                          <CheckSquare size={16} className="text-blue-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="sm:w-48 flex flex-col gap-3">
                  <button className="w-full py-2.5 bg-gray-100 text-gray-800 font-medium rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <Navigation size={18} />
                    Nawiguj
                  </button>
                  <button className="w-full py-2.5 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
                    <AlertTriangle size={18} />
                    Zgłoś problem
                  </button>
                  {task.status !== 'completed' && (
                    <button 
                      onClick={() => completeTask(task.id)}
                      className="w-full py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 mt-auto"
                    >
                      <CheckSquare size={18} />
                      Zakończ montaż
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}