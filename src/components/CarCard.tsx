import { Car } from '../lib/supabase';
import { Check } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(car.price);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img
          src={car.image_url}
          alt={car.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <div className="mb-2">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
            {car.type}
          </span>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-2">{car.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{car.description}</p>

        <div className="mb-4">
          <div className="text-3xl font-bold text-blue-600">{formattedPrice}</div>
        </div>

        <div className="space-y-2 mb-6">
          {car.features.slice(0, 4).map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-gray-700">
              <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <a
          href={`https://wa.me/6281219112552?text=Halo,%20saya%20tertarik%20dengan%20${encodeURIComponent(car.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold py-3 rounded-lg transition"
        >
          Hubungi Sales
        </a>
      </div>
    </div>
  );
}
