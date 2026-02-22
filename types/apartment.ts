 
export interface Apartment {
  id: string;
  title: string;
  price: number;
  rooms: number;
  area: number;
  image: string;
  description: string;
}

export interface Filters {
  rooms?: number | null;
  minPrice?: number;
  maxPrice?: number;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}