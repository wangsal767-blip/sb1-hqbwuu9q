import { MessageCircle, Calendar, Wrench, Calculator } from 'lucide-react';

export function Hero() {
  const quickActions = [
    { icon: MessageCircle, label: 'Hubungi Sales', href: 'https://wa.me/6281219112552' },
    { icon: Calendar, label: 'Test Drive', href: 'https://wa.me/6281219112552?text=Saya%20ingin%20jadwal%20test%20drive' },
    { icon: Wrench, label: 'Service', href: 'https://wa.me/6281219112552?text=Saya%20ingin%20jadwal%20service' },
    { icon: Calculator, label: 'Simulasi Kredit', href: 'https://wa.me/6281219112552?text=Saya%20ingin%20simulasi%20kredit' },
  ];

  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Temukan Mobil Suzuki Impian Anda
          </h2>
          <p className="text-xl text-blue-100 mb-12">
            Dealer Resmi Suzuki dengan Layanan Terbaik
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {quickActions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl p-6 transition-all hover:scale-105 flex flex-col items-center space-y-3"
              >
                <action.icon className="w-8 h-8" />
                <span className="font-medium text-sm">{action.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
