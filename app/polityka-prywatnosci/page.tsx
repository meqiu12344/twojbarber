import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function PolitykaPrivatnosci() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-8 text-amber-600">Polityka Prywatności</h1>
          
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Informacje ogólne</h2>
              <p className="mb-4">
                Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych 
                przekazanych przez Użytkowników w związku z korzystaniem przez nich z usług dostępnych 
                w serwisie Bryle z Brodą.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Administrator danych</h2>
              <p className="mb-4">
                Administratorem danych osobowych jest Bryle z Brodą, ul. Główna 42, 00-123 Warszawa, 
                NIP: 123-456-78-90.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Rodzaje przetwarzanych danych</h2>
              <p className="mb-4">Administrator przetwarza następujące dane osobowe:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Imię i nazwisko</li>
                <li>Adres e-mail</li>
                <li>Numer telefonu</li>
                <li>Dane dotyczące wybranej usługi i terminu wizyty</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Cel przetwarzania danych</h2>
              <p className="mb-4">Dane osobowe są przetwarzane w celu:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Realizacji umowy o świadczenie usług barberskich</li>
                <li>Obsługi rezerwacji i potwierdzeń wizyt</li>
                <li>Kontaktu z klientem</li>
                <li>Prowadzenia działań marketingowych (za zgodą)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Podstawa prawna przetwarzania</h2>
              <p className="mb-4">
                Przetwarzanie danych osobowych odbywa się na podstawie:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Art. 6 ust. 1 lit. b RODO - wykonanie umowy</li>
                <li>Art. 6 ust. 1 lit. a RODO - zgoda użytkownika</li>
                <li>Art. 6 ust. 1 lit. f RODO - prawnie uzasadniony interes administratora</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Okres przechowywania danych</h2>
              <p className="mb-4">
                Dane osobowe przechowywane są przez okres niezbędny do realizacji celów przetwarzania, 
                a po tym czasie przez okres oraz w zakresie wymaganym przez przepisy prawa.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Prawa użytkownika</h2>
              <p className="mb-4">Użytkownik ma prawo do:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Dostępu do swoich danych osobowych</li>
                <li>Sprostowania danych</li>
                <li>Usunięcia danych</li>
                <li>Ograniczenia przetwarzania</li>
                <li>Przenoszenia danych</li>
                <li>Wniesienia sprzeciwu wobec przetwarzania</li>
                <li>Cofnięcia zgody w dowolnym momencie</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Pliki cookies</h2>
              <p className="mb-4">
                Serwis wykorzystuje pliki cookies. Szczegółowe informacje znajdują się w 
                <a href="/cookies" className="text-amber-600 hover:text-amber-500 ml-1">Polityce Cookies</a>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Kontakt</h2>
              <p className="mb-4">
                W sprawach związanych z ochroną danych osobowych można skontaktować się pod adresem: 
                <a href="mailto:kontakt@brylezbroda.pl" className="text-amber-600 hover:text-amber-500 ml-1">
                  kontakt@brylezbroda.pl
                </a>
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
