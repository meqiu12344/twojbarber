export default function Hero() {
  return (
    <section
      className="relative pt-32 pb-20 px-4 min-h-screen flex justify-center items-center sm:px-6 lg:px-8 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/homebg.webp')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/85" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,193,82,0.14),_transparent_42%)]" aria-hidden />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <div className="mb-8 inline-block animate-fade-in-up">
          <span className="inline-block px-4 py-2 bg-amber-900/30 border border-amber-600/50 rounded-full text-amber-600 text-sm font-semibold">
            ✨ Premium Barber Experience
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight animate-fade-in-up delay-100">
          <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
            Bryle z Brodą
          </span>
          <br />
          <span className="text-white">Barber Shop</span>
        </h1>
        
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Gdzie tradycja spotyka nowoczesność. Oferujemy profesjonalne usługi golenia, strzyżenia i treningu dla aspirujących barberów.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <a
            href="#rezerwacja"
            className="flex justify-center items-center px-8 py-4 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-all-smooth hover-lift"
          >
            Zarezerwuj Wizytę
          </a>
          <a
            href="#kursy"
            className="px-8 py-4 bg-transparent border-2 border-amber-600 text-amber-600 rounded-lg font-semibold hover:bg-amber-600 hover:text-white transition-all-smooth hover-lift"
          >
            Dowiedz się o Kursach
          </a>
        </div>
      </div>
    </section>
  );
}
