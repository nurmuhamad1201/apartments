 
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDebounce } from '../hooks/useDebounce';
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [rooms, setRooms] = useState<string>(searchParams.get('rooms') || '');
  const [minPrice, setMinPrice] = useState<string>(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState<string>(searchParams.get('maxPrice') || '');
  const [isExpanded, setIsExpanded] = useState(false);
  
  const debouncedMinPrice = useDebounce(minPrice, 500);
  const debouncedMaxPrice = useDebounce(maxPrice, 500);
  
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (rooms) params.set('rooms', rooms);
    if (debouncedMinPrice) params.set('minPrice', debouncedMinPrice);
    if (debouncedMaxPrice) params.set('maxPrice', debouncedMaxPrice);
    
   
    router.push(`/?${params.toString()}`);
  }, [rooms, debouncedMinPrice, debouncedMaxPrice, router]);
  
  const handleClearFilters = () => {
    setRooms('');
    setMinPrice('');
    setMaxPrice('');
    router.push('/');
  };
  
  const activeFiltersCount = [rooms, minPrice, maxPrice].filter(Boolean).length;
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-lg font-semibold text-gray-800 lg:hidden"
        >
          <FunnelIcon className="w-5 h-5" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>
        
        <div className="hidden lg:flex items-center gap-2">
          <FunnelIcon className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">Filter Properties</h2>
         
        </div>
        
        {activeFiltersCount > 0 && (
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            <XMarkIcon className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>
      
       
      <div className={`${isExpanded ? 'block' : 'hidden lg:block'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Rooms
            </label>
            <select
              value={rooms}
              onChange={(e) => setRooms(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            >
              <option value="">Any rooms</option>
              <option value="1">1 Room</option>
              <option value="2">2 Rooms</option>
              <option value="3">3+ Rooms</option>
            </select>
          </div>
          
         
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Min Price ($)
            </label>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
          
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Max Price ($)
            </label>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
         
        </div>
        
       
      </div>
    </div>
  );
}