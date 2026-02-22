 
import { Suspense } from 'react';
import ApartmentList from './components/ApartmentList';
import Filters from './components/Filters';
import { SkeletonCard } from './components/SkeletonCard';
import { HomeIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="min-h-screen">
       
      <div className=" bg-[#086fcfd8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-4">
            <HomeIcon className="w-8 h-8" />
            <h1 className="text-4xl font-bold">Find Your Dream Apartment</h1>
          </div>
          
        </div>
      </div>

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
      
        
       
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 gradient-text">Filter Properties</h2>
          <Suspense fallback={<div className="h-24 bg-gray-200 animate-pulse rounded-xl"></div>}>
            <Filters />
          </Suspense>
        </div>

        
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold gradient-text">Available Apartments</h2>
            <p className="text-gray-500">Sort by: <span className="text-gray-800 font-medium">Latest</span></p>
          </div>
          <Suspense fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          }>
            <ApartmentList />
          </Suspense>
        </div>
      </div>
    </div>
  );
}