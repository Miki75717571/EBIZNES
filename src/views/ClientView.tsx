import { useState } from 'react';
import { ShoppingCart, CheckCircle, Trash2, Filter, Eye, Download, Speaker, Monitor, Mic, Tent, Lightbulb } from 'lucide-react';
import { PRODUCTS, getUniqueCategories, filterProducts } from '../data/products';
import { useToast } from '../hooks/useToast';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Product } from '../types';

const iconMap: { [key: string]: React.ReactNode } = {
  'Speaker': <Speaker size={24} />,
  'Monitor': <Monitor size={24} />,
  'Mic': <Mic size={24} />,
  'Tent': <Tent size={24} />,
  'Lightbulb': <Lightbulb size={24} />,
};

export default function ClientView() {
  const { addToast } = useToast();
  const [cart, setCart] = useLocalStorage<number[]>('eventcore_cart', []);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPayingSimulation, setIsPayingSimulation] = useState(false);
  const [eventAddress, setEventAddress] = useState('');
  const [eventDate, setEventDate] = useState('');

  const categories = getUniqueCategories();
  const filteredProducts = filterProducts(PRODUCTS, selectedCategory, priceRange, searchTerm);

  const addToCart = (product: Product) => {
    setCart([...cart, product.id]);
    addToast(`${product.name} dodany do zamówienia`, 'success', 3000);
  };

  const removeFromCart = (index: number) => {
    const product = PRODUCTS.find(p => p.id === cart[index]);
    setCart(cart.filter((_, i) => i !== index));
    if (product) {
      addToast(`${product.name} usunięty z zamówienia`, 'info', 2000);
    }
  };

  const handleSimulatePayment = async () => {
    if (!eventAddress.trim() || !eventDate) {
      addToast('Uzupełnij adres i datę wydarzenia', 'warning');
      return;
    }

    setIsPayingSimulation(true);
    addToast('[SYMULACJA] Przetwarzanie płatności testowej...', 'info', 2000);

    // Symulacja czasu przetwarzania
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsPayingSimulation(false);
    addToast('✓ [SYMULACJA] Płatność testowa zakończona pomyślnie!', 'success', 4000);
    addToast('[SYMULACJA] E-mail z potwierdzeniem wysłany na email@example.com', 'success', 4000);

    setOrderPlaced(true);
    setCart([]);
    setEventAddress('');
    setEventDate('');
  };

  const downloadInvoice = () => {
    addToast('[SYMULACJA] Pobieranie dokumentu wzorcowego...', 'info', 2000);
    // W prawdziwej aplikacji byłoby tu pobieranie PDF z /public
    const link = document.createElement('a');
    link.href = '/sample-invoice.html';
    link.download = 'faktura-wzor.html';
    link.click();
  };

  const cartTotal = cart.reduce((sum, id) => sum + (PRODUCTS.find(p => p.id === id)?.price || 0), 0);

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <CheckCircle size={64} className="text-green-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dziękujemy za zamówienie!</h2>
        <p className="text-gray-600 mb-4">Zamówienie nr: <span className="font-mono font-bold">ORD-2026-001</span></p>
        <p className="text-gray-600 mb-8">Twoje zamówienie zostało przekazane do koordynatora. Na email wyslano potwierdzenie.</p>
        <div className="flex gap-3">
          <button
            onClick={() => setOrderPlaced(false)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Wróć do katalogu
          </button>
          <button
            onClick={downloadInvoice}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2"
          >
            <Download size={18} />
            Pobierz dokument
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Katalog Sprzętu</h2>

          {/* Filtry */}
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter size={18} className="text-gray-600" />
              <span className="font-semibold text-gray-900">Filtry</span>
            </div>

            {/* Wyszukiwanie */}
            <input
              type="text"
              placeholder="Szukaj sprzętu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
            />

            {/* Kategorie */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">Kategoria</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${!selectedCategory ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                >
                  Wszystkie
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Zakres ceny */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Cena: 0 - {priceRange[1]} PLN
              </label>
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>

          {/* Produkty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(item => (
                <div key={item.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3 text-blue-600">
                    {iconMap[item.icon]}
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">{item.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-gray-600 font-medium mb-4">{item.price} PLN / dzień</p>
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-auto w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Dodaj do zamówienia
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500 col-span-2 text-center py-8">Brak produktów spełniających kryteria filtru</p>
            )}
          </div>
        </div>
      </div>

      {/* Koszyk */}
      <div className="w-full md:w-96">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-6">
          <div className="flex items-center gap-2 mb-4">
            <ShoppingCart className="text-gray-700" />
            <h2 className="text-xl font-bold text-gray-900">Twoje zamówienie</h2>
          </div>
          
          {cart.length === 0 ? (
            <p className="text-gray-500 text-sm">Koszyk jest pusty. Wybierz sprzęt z katalogu.</p>
          ) : (
            <div className="space-y-4">
              <ul className="space-y-2 max-h-48 overflow-y-auto">
                {cart.map((id, index) => {
                  const item = PRODUCTS.find(c => c.id === id);
                  return (
                    <li key={index} className="flex justify-between items-center text-sm border-b border-gray-100 pb-2">
                      <div className="flex-1">
                        <span className="text-gray-700 truncate pr-2">{item?.name}</span>
                        <div className="text-xs text-gray-500">{item?.price} PLN</div>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-2 flex justify-between font-bold text-lg border-t border-gray-200">
                <span>Suma:</span>
                <span>{cartTotal} PLN</span>
              </div>
              <div className="pt-4 space-y-3">
                <input
                  type="text"
                  placeholder="Adres wydarzenia"
                  value={eventAddress}
                  onChange={(e) => setEventAddress(e.target.value)}
                  className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full text-sm p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button
                  onClick={handleSimulatePayment}
                  disabled={isPayingSimulation}
                  className="w-full py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
                >
                  {isPayingSimulation ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      Przetwarzanie...
                    </>
                  ) : (
                    <>
                      <Eye size={18} />
                      Dokonaj płatności (DEMO)
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}