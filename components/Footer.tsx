import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-amber-600/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Kolumna 1 - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold text-amber-600">Bryle z Brodą</span>
            </div>
            <p className="text-gray-400 text-sm">
              Profesjonalny salon barberski łączący tradycję z nowoczesnością.
            </p>
          </div>

          {/* Kolumna 2 - Usługi */}
          <div>
            <h4 className="font-bold text-white mb-4">Usługi</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#uslugi" className="hover:text-amber-600 transition">Strzyżenie</a></li>
              <li><a href="#uslugi" className="hover:text-amber-600 transition">Golenie Tradycyjne</a></li>
              <li><a href="#uslugi" className="hover:text-amber-600 transition">Pielęgnacja Brody</a></li>
              <li><a href="#uslugi" className="hover:text-amber-600 transition">Koloryzacja</a></li>
            </ul>
          </div>

          {/* Kolumna 3 - Informacje */}
          <div>
            <h4 className="font-bold text-white mb-4">Informacje</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#cennik" className="hover:text-amber-600 transition">Cennik</a></li>
              <li><a href="#zespol" className="hover:text-amber-600 transition">Nasz Zespół</a></li>
              <li><a href="#kursy" className="hover:text-amber-600 transition">Kursy</a></li>
              <li><a href="#rezerwacja" className="hover:text-amber-600 transition">Kontakt</a></li>
            </ul>
          </div>

          {/* Kolumna 4 - Kontakt */}
          <div>
            <h4 className="font-bold text-white mb-4">Kontakt</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📍 ul. Główna 42, Warszawa</li>
              <li>📞 +48 123 456 789</li>
              <li>✉️ info@brylezbroda.pl</li>
              <li className="pt-2">
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-amber-600 transition" title="Facebook">
                    <FaFacebook size={20} />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-amber-600 transition" title="Instagram">
                    <FaInstagram size={20} />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-amber-600 transition" title="TikTok">
                    <FaTiktok size={20} />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; 2025 Bryle z Brodą. Wszystkie prawa zastrzeżone.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="/polityka-prywatnosci" className="hover:text-amber-600 transition">Polityka Prywatności</a>
              <a href="/regulamin" className="hover:text-amber-600 transition">Regulamin</a>
              <a href="/cookies" className="hover:text-amber-600 transition">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

