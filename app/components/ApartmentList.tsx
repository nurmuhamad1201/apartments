 
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ApartmentCard from './ApartmentCard';
import { api } from '@/services/api';
import { Apartment } from '@/types/apartment';
import { SkeletonCard } from './SkeletonCard';

export default function ApartmentList() {
  const [allApartments, setAllApartments] = useState<Apartment[]>([]);
  const [filteredApartments, setFilteredApartments] = useState<Apartment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const searchParams = useSearchParams();
  
  
  useEffect(() => {
    const fetchAllApartments = async () => {
      try {
        setLoading(true);
        const data = await api.getApartments();
        setAllApartments(data);
      } catch (err) {
        setError('Failed to load apartments');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAllApartments();
  }, []);
  
  
  useEffect(() => {
    if (allApartments.length === 0) return;
    
    const rooms = searchParams.get('rooms');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    
    let filtered = [...allApartments];
    
    
    if (rooms) {
      if (rooms === '3') {
        filtered = filtered.filter(apt => apt.rooms >= 3);
      } else {
        filtered = filtered.filter(apt => apt.rooms === parseInt(rooms));
      }
    }
    
    
    if (minPrice) {
      filtered = filtered.filter(apt => apt.price >= parseInt(minPrice));
    }
    
    
    if (maxPrice) {
      filtered = filtered.filter(apt => apt.price <= parseInt(maxPrice));
    }
    
    setFilteredApartments(filtered);
  }, [allApartments, searchParams]);
  
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="text-center text-red-600 mt-8">
        {error}
      </div>
    );
  }
  
  if (filteredApartments.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-8">
        No apartments found matching your criteria
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {filteredApartments.map((apartment) => (
        <ApartmentCard key={apartment.id} apartment={apartment} />
      ))}
    </div>
  );
}