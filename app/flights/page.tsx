'use client';

import { useEffect, useState } from 'react';
import { SearchHeader } from '@/components/SearchHeader';
import { SearchFilters } from '@/components/SearchFilters';
import { FlightList } from '@/components/FlightList';
import { SortingOptions } from '@/components/SortingOptions';
import { useFlightStore } from '@/stores/flightStore';
import { useFilterAndSort } from '@/lib/useFilterAndSort';
import { flattenFlights } from '@/lib/flightParsers';
import { FlattenedFlight, FlightSearchResponse } from '@/types';

export default function FlightsPage() {
  const { setFlights, setLoading, setError, setSearchParams } = useFlightStore();
  const [jsonData, setJsonData] = useState<FlightSearchResponse | null>(null);

  useFilterAndSort();

  useEffect(() => {
    const loadFlightData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/flight (3).json');
        if (!response.ok) {
          throw new Error('Failed to load flight data');
        }
        const data: FlightSearchResponse = await response.json();
        setJsonData(data);

        const flattened = flattenFlights(data);
        setFlights(flattened);

        const firstSectorKey = Object.keys(data.data.result.sectors)[0];
        if (firstSectorKey) {
          const source = firstSectorKey.substring(0, 3);
          const destination = firstSectorKey.substring(3, 6);
          const dateStr = firstSectorKey.substring(6);
          const year = dateStr.substring(0, 4);
          const month = dateStr.substring(4, 6);
          const day = dateStr.substring(6, 8);
          const departureDate = `${year}-${month}-${day}`;

          setSearchParams({
            source,
            destination,
            departureDate,
            returnDate: '',
            passengers: 2,
            tripType: 'oneWay',
          });
        }

        setLoading(false);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setError(errorMessage);
        setLoading(false);
      }
    };

    loadFlightData();
  }, [setFlights, setLoading, setError, setSearchParams]);

  const handleSearch = async (searchParams: any) => {
    console.log('Search params:', searchParams);
  };

  const handleSelectFlight = (flight: FlattenedFlight) => {
    alert(
      `Selected: ${flight.airline} ${flight.flightNumber} - ${flight.source} to ${flight.destination} at ₹${flight.price}`
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <SearchHeader onSearch={handleSearch} />

      <div className="flex gap-6">
        <SearchFilters />

        <div className="flex-1">
          <SortingOptions />
          <FlightList onSelectFlight={handleSelectFlight} />
        </div>
      </div>
    </div>
  );
}
