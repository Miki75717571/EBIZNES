import { Product } from '../types';

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Zestaw Nagłośnieniowy PRO', category: 'Nagłośnienie', price: 1500, icon: 'Speaker' },
  { id: 2, name: 'Ekran LED 4x3m', category: 'Wizualizacje', price: 3200, icon: 'Monitor' },
  { id: 3, name: 'Mikrofon Bezprzewodowy Shure', category: 'Nagłośnienie', price: 150, icon: 'Mic' },
  { id: 4, name: 'Namiot Eventowy 10x20m', category: 'Infrastruktura', price: 4500, icon: 'Tent' },
  { id: 5, name: 'Projector 10000 lm', category: 'Wizualizacje', price: 800, icon: 'Monitor' },
  { id: 6, name: 'Zestaw Oświetlenia LED', category: 'Oświetlenie', price: 2200, icon: 'Lightbulb' },
];

export const getUniqueCategories = (): string[] => {
  const categories = new Set(PRODUCTS.map(p => p.category));
  return Array.from(categories).sort();
};

export const filterProducts = (
  products: Product[],
  category: string | null,
  priceRange: [number, number],
  searchTerm: string
): Product[] => {
  return products.filter(product => {
    const matchCategory = !category || product.category === category;
    const matchPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchSearch = !searchTerm || product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchPrice && matchSearch;
  });
};

