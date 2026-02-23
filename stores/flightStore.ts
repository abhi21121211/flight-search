import { create } from 'zustand';
import { FlattenedFlight } from '@/types';

export interface FlightFilter {
  priceRange: [number, number];
  stops: string[];
  departureTimeRange: [number, number];
  airline: string[];
}

export interface FlightStore {
  flights: FlattenedFlight[];
  filteredFlights: FlattenedFlight[];
  loading: boolean;
  error: string | null;

  source: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  tripType: 'oneWay' | 'roundTrip';

  filters: FlightFilter;

  sortBy: 'price' | 'duration' | 'departure' | 'default';

  currentPage: number;
  itemsPerPage: number;

  setFlights: (flights: FlattenedFlight[]) => void;
  setFilters: (filters: Partial<FlightFilter>) => void;
  setSortBy: (sortBy: 'price' | 'duration' | 'departure' | 'default') => void;
  setCurrentPage: (page: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchParams: (params: {
    source: string;
    destination: string;
    departureDate: string;
    returnDate: string;
    passengers: number;
    tripType: 'oneWay' | 'roundTrip';
  }) => void;

  paginatedFlights: () => FlattenedFlight[];
  totalPages: () => number;
  maxPrice: () => number;
  minPrice: () => number;
  availableAirlines: () => string[];
  availableStops: () => string[];
}

export const useFlightStore = create<FlightStore>((set, get) => ({
  flights: [],
  filteredFlights: [],
  loading: false,
  error: null,

  source: '',
  destination: '',
  departureDate: '',
  returnDate: '',
  passengers: 1,
  tripType: 'oneWay',

  filters: {
    priceRange: [0, 200000],
    stops: [],
    departureTimeRange: [0, 23],
    airline: [],
  },

  sortBy: 'default',

  currentPage: 1,
  itemsPerPage: 10,

  setFlights: (flights: FlattenedFlight[]) => {
    set({ flights, filteredFlights: flights, currentPage: 1 });
  },

  setFilters: (newFilters: Partial<FlightFilter>) => {
    set((state) => {
      const updatedFilters = { ...state.filters, ...newFilters };
      return {
        filters: updatedFilters,
        currentPage: 1,
      };
    });
  },

  setSortBy: (sortBy: 'price' | 'duration' | 'departure' | 'default') => {
    set({ sortBy, currentPage: 1 });
  },

  setCurrentPage: (page: number) => {
    set({ currentPage: page });
  },

  setLoading: (loading: boolean) => {
    set({ loading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  setSearchParams: (params) => {
    set({
      source: params.source,
      destination: params.destination,
      departureDate: params.departureDate,
      returnDate: params.returnDate,
      passengers: params.passengers,
      tripType: params.tripType,
    });
  },

  paginatedFlights: () => {
    const state = get();
    const start = (state.currentPage - 1) * state.itemsPerPage;
    const end = start + state.itemsPerPage;
    return state.filteredFlights.slice(start, end);
  },

  totalPages: () => {
    const state = get();
    return Math.ceil(state.filteredFlights.length / state.itemsPerPage);
  },

  maxPrice: () => {
    const state = get();
    if (state.flights.length === 0) return 0;
    return Math.max(...state.flights.map((f) => f.price));
  },

  minPrice: () => {
    const state = get();
    if (state.flights.length === 0) return 0;
    return Math.min(...state.flights.map((f) => f.price));
  },

  availableAirlines: () => {
    const state = get();
    return [...new Set(state.flights.map((f) => f.airline))];
  },

  availableStops: () => {
    const state = get();
    const stops = new Set<string>();
    state.flights.forEach((f) => {
      if (f.stops === 0) stops.add('0');
      if (f.stops === 1) stops.add('1');
      if (f.stops >= 2) stops.add('2');
    });
    return Array.from(stops).sort();
  },
}));
