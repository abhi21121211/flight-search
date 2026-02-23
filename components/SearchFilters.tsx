'use client';

import React, { useEffect, useState } from 'react';
import { useFlightStore } from '@/stores/flightStore';
import { getAirlineNameFromCode, formatPrice } from '@/lib/flightParsers';

export function SearchFilters() {
  const {
    filters,
    setFilters,
    maxPrice,
    minPrice,
    availableAirlines,
    availableStops,
  } = useFlightStore();

  const [localFilters, setLocalFilters] = useState(filters);
  const max = maxPrice();
  const min = minPrice();

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters(localFilters);
    }, 500);

    return () => clearTimeout(timer);
  }, [localFilters, setFilters]);

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRange: [number, number] = [
      localFilters.priceRange[0],
      parseInt(e.target.value),
    ];
    setLocalFilters({ ...localFilters, priceRange: newRange });
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRange: [number, number] = [
      parseInt(e.target.value),
      localFilters.priceRange[1],
    ];
    setLocalFilters({ ...localFilters, priceRange: newRange });
  };

  const handleStopsChange = (stop: string) => {
    setLocalFilters((prev) => {
      const newStops = prev.stops.includes(stop)
        ? prev.stops.filter((s) => s !== stop)
        : [...prev.stops, stop];
      return { ...prev, stops: newStops };
    });
  };

  const handleAirlineChange = (airline: string) => {
    setLocalFilters((prev) => {
      const newAirlines = prev.airline.includes(airline)
        ? prev.airline.filter((a) => a !== airline)
        : [...prev.airline, airline];
      return { ...prev, airline: newAirlines };
    });
  };

  const handleDepartureTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRange: [number, number] = [
      parseInt(e.target.value),
      localFilters.departureTimeRange[1],
    ];
    setLocalFilters({ ...localFilters, departureTimeRange: newRange });
  };

  const handleDepartureTimeChangeMax = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRange: [number, number] = [
      localFilters.departureTimeRange[0],
      parseInt(e.target.value),
    ];
    setLocalFilters({ ...localFilters, departureTimeRange: newRange });
  };

  const handleResetFilters = () => {
    setLocalFilters({
      priceRange: [min, max],
      stops: [],
      departureTimeRange: [0, 23],
      airline: [],
    });
  };

  const airlines = availableAirlines();
  const stops = availableStops();

  return (
    <div className="w-full md:w-80 bg-white p-6 rounded-lg shadow-md max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Filters</h2>
        <button
          onClick={handleResetFilters}
          className="text-xs text-blue-600 hover:text-blue-800 underline"
        >
          Reset
        </button>
      </div>

      <div className="mb-8">
        <h3 className="font-semibold mb-3 text-gray-800">Price Range</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600">Min: {formatPrice(localFilters.priceRange[0])}</label>
            <input
              type="range"
              min={min}
              max={max}
              value={localFilters.priceRange[0]}
              onChange={handleMinPriceChange}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">
              Max: {formatPrice(localFilters.priceRange[1])}
            </label>
            <input
              type="range"
              min={min}
              max={max}
              value={localFilters.priceRange[1]}
              onChange={handlePriceChange}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {stops.length > 0 && (
        <div className="mb-8">
          <h3 className="font-semibold mb-3 text-gray-800">Stops</h3>
          <div className="space-y-2">
            {stops.map((stop) => {
              const label = stop === '0' ? 'Non-stop' : stop === '1' ? '1 Stop' : '2+ Stops';
              return (
                <label key={stop} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localFilters.stops.includes(stop)}
                    onChange={() => handleStopsChange(stop)}
                    className="mr-2 w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h3 className="font-semibold mb-3 text-gray-800">Departure Time</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600">
              From: {String(localFilters.departureTimeRange[0]).padStart(2, '0')}:00
            </label>
            <input
              type="range"
              min="0"
              max="23"
              value={localFilters.departureTimeRange[0]}
              onChange={handleDepartureTimeChange}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">
              To: {String(localFilters.departureTimeRange[1]).padStart(2, '0')}:00
            </label>
            <input
              type="range"
              min="0"
              max="23"
              value={localFilters.departureTimeRange[1]}
              onChange={handleDepartureTimeChangeMax}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {airlines.length > 0 && (
        <div className="mb-8">
          <h3 className="font-semibold mb-3 text-gray-800">Airlines</h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {airlines.map((airline) => (
              <label key={airline} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={localFilters.airline.includes(airline)}
                  onChange={() => handleAirlineChange(airline)}
                  className="mr-2 w-4 h-4"
                />
                <span className="text-sm text-gray-700">{getAirlineNameFromCode(airline)}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
