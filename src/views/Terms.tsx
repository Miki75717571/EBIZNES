export default function Terms() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Regulamin</h1>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">1. Charakter aplikacji</h2>
        <p className="text-gray-700">
          EventCore Manager jest aplikacją internetową do zarządzania sprzętem i procesami operacyjnymi.
          Aplikacja może przechowywać dane testowe w pamięci przeglądarki dla potrzeb działania interfejsu.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">2. Fikcyjne dane i transakcje</h2>
        <p className="text-gray-700">
          Wszystkie informacje w aplikacji, w tym:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
          <li>Dane klientów i pracowników</li>
          <li>Katalogi produktów</li>
          <li>Zamówienia i faktury</li>
          <li>Transakcje płatności</li>
        </ul>
        <p className="text-gray-700">
          są <strong>całkowicie fikcyjne</strong>. Żaden z tych elementów nie reprezentuje rzeczywistych zdarzeń.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">3. Brak rzeczywistych zobowiązań</h2>
        <p className="text-gray-700">
          Tworzenie zamówień, „płatności" i innych czynności w aplikacji nie tworzy żadnych prawnych
          zobowiązań dla żadnej ze stron. Aplikacja nie wysyła realnych wiadomości e-mail ani SMS.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">4. Dokumenty (faktury, umowy)</h2>
        <p className="text-gray-700">
          Wszelkie dokumenty dostępne do pobrania w aplikacji (faktury, umowy, protokoły) mają charakter
          informacyjny i mogą być wykorzystywane wyłącznie zgodnie z przeznaczeniem systemu.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">5. Dane przechowywane lokalnie</h2>
        <p className="text-gray-700">
          Aplikacja może przechowywać dane tymczasowo w LocalStorage przeglądarki użytkownika.
          Dane te zostaną usunięte po wyczyszczeniu cache przeglądarki.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">6. Bez gwarancji</h2>
        <p className="text-gray-700">
          Aplikacja jest dostarczana w stanie "jak jest" bez żadnych gwarancji, wyrażonych lub dorozumianych.
          Twórca nie odpowiada za żadne szkody wynikające z użytkowania aplikacji.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">7. Używanie w edukacji</h2>
        <p className="text-gray-700">
          Aplikacja może być wykorzystywana w celach operacyjnych, szkoleniowych i wdrożeniowych.
          Użytkownik przyjmuje na siebie odpowiedzialność za zgodne z prawem użytkowanie aplikacji.
        </p>
      </section>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8">
        <p className="text-sm text-blue-800">
          Ostatnia aktualizacja: {new Date().toLocaleDateString('pl-PL')}
        </p>
      </div>
    </div>
  );
}

