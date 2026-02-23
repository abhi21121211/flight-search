'use client';

import React, { useState } from 'react';
import { useFlightStore } from '@/stores/flightStore';

interface SearchHeaderProps {
  onSearch: (params: any) => void;
}

export function SearchHeader({ onSearch }: SearchHeaderProps) {
  const {
    source,
    destination,
    departureDate,
    returnDate,
    passengers,
    tripType,
    setSearchParams,
  } = useFlightStore();

  const [localSource, setLocalSource] = useState(source);
  const [localDestination, setLocalDestination] = useState(destination);
  const [localDepartureDate, setLocalDepartureDate] = useState(departureDate);
  const [localReturnDate, setLocalReturnDate] = useState(returnDate);
  const [localPassengers, setLocalPassengers] = useState(passengers);
  const [localTripType, setLocalTripType] = useState(tripType);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({
      source: localSource,
      destination: localDestination,
      departureDate: localDepartureDate,
      returnDate: localReturnDate,
      passengers: localPassengers,
      tripType: localTripType,
    });
    onSearch({
      source: localSource,
      destination: localDestination,
      departureDate: localDepartureDate,
      returnDate: localReturnDate,
      passengers: localPassengers,
      tripType: localTripType,
    });
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg mb-8 shadow-lg">
      <h1 className="text-3xl font-bold mb-6">Flight Search</h1>
      
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2">Trip Type</label>
          <div className="flex bg-blue-700/50 rounded-lg p-1 w-full max-w-[200px]">
            <button
              type="button"
              onClick={() => setLocalTripType('oneWay')}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-medium transition-colors ${
                localTripType === 'oneWay'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-blue-100 hover:text-white'
              }`}
            >
              One Way
            </button>
            <button
              type="button"
              onClick={() => setLocalTripType('roundTrip')}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-medium transition-colors ${
                localTripType === 'roundTrip'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-blue-100 hover:text-white'
              }`}
            >
              Round Trip
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">From</label>
          <input
            type="text"
            placeholder="Source city (e.g., DEL)"
            value={localSource}
            onChange={(e) => setLocalSource(e.target.value.toUpperCase())}
            maxLength={3}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-800 font-semibold text-center"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">To</label>
          <input
            type="text"
            placeholder="Destination city (e.g., SHJ)"
            value={localDestination}
            onChange={(e) => setLocalDestination(e.target.value.toUpperCase())}
            maxLength={3}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-800 font-semibold text-center"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Depart</label>
          <input
            type="date"
            value={localDepartureDate}
            onChange={(e) => setLocalDepartureDate(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-800"
          />
        </div>

        {localTripType === 'roundTrip' && (
          <div>
            <label className="block text-sm font-semibold mb-2">Return</label>
            <input
              type="date"
              value={localReturnDate}
              onChange={(e) => setLocalReturnDate(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white text-gray-800"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-2">Passengers</label>
          <select
            value={localPassengers}
            onChange={(e) => setLocalPassengers(parseInt(e.target.value))}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-800"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Passenger' : 'Passengers'}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-colors"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
