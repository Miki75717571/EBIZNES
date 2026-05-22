import React, { useState } from 'react';
import { ChevronDown, Zap } from 'lucide-react';

interface DevPanelProps {
  onRoleChange: (role: string) => void;
}

const DevPanel: React.FC<DevPanelProps> = ({ onRoleChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    { id: 'client', label: 'Klient', path: '/client' },
    { id: 'coordinator', label: 'Koordynator', path: '/coordinator' },
    { id: 'technician', label: 'Technik', path: '/technician' },
    { id: 'admin', label: 'Admin', path: '/admin' },
  ];

  const handleRoleSelect = (role: string) => {
    onRoleChange(role);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-lg text-sm font-medium"
          title="DEV: Szybkie przełączanie ról"
        >
          <Zap size={16} />
          Dev Panel
          <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute bottom-full mb-2 left-0 bg-white rounded-lg shadow-lg border border-gray-200 py-2 w-48">
            <p className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Szybka zmiana roli:
            </p>
            {roles.map(role => (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.path)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 transition-colors"
              >
                → {role.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DevPanel;

