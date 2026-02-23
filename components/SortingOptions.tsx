'use client';

import React from 'react';
import { useFlightStore } from '@/stores/flightStore';

export function SortingOptions() {
  const { sortBy, setSortBy, filteredFlights } = useFlightStore();

  if (filteredFlights.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
      <label className="text-sm font-semibold text-gray-700 mr-4">Sort by:</label>
      <div className="inline-flex gap-2">
        <button
          onClick={() => setSortBy('default')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            sortBy === 'default'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Recommended
        </button>
        <button
          onClick={() => setSortBy('price')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            sortBy === 'price'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Price: Low to High
        </button>
        <button
          onClick={() => setSortBy('duration')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            sortBy === 'duration'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Duration: Short to Long
        </button>
        <button
          onClick={() => setSortBy('departure')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            sortBy === 'departure'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Departure: Early to Late
        </button>
      </div>
    </div>
  );
}
