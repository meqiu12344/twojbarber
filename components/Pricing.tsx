import ScrollAnimation from './ScrollAnimation';

export default function Pricing() {
  const prices = [
    {
      name: 'Strzyżenie',
      price: '60 zł',
      duration: '30-45 min',
      icon: '✂️'
    },
    {
      name: 'Golenie Tradycyjne',
      price: '50 zł',
      duration: '20-30 min',
      icon: '🪒'
    },
    {
      name: 'Strzyżenie + Golenie',
      price: '99 zł',
      duration: '60 min',
      icon: '💈',
      popular: true
    },
    {
      name: 'Pielęgnacja Brody',
      price: '40 zł',
      duration: '20 min',
      icon: '💇'
    },
    {
      name: 'Koloryzacja Włosów',
      price: '80 zł',
      duration: '45-60 min',
      icon: '🎨'
    },
    {
      name: 'Koloryzacja Brody',
      price: '40 zł',
      duration: '30 min',
      icon: '🧔'
    },
    {
      name: 'Modelowanie Brody',
      price: '30 zł',
      duration: '15-20 min',
      icon: '✨'
    },
    {
      name: 'Zabieg Detailing',
      price: '35 zł',
      duration: '25 min',
      icon: '🌟'
    },
  ];

  return (
    <section
      id="cennik"
      className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-[linear-gradient(135deg,_#120c0a,_#1c140f_42%,_#0b0908)]"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Cennik Usług</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Konkurencyjne ceny za profesjonalne usługi barberskie
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {prices.map((price, index) => (
            <ScrollAnimation
              key={index}
              className="animate-scale-in"
              delay={index * 100}
            >
            <div
              className={`relative p-6 rounded-xl border transition group cursor-pointer ${
                price.popular
                  ? 'bg-gradient-to-br from-amber-600/20 to-amber-900/10 border-amber-600 shadow-lg shadow-amber-600/20'
                  : 'bg-gradient-to-br from-gray-900/50 to-transparent border-gray-700 hover:border-amber-600/50'
              }`}
            >
              {price.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-black px-3 py-1 rounded-full text-xs font-bold">
                  Popularne
                </div>
              )}
              
              <div className="text-3xl mb-3">{price.icon}</div>
              <h3 className="text-lg font-bold mb-2 text-white">{price.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{price.duration}</p>
              <div className="text-3xl font-black text-amber-600">{price.price}</div>
            </div>
            </ScrollAnimation>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-amber-900/20 to-transparent border border-amber-600/30 rounded-xl">
          <h3 className="text-2xl font-bold mb-4">💝 Promocje</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <span className="text-amber-600">✓</span> Pakiet 5 usług - rabat 15%
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-600">✓</span> Nowy klient - rabat 20% na pierwszą wizytę
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-600">✓</span> Polecenie znajomego - obie osoby -10%
            </li>
            <li className="flex items-center gap-2">
              <span className="text-amber-600">✓</span> Zajęcia grupowe - indywidualne ceny
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
