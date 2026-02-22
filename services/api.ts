 
import { Apartment } from '@/types/apartment';

const API_URL = 'http://localhost:3001';

export const api = {
  getApartments: async (params?: Record<string, string>): Promise<Apartment[]> => {
    const jsonServerParams: Record<string, string> = {};

    if (params?.rooms) {
      jsonServerParams.rooms = params.rooms;
    }
    if (params?.minPrice) {
      jsonServerParams.price_gte = params.minPrice;
    }
    if (params?.maxPrice) {
      jsonServerParams.price_lte = params.maxPrice;
    }

    const searchParams = new URLSearchParams(jsonServerParams);
    const url = `${API_URL}/apartments?${searchParams}`;

    console.log('Fetching:', url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch apartments: ${response.status}`);
    }

    return response.json();
  },

  getApartmentById: async (id: string): Promise<Apartment> => {
    const url = `${API_URL}/apartments/${id}`;
    console.log('Fetching:', url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch apartment: ${response.status}`);
    }

    return response.json();
  }
};