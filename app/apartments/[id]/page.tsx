 
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { api } from '@/services/api';
import { Apartment } from '@/types/apartment';
import { ArrowLeftIcon, HomeIcon, Squares2X2Icon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

interface ApartmentPageProps {
  params: {
    id: string;
  };
}

async function getApartment(id: string): Promise<Apartment | null> {
  try {
    return await api.getApartmentById(id);
  } catch (error) {
    return null;
  }
}

export default async function ApartmentPage({ params }: ApartmentPageProps) {
  const { id } = await params;
  const apartment = await getApartment(id);
  
  if (!apartment) {
    notFound();
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
     
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to listings</span>
          </Link>
        </div>
      </div>
      
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          
          <div className="relative h-[500px] bg-gray-900">
            <img 
              src={apartment.image} 
              alt={apartment.title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h1 className="text-4xl font-bold mb-2">{apartment.title}</h1>
              <p className="text-xl text-gray-200">Perfect for {apartment.rooms === 1 ? 'individuals' : 'families'}</p>
            </div>
          </div>
          
         
          <div className="p-8">
           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <CurrencyDollarIcon className="w-6 h-6 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-700">Price</h3>
                </div>
                <p className="text-3xl font-bold text-blue-600">${apartment.price.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">Total price</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <Squares2X2Icon className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-700">Area</h3>
                </div>
                <p className="text-3xl font-bold text-green-600">{apartment.area} m²</p>
                <p className="text-sm text-gray-500 mt-1">Living space</p>
              </div>
              
              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <HomeIcon className="w-6 h-6 text-orange-600" />
                  <h3 className="text-lg font-semibold text-gray-700">Rooms</h3>
                </div>
                <p className="text-3xl font-bold text-orange-600">{apartment.rooms}</p>
                <p className="text-sm text-gray-500 mt-1">{apartment.rooms === 1 ? 'Room' : 'Rooms'}</p>
              </div>
            </div>
            
           
            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About this property</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {apartment.description}
              </p>
            </div>
            
          
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-500">Property ID</p>
                <p className="font-mono text-gray-800">{apartment.id}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-500">Availability</p>
                <p className="text-green-600 font-semibold">Immediate</p>
              </div>
            </div>
            
             
            <div className="mt-8 flex gap-4">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-[1.02]">
                Schedule Viewing
              </button>
              <button className="px-6 py-4 border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-blue-600 hover:text-blue-600 transition-all">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}