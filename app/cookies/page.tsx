import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Cookies() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-8 text-amber-600">Polityka Cookies</h1>
          
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Czym są pliki cookies?</h2>
              <p className="mb-4">
                Pliki cookies to małe pliki tekstowe zapisywane na urządzeniu użytkownika podczas 
                przeglądania stron internetowych. Cookies pozwalają stronie zapamiętać wybrane 
                przez użytkownika ustawienia i preferencje.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Rodzaje wykorzystywanych cookies</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-amber-600 pl-4">
                  <h3 className="text-xl font-bold text-white mb-2">Cookies niezbędne</h3>
                  <p className="mb-2">
                    Te pliki cookies są konieczne do prawidłowego funkcjonowania strony. 
                    Umożliwiają podstawowe funkcje takie jak nawigacja po stronie i dostęp do 
                    bezpiecznych obszarów witryny.
                  </p>
                  <p className="text-sm text-gray-400">Czas przechowywania: sesja</p>
                </div>

                <div className="border-l-4 border-amber-600 pl-4">
                  <h3 className="text-xl font-bold text-white mb-2">Cookies funkcjonalne</h3>
                  <p className="mb-2">
                    Te pliki cookies umożliwiają stronie zapamiętanie wyborów dokonanych przez 
                    użytkownika (takich jak nazwa użytkownika, język lub region) i zapewniają 
                    bardziej spersonalizowane funkcje.
                  </p>
                  <p className="text-sm text-gray-400">Czas przechowywania: do 12 miesięcy</p>
                </div>

                <div className="border-l-4 border-amber-600 pl-4">
                  <h3 className="text-xl font-bold text-white mb-2">Cookies analityczne</h3>
                  <p className="mb-2">
                    Te pliki cookies pomagają nam zrozumieć, jak odwiedzający korzystają ze strony. 
                    Informacje zbierane przez te cookies są agregowane i anonimowe.
                  </p>
                  <p className="text-sm text-gray-400">Czas przechowywania: do 24 miesięcy</p>
                </div>

                <div className="border-l-4 border-amber-600 pl-4">
                  <h3 className="text-xl font-bold text-white mb-2">Cookies marketingowe</h3>
                  <p className="mb-2">
                    Te pliki cookies są używane do śledzenia odwiedzających na stronach internetowych. 
                    Ich celem jest wyświetlanie reklam, które są istotne i interesujące dla 
                    poszczególnych użytkowników.
                  </p>
                  <p className="text-sm text-gray-400">Czas przechowywania: do 24 miesięcy</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Cele wykorzystania cookies</h2>
              <p className="mb-4">Wykorzystujemy pliki cookies w następujących celach:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Zapamiętywanie preferencji użytkownika</li>
                <li>Analizowanie ruchu na stronie</li>
                <li>Personalizacja treści</li>
                <li>Usprawnienie procesu rezerwacji</li>
                <li>Zbieranie statystyk odwiedzin</li>
                <li>Wyświetlanie dostosowanych reklam</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Cookies stron trzecich</h2>
              <p className="mb-4">
                Nasza strona może wykorzystywać cookies następujących usług zewnętrznych:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Google Analytics</strong> - analiza ruchu na stronie</li>
                <li><strong>Facebook Pixel</strong> - remarketing i analiza konwersji</li>
                <li><strong>Google Maps</strong> - wyświetlanie mapy z lokalizacją salonu</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Zarządzanie plikami cookies</h2>
              <p className="mb-4">
                Użytkownik ma możliwość zarządzania plikami cookies za pomocą ustawień przeglądarki. 
                Może w każdej chwili:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Zablokować automatyczne przyjmowanie cookies</li>
                <li>Usunąć już zapisane pliki cookies</li>
                <li>Otrzymywać powiadomienie przed zapisaniem cookies</li>
                <li>Wybrać, które cookies są dozwolone</li>
              </ul>
              <p className="mt-4">
                Należy jednak pamiętać, że wyłączenie cookies może wpłynąć na funkcjonalność strony.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Jak wyłączyć cookies?</h2>
              <div className="space-y-3">
                <p><strong className="text-white">Chrome:</strong> Ustawienia → Prywatność i bezpieczeństwo → Pliki cookie</p>
                <p><strong className="text-white">Firefox:</strong> Opcje → Prywatność i bezpieczeństwo → Ciasteczka</p>
                <p><strong className="text-white">Safari:</strong> Preferencje → Prywatność → Pliki cookie</p>
                <p><strong className="text-white">Edge:</strong> Ustawienia → Pliki cookie i uprawnienia witryn</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Zgoda na cookies</h2>
              <p className="mb-4">
                Korzystając z naszej strony internetowej, wyrażasz zgodę na wykorzystywanie plików 
                cookies zgodnie z niniejszą Polityką Cookies. Jeśli nie zgadzasz się na używanie 
                cookies, możesz je wyłączyć w ustawieniach przeglądarki lub zaprzestać korzystania 
                ze strony.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Zmiany w Polityce Cookies</h2>
              <p className="mb-4">
                Zastrzegamy sobie prawo do wprowadzania zmian w niniejszej Polityce Cookies. 
                O wszelkich zmianach będziemy informować na tej stronie.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Kontakt</h2>
              <p className="mb-4">
                W sprawach dotyczących Polityki Cookies prosimy o kontakt:
              </p>
              <p className="mb-2">Email: <a href="mailto:kontakt@brylezbroda.pl" className="text-amber-600 hover:text-amber-500">kontakt@brylezbroda.pl</a></p>
              <p className="mb-2">Telefon: +48 123 456 789</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Więcej informacji</h2>
              <p className="mb-4">
                Więcej informacji o przetwarzaniu danych osobowych znajdziesz w naszej 
                <a href="/polityka-prywatnosci" className="text-amber-600 hover:text-amber-500 ml-1">
                  Polityce Prywatności
                </a>.
              </p>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-800">
              <p className="text-sm text-gray-500">
                Ostatnia aktualizacja: {new Date().toLocaleDateString('pl-PL')}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
