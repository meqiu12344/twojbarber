import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Regulamin() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-8 text-amber-600">Regulamin</h1>
          
          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§1 Postanowienia ogólne</h2>
              <p className="mb-4">
                Niniejszy Regulamin określa zasady korzystania z usług świadczonych przez salon 
                barberski Bryle z Brodą oraz zasady rezerwacji wizyt.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§2 Definicje</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Salon</strong> - salon barberski Bryle z Brodą, ul. Główna 42, 00-123 Warszawa</li>
                <li><strong>Klient</strong> - osoba korzystająca z usług Salonu</li>
                <li><strong>Usługa</strong> - wszelkie usługi barberskie oferowane przez Salon</li>
                <li><strong>Rezerwacja</strong> - zamówienie terminu wizyty w Salonie</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§3 Rezerwacja wizyt</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Rezerwacji można dokonać przez formularz na stronie, telefonicznie lub osobiście w Salonie</li>
                <li>Rezerwacja wymaga podania: imienia, nazwiska, numeru telefonu oraz wybranej usługi</li>
                <li>Potwierdzenie rezerwacji następuje przez kontakt telefoniczny lub e-mailowy</li>
                <li>Klient zobowiązany jest przybyć na umówioną wizytę punktualnie</li>
                <li>Spóźnienie powyżej 15 minut może skutkować anulowaniem rezerwacji</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§4 Anulowanie i przesunięcie wizyty</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Klient może anulować lub przesunąć wizytę bez ponoszenia kosztów</li>
                <li>Odwołanie wizyty powinno nastąpić co najmniej 24 godziny przed umówionym terminem</li>
                <li>Odwołanie należy zgłosić telefonicznie lub poprzez e-mail</li>
                <li>Wielokrotne niestawienie się na wizytę bez wcześniejszego odwołania może skutkować odmową przyjęcia kolejnych rezerwacji</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§5 Ceny i płatności</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Aktualne ceny usług dostępne są na stronie internetowej oraz w Salonie</li>
                <li>Płatność za usługę następuje po jej wykonaniu</li>
                <li>Salon akceptuje płatności gotówką oraz kartą płatniczą</li>
                <li>Ceny mogą ulec zmianie, jednak nie wpływa to na rezerwacje już potwierdzone</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§6 Kursy barberskie</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Szczegółowe informacje o kursach dostępne są na stronie internetowej</li>
                <li>Zapisy na kursy wymagają wpłaty zadatku w wysokości 30% wartości kursu</li>
                <li>Zadatek nie podlega zwrotowi w przypadku rezygnacji w mniej niż 14 dni przed rozpoczęciem kursu</li>
                <li>Pozostała kwota powinna zostać uiszczona przed rozpoczęciem kursu</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§7 Reklamacje</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Klient ma prawo zgłosić reklamację w przypadku niezadowalającej jakości usługi</li>
                <li>Reklamacje należy zgłaszać niezwłocznie po wykonaniu usługi</li>
                <li>Reklamacje rozpatrywane są indywidualnie w terminie do 14 dni</li>
                <li>W uzasadnionych przypadkach Salon zobowiązuje się do poprawy usługi lub zwrotu płatności</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§8 Bezpieczeństwo i higiena</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Salon zapewnia najwyższe standardy higieny i bezpieczeństwa</li>
                <li>Wszystkie narzędzia są dezynfekowane zgodnie z obowiązującymi normami</li>
                <li>Klient zobowiązany jest poinformować o ewentualnych alergiach lub schorzeniach skóry</li>
                <li>Salon zastrzega sobie prawo odmowy świadczenia usługi w przypadku stwierdzenia przeciwwskazań zdrowotnych</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§9 Dane osobowe</h2>
              <p className="mb-4">
                Szczegółowe informacje dotyczące przetwarzania danych osobowych znajdują się w 
                <a href="/polityka-prywatnosci" className="text-amber-600 hover:text-amber-500 ml-1">
                  Polityce Prywatności
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§10 Postanowienia końcowe</h2>
              <ol className="list-decimal list-inside space-y-3 ml-4">
                <li>Salon zastrzega sobie prawo do zmiany Regulaminu</li>
                <li>O zmianach Klienci zostaną poinformowani na stronie internetowej</li>
                <li>W sprawach nieuregulowanych niniejszym Regulaminem stosuje się przepisy prawa polskiego</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">§11 Kontakt</h2>
              <p className="mb-2">Bryle z Brodą</p>
              <p className="mb-2">ul. Główna 42, 00-123 Warszawa</p>
              <p className="mb-2">Tel: +48 123 456 789</p>
              <p className="mb-2">Email: kontakt@brylezbroda.pl</p>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-800">
              <p className="text-sm text-gray-500">
                Regulamin obowiązuje od: {new Date().toLocaleDateString('pl-PL')}
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
