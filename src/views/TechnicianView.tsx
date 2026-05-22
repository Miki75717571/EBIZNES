import { useState } from 'react';
import { MapPin, Navigation, CheckSquare, Phone, AlertTriangle, Copy } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { useLocalStorage } from '../hooks/useLocalStorage';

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
  const { addToast } = useToast();
  const [tasks, setTasks] = useLocalStorage('eventcore_tasks', TASKS);

  const completeTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'completed' } : t));
    addToast('✓ Montaż zaznaczony jako zakończony', 'success', 3000);
  };

  const reportProblem = (id: string) => {
    addToast('[SYMULACJA] Problem zgłoszony - Manager otrzyma powiadomienie SMS', 'warning', 3000);
  };

  const showNavigation = (address: string) => {
    addToast(`[SYMULACJA] Uruchamianie nawigacji do: ${address}`, 'info', 2000);
  };

  const copyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    addToast('Numer telefonu skopiowany', 'success', 2000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
          <span className="font-bold text-xl">TW</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Witaj, Tomasz</h2>
          <p className="text-gray-500">Twój harmonogram na dzisiaj ({new Date().toLocaleDateString('pl-PL')})</p>
        </div>
      </div>

      <div className="space-y-6">
        {tasks.map(task => (
          <div key={task.id} className={`bg-white rounded-xl border ${task.status === 'completed' ? 'border-green-200 bg-green-50/30' : 'border-gray-200'} shadow-sm overflow-hidden hover:shadow-md transition-shadow`}>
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
                      <span>{task.client}</span>
                      <button
                        onClick={() => copyPhone(task.phone)}
                        className="ml-auto flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        <Copy size={14} />
                        {task.phone}
                      </button>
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

                <div className="sm:w-56 flex flex-col gap-3">
                  <button
                    onClick={() => showNavigation(task.address)}
                    className="w-full py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Navigation size={18} />
                    Nawiguj
                  </button>
                  <button
                    onClick={() => reportProblem(task.id)}
                    className="w-full py-2.5 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2 border border-red-200"
                  >
                    <AlertTriangle size={18} />
                    Zgłoś problem
                  </button>
                  {task.status !== 'completed' && (
                    <button 
                      onClick={() => completeTask(task.id)}
                      className="w-full py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 mt-auto"
                    >
                      <CheckSquare size={18} />
                      Zakończ montaż ✓
                    </button>
                  )}
                  {task.status === 'completed' && (
                    <div className="w-full py-2.5 bg-green-100 text-green-700 font-medium rounded-lg flex items-center justify-center gap-2 border border-green-300">
                      <CheckSquare size={18} />
                      Zakończono
                    </div>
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