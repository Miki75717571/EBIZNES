import { useState } from 'react';
import { ShoppingCart, CheckCircle, Speaker, Monitor, Mic, Tent } from 'lucide-react';

const CATALOG = [
  { id: 1, name: 'Zestaw Nagłośnieniowy PRO', category: 'Nagłośnienie', price: 1500, icon: <Speaker size={24} /> },
  { id: 2, name: 'Ekran LED 4x3m', category: 'Wizualizacje', price: 3200, icon: <Monitor size={24} /> },
  { id: 3, name: 'Mikrofon Bezprzewodowy Shure', category: 'Nagłośnienie', price: 150, icon: <Mic size={24} /> },
  { id: 4, name: 'Namiot Eventowy 10x20m', category: 'Infrastruktura', price: 4500, icon: <Tent size={24} /> },
];

export default function ClientView() {
  const [cart, setCart] = useState<number[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (id: number) => {
    setCart([...cart, id]);
  };

  const placeOrder = () => {
    if (cart.length > 0) {
      setOrderPlaced(true);
      setCart([]);
    }
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <CheckCircle size={64} className="text-green-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dziękujemy za zamówienie!</h2>
        <p className="text-gray-600 mb-8">Twoje zamówienie zostało przekazane do koordynatora.</p>
        <button 
          onClick={() => setOrderPlaced(false)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Wróć do katalogu
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Katalog Sprzętu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATALOG.map(item => (
            <div key={item.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-3 mb-3 text-blue-600">
                {item.icon}
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{item.category}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
              <p className="text-gray-600 font-medium mb-4">{item.price} PLN / dzień</p>
              <button 
                onClick={() => addToCart(item.id)}
                className="mt-auto w-full py-2 bg-gray-100 text-gray-800 font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                Dodaj do zamówienia
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full md:w-80">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-6">
          <div className="flex items-center gap-2 mb-4">
            <ShoppingCart className="text-gray-700" />
            <h2 className="text-xl font-bold text-gray-900">Twoje zamówienie</h2>
          </div>
          
          {cart.length === 0 ? (
            <p className="text-gray-500 text-sm">Koszyk jest pusty. Wybierz sprzęt z katalogu.</p>
          ) : (
            <div className="space-y-4">
              <ul className="space-y-2">
                {cart.map((id, index) => {
                  const item = CATALOG.find(c => c.id === id);
                  return (
                    <li key={index} className="flex justify-between text-sm border-b border-gray-100 pb-2">
                      <span className="text-gray-700 truncate pr-2">{item?.name}</span>
                      <span className="font-medium">{item?.price} PLN</span>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-2 flex justify-between font-bold text-lg">
                <span>Suma:</span>
                <span>{cart.reduce((sum, id) => sum + (CATALOG.find(c => c.id === id)?.price || 0), 0)} PLN</span>
              </div>
              <div className="pt-4 space-y-3">
                <input type="text" placeholder="Adres wydarzenia" className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                <input type="date" className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                <button 
                  onClick={placeOrder}
                  className="w-full py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle size={18} />
                  Złóż zamówienie
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}