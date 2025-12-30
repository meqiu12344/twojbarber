'use client';

import { useState } from 'react';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import ScrollAnimation from './ScrollAnimation';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Tutaj można dodać logikę wysyłania formularza
    console.log('Formularz rezerwacji:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', date: '', time: '' });
    }, 3000);
  };

  const services = [
    'Strzyżenie',
    'Golenie Tradycyjne',
    'Strzyżenie + Golenie',
    'Pielęgnacja Brody',
    'Koloryzacja Włosów',
    'Koloryzacja Brody',
    'Modelowanie Brody',
    'Zabieg Detailing'
  ];

  return (
    <section
      id="rezerwacja"
      className="flex justify-center items-center py-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-[radial-gradient(circle_at_center,_rgba(255,193,82,0.12),_transparent_40%),#0a0908]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Lewa kolumna - Informacje */}
          <ScrollAnimation className="animate-fade-in-left">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Zarezerwuj Wizytę</h2>
            <p className="text-gray-400 text-lg mb-8">
              Umów się na wizytę u najlepszych barberów w mieście. Wybierz dogodny termin i usługę.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 animate-fade-in-left delay-200">
                <div className="text-3xl">📍</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Lokalizacja</h4>
                  <p className="text-gray-400">ul. Główna 42, 00-123 Warszawa</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">⏰</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Godziny Otwarcia</h4>
                  <p className="text-gray-400">Poniedziałek - Piątek: 09:00 - 20:00</p>
                  <p className="text-gray-400">Sobota: 09:00 - 18:00</p>
                  <p className="text-gray-400">Niedziela: Zamknięte</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">📞</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Kontakt</h4>
                  <p className="text-gray-400">+48 123 456 789</p>
                  <p className="text-gray-400">info@brylez brodą.pl</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl">💬</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Media Społeczne</h4>
                  <div className="flex gap-4 mt-2">
                    <a href="#" className="text-amber-600 hover:text-amber-500 transition" title="Facebook">
                      <FaFacebook size={24} />
                    </a>
                    <a href="#" className="text-amber-600 hover:text-amber-500 transition" title="Instagram">
                      <FaInstagram size={24} />
                    </a>
                    <a href="#" className="text-amber-600 hover:text-amber-500 transition" title="TikTok">
                      <FaTiktok size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </ScrollAnimation>

          {/* Prawa kolumna - Formularz */}
          <ScrollAnimation className="animate-fade-in-right" delay={200}>
          <div className="p-8 bg-gradient-to-br from-gray-900 to-black border border-amber-600/30 rounded-xl">
            {submitted ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-amber-600 mb-2">Rezerwacja Przyjęta!</h3>
                  <p className="text-gray-400">
                    Skontaktujemy się z Tobą wkrótce, aby potwierdzić wizytę.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Imię i Nazwisko</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none transition"
                    placeholder="Wprowadź imię i nazwisko"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none transition"
                    placeholder="twój@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Telefon</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-amber-600 focus:outline-none transition"
                    placeholder="+48 123 456 789"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Usługa</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-amber-600 focus:outline-none transition"
                  >
                    <option value="">Wybierz usługę</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Data</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-amber-600 focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Godzina</label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-amber-600 focus:outline-none transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-black font-bold rounded-lg hover:from-amber-500 hover:to-amber-400 transition transform hover:scale-105"
                >
                  Zarezerwuj Wizytę
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Zazwyczaj potwierdzamy rezerwacje w ciągu 2 godzin
                </p>
              </form>
            )}
          </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
