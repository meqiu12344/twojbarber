import ScrollAnimation from './ScrollAnimation';

export default function Team() {
  const team = [
    {
      name: 'Łukasz "Brodaty" Kowalski',
      role: 'Właściciel & Master Barber',
      certification: 'Międzynarodowy Certyfikat Barbera',
      experience: '15 lat',
      specialty: 'Tradycyjne golenie, Modelowanie brody',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'
    },
    {
      name: 'Mikołaj Grabski',
      role: 'Senior Barber',
      certification: 'Certyfikat Barbera Europejskiego',
      experience: '10 lat',
      specialty: 'Fade cuts, Nowoczesne strzyżenia',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop'
    },
    {
      name: 'Paweł Szulc',
      role: 'Barber Specjalista',
      certification: 'Certyfikat Koloryzacji',
      experience: '7 lat',
      specialty: 'Koloryzacja włosów, Detailing',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop'
    },
    {
      name: 'Bartosz Lewandowski',
      role: 'Junior Barber',
      certification: 'Certyfikat Podstawowy',
      experience: '3 lata',
      specialty: 'Strzyżenia ogólne, Asystencja',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop'
    },
  ];

  return (
    <section
      id="zespol"
      className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-[radial-gradient(circle_at_20%_20%,_rgba(255,193,82,0.08),_transparent_32%),radial-gradient(circle_at_80%_10%,_rgba(255,255,255,0.05),_transparent_28%),#0a0909]"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Nasz Zespół</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Doświadczeni barberzy z międzynarodowymi certyfikatami
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <ScrollAnimation
              key={index}
              className="animate-fade-in-up"
              delay={index * 100}
            >
            <div
              className="group p-6 bg-gradient-to-b from-gray-900 to-black border border-amber-600/30 rounded-xl hover:border-amber-600 transition hover:shadow-lg hover:shadow-amber-600/20 overflow-hidden"
            >
              {/* Zdjęcie */}
              <div className="w-full h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg mb-4 overflow-hidden border border-amber-600/20 group-hover:border-amber-600/50 transition flex items-center justify-center relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent group-hover:from-black/50"></div>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
              <p className="text-amber-600 font-semibold text-sm mb-3">{member.role}</p>
              
              <div className="space-y-3 text-sm text-gray-400">
                <div>
                  <span className="text-gray-500">📜 Certyfikat:</span>
                  <p className="text-xs mt-1">{member.certification}</p>
                </div>
                <div>
                  <span className="text-gray-500">⏱️ Doświadczenie:</span>
                  <p className="text-xs mt-1">{member.experience}</p>
                </div>
                <div>
                  <span className="text-gray-500">🎯 Specjalizacja:</span>
                  <p className="text-xs mt-1">{member.specialty}</p>
                </div>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-amber-600/20 border border-amber-600 text-amber-600 rounded-lg text-sm font-bold hover:bg-amber-600 hover:text-black transition">
                Umów wizytę
              </button>
            </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
