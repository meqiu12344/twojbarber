import ScrollAnimation from './ScrollAnimation';

export default function Courses() {
  const courses = [
    {
      title: 'Kurs Barbera Podstawowy',
      duration: '6 tygodni',
      hours: '120 godzin',
      price: '2,500 zł',
      level: 'Początkujący',
      modules: [
        'Fundamenty zawodu barbera',
        'Obsługa narzędzi',
        'Podstawowe cięcia',
        'Stanowisko pracy',
        'Bezpieczeństwo i higiena',
        'Pracowniczy serwis klienta'
      ],
      certification: 'Certyfikat Barbera Podstawowego'
    },
    {
      title: 'Kurs Barbera Zaawansowany',
      duration: '8 tygodni',
      hours: '160 godzin',
      price: '3,500 zł',
      level: 'Zaawansowany',
      modules: [
        'Techniki zaawansowane',
        'Fadecuts & Undercuts',
        'Golenie tradycyjne',
        'Modelowanie brody',
        'Specjalne zabiegi',
        'Prowadzenie salonu'
      ],
      certification: 'Certyfikat Barbera Zaawansowanego'
    },
    {
      title: 'Kurs Koloryzacji',
      duration: '4 tygodnie',
      hours: '80 godzin',
      price: '1,800 zł',
      level: 'Średniozaawansowany',
      modules: [
        'Teoria koloru',
        'Produkty koloryzujące',
        'Techniki aplikacji',
        'Tonowanie',
        'Usuwanie niedostatków',
        'Konsultacja kolorystyczna'
      ],
      certification: 'Certyfikat Koloryzacji'
    },
    {
      title: 'Master Kurs - Instruktor Barbera',
      duration: '10 tygodni',
      hours: '200 godzin',
      price: '5,500 zł',
      level: 'Mistrz',
      modules: [
        'Wszystkie techniki barbera',
        'Zaawansowana koloryzacja',
        'Pedagogika',
        'Prowadzenie szkoleń',
        'Business management',
        'Międzynarodowe standardy'
      ],
      certification: 'Certyfikat Instruktora Barbera'
    },
  ];

  return (
    <section
      id="kursy"
      className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-[linear-gradient(120deg,_#0f0c0b,_#1a120c_48%,_#0c0a0a)]"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Kursy Barberskie</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Profesjonalne kursy z certyfikatami międzynarodowymi
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((course, index) => (
            <ScrollAnimation
              key={index}
              className="animate-scale-in"
              delay={index * 150}
            >
              <div className="p-8 rounded-xl border border-amber-600/30 hover:border-amber-600 transition-all-smooth group bg-gradient-to-br from-gray-900/50 to-black hover-lift hover-glow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{course.title}</h3>
                  <span className="inline-block px-3 py-1 bg-amber-600/20 border border-amber-600 text-amber-600 rounded-full text-xs font-bold">
                    {course.level}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                <div className="p-3 bg-amber-900/20 rounded-lg">
                  <p className="text-gray-400 text-xs">Czas trwania</p>
                  <p className="text-white font-bold">{course.duration}</p>
                </div>
                <div className="p-3 bg-amber-900/20 rounded-lg">
                  <p className="text-gray-400 text-xs">Godziny</p>
                  <p className="text-white font-bold">{course.hours}</p>
                </div>
                <div className="p-3 bg-amber-900/20 rounded-lg">
                  <p className="text-gray-400 text-xs">Cena</p>
                  <p className="text-amber-600 font-bold">{course.price}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-amber-600 mb-3">📚 Moduły kursu:</h4>
                <ul className="space-y-2">
                  {course.modules.map((module, idx) => (
                    <li key={idx} className="text-sm text-gray-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                      {module}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6 p-4 bg-amber-600/10 border border-amber-600/30 rounded-lg">
                <p className="text-sm text-amber-600 font-semibold">
                  ✓ {course.certification}
                </p>
              </div>

              <button className="w-full px-6 py-3 bg-amber-600 text-black font-bold rounded-lg hover:bg-amber-500 transition">
                Zapisz się do kursu
              </button>
            </div>
            </ScrollAnimation>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-amber-900/20 to-transparent border border-amber-600/30 rounded-xl">
          <h3 className="text-2xl font-bold mb-4">🌍 Certyfikaty Międzynarodowe</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-amber-600 mb-3">Europejskie Standardy</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-amber-600">✓</span> Certyfikat Europejskiego Barbera
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-600">✓</span> Międzynarodowa Karta Kwalifikacji
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-600">✓</span> Uznanie w UE
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-amber-600 mb-3">Dodatkowe Benefity</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-amber-600">✓</span> Lifetime Access do materiałów
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-600">✓</span> Wsparcie kariery po kursie
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-amber-600">✓</span> Uprawy zawodowe
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
