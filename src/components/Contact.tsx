import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export function Contact() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
          <p className="text-xl text-gray-600">Kami siap melayani Anda dengan sepenuh hati</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">Info Kontak</h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white/20 p-3 rounded-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold mb-1">WhatsApp</p>
                  <a href="https://wa.me/6281219112552" className="text-blue-100 hover:text-white transition">
                    081219112552
                  </a>
                  <p className="text-sm text-blue-200 mt-1">Info pemesanan dan test drive</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/20 p-3 rounded-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <a href="mailto:wangsaputra23@gmail.com" className="text-blue-100 hover:text-white transition">
                    wangsaputra23@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/20 p-3 rounded-lg">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold mb-1">TikTok</p>
                  <a
                    href="https://www.tiktok.com/@wangsa_suzuki"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-100 hover:text-white transition"
                  >
                    @wangsa_suzuki
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Lokasi Showroom</h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Suzuki Pulogadung</p>
                  <p className="text-gray-700 mb-1">PT Buana Indomobil Trada</p>
                  <p className="text-gray-600 text-sm">
                    Jl. Perintis Kemerdekaan, Pulogadung<br />
                    Jakarta Timur, DKI Jakarta
                  </p>
                  <a
                    href="https://www.google.com/maps/search/PT+Buana+Indomobil+Trada+Pulogadung"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-blue-600 hover:text-blue-700 font-semibold text-sm"
                  >
                    Lihat di Maps →
                  </a>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Jam Operasional</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Senin - Jumat</span>
                    <span className="font-medium">08:00 - 17:00 WIB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sabtu</span>
                    <span className="font-medium">08:00 - 16:00 WIB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minggu</span>
                    <span className="font-medium">09:00 - 15:00 WIB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
