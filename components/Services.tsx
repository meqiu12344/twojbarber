import ScrollAnimation from './ScrollAnimation';

export default function Services() {
  const services = [
    {
      icon: '✂️',
      title: 'Strzyżenie Barberskie',
      description: 'Profesjonalne strzyżenia wykonane z precyzją i dbałością o szczegóły',
      features: ['Klasyczne', 'Fade', 'Undercut']
    },
    {
      icon: '🪒',
      title: 'Golenie Tradycyjne',
      description: 'Zabytkowa sztuka golenia żyletką i gorącymi ręcznikami',
      features: ['Golenie twarzy', 'Korekta brody', 'Detailing']
    },
    {
      icon: '💈',
      title: 'Pielęgnacja Brody',
      description: 'Specjalistyczne zabiegi pielęgnacyjne dla Twojej brody',
      features: ['Terapia brody', 'Modelowanie', 'Olejowanie']
    },
    {
      icon: '💇',
      title: 'Koloryzacja',
      description: 'Profesjonalne farbowanie i rozjaśnianie włosów',
      features: ['Koloryzacja', 'Rozjaśnianie', 'Tonowanie']
    },
  ];

  return (
    <section
      id="uslugi"
      className="flex justify-center items-center py-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,193,82,0.14),_transparent_45%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.06),_transparent_40%),#0b0908]"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Nasze Usługi</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Kompleksowe usługi barberskie dla wszystkich typów włosów i brody
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ScrollAnimation
              key={index}
              className="animate-fade-in-up"
              delay={index * 100}
            >
              <div className="group p-6 bg-gradient-to-br from-amber-900/10 to-transparent border border-amber-600/30 rounded-xl hover:border-amber-600/60 transition-all-smooth hover-lift hover-glow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-amber-600">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-500 text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-amber-600 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
