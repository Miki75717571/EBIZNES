export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Polityka Prywatności</h1>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">1. Zakres polityki</h2>
        <p className="text-gray-700">
          Niniejsza Polityka Prywatności dotyczy aplikacji EventCore Manager.
          Zasady ochrony danych stosowane są w zakresie odpowiadającym funkcjom systemu.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">2. Jakie dane zbieramy</h2>
        <p className="text-gray-700">
          Aplikacja może przetwarzać dane wprowadzone przez użytkownika w formularzach.
        </p>
        <p className="text-gray-700">
          Dane wprowadzane przez użytkownika (np. imiona, adresy w formularzach) mogą być:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
          <li>Przechowywane tymczasowo w LocalStorage przeglądarki</li>
          <li>Wykorzystywane do obsługi bieżącej sesji użytkownika</li>
          <li>Usuwane po wyczyszczeniu danych przeglądarki</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">3. Pliki cookies</h2>
        <p className="text-gray-700">
          Aplikacja może używać plików cookies lub podobnych technologii wyłącznie do działania funkcji technicznych.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">4. Analityka i śledzenie</h2>
        <p className="text-gray-700">
          Aplikacja może korzystać z narzędzi analitycznych i diagnostycznych, jeśli zostaną wdrożone w przyszłości.
          Aktualnie nie są włączone.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">5. Bezpieczeństwo</h2>
        <p className="text-gray-700">
          W celu ochrony danych stosowane są standardowe zabezpieczenia aplikacyjne:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
          <li>Dostęp ograniczany do odpowiednich widoków i funkcji</li>
          <li>Dane w przeglądarce mogą być usuwane przez użytkownika</li>
          <li>Wrażliwe operacje powinny być chronione w wersji produkcyjnej</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">6. Prawa użytkownika</h2>
        <p className="text-gray-700">
          Użytkownik może zarządzać danymi zapisanymi lokalnie w przeglądarce oraz kontaktować się w sprawach związanych z przetwarzaniem danych.
        </p>
        <p className="text-gray-700">
          Dane tymczasowe przechowywane lokalnie można usunąć w ustawieniach przeglądarki.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">7. Kontakt</h2>
        <p className="text-gray-700">
          W przypadku pytań dotyczących tej Polityki Prywatności:
        </p>
        <p className="text-gray-700">
          <strong>E-mail:</strong> contact@eventcore.pl
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">8. Zmiany w polityce</h2>
        <p className="text-gray-700">
          Niniejsza polityka może być aktualizowana wraz z rozwojem aplikacji.
        </p>
      </section>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8">
        <p className="text-sm text-blue-800">
          <strong>Podsumowanie:</strong> EventCore Manager wykorzystuje dane potrzebne do obsługi aplikacji.
        </p>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4">
        <p className="text-sm text-gray-600">
          Ostatnia aktualizacja: {new Date().toLocaleDateString('pl-PL')}
        </p>
      </div>
    </div>
  );
}

