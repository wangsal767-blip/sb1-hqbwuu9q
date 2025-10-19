import { Phone, Mail, MapPin } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/12/Suzuki_logo_2.svg"
              alt="Suzuki Logo"
              className="h-10 w-auto"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Wangsa Suzuki Pusat</h1>
              <p className="text-sm text-gray-600">PT Buana Indomobil Trada</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6 text-sm">
            <a href="tel:081219112552" className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition">
              <Phone className="w-4 h-4" />
              <span>081219112552</span>
            </a>
            <a href="mailto:wangsaputra23@gmail.com" className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition">
              <Mail className="w-4 h-4" />
              <span>wangsaputra23@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
