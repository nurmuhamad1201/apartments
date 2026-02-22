 
import Link from 'next/link';
import { Apartment } from '@/types/apartment';
import { HomeIcon, Squares2X2Icon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

interface ApartmentCardProps {
  apartment: Apartment;
}

export default function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100">
     
      <div className="relative overflow-hidden h-56">
        <img 
          src={apartment.image} 
          alt={apartment.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
          Featured
        </div>
      </div>
      
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-1">
          {apartment.title}
        </h3>
        
      
        <div className="flex items-center gap-2 mb-4">
          <CurrencyDollarIcon className="w-5 h-5 text-blue-600" />
          <span className="text-3xl font-bold text-blue-600">
            ${apartment.price.toLocaleString()}
          </span>
        </div>
        
        
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-2 text-gray-600 bg-gray-50 p-2 rounded-lg">
            <HomeIcon className="w-4 h-4" />
            <span className="text-sm">{apartment.rooms} {apartment.rooms === 1 ? 'Room' : 'Rooms'}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 bg-gray-50 p-2 rounded-lg">
            <Squares2X2Icon className="w-4 h-4" />
            <span className="text-sm">{apartment.area} m²</span>
          </div>
        </div>
        
      
        <Link 
          href={`/apartments/${apartment.id}`}
          className="block w-full text-center  bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 duration-300 transform hover:scale-[1.02]"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}