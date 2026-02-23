'use client';

import React from 'react';
import { FlattenedFlight } from '@/types';
import { useFlightStore } from '@/stores/flightStore';
import {
  formatTime,
  formatDate,
  formatDuration,
  getStopsLabel,
  formatPrice,
  getAirlineNameFromCode,
} from '@/lib/flightParsers';

interface FlightCardProps {
  flight: FlattenedFlight;
  onSelect?: (flight: FlattenedFlight) => void;
}

export function FlightCard({ flight, onSelect }: FlightCardProps) {
  const { source, destination, tripType } = useFlightStore();
  
  const departure = new Date(flight.departureTime);
  const arrival = new Date(flight.arrivalTime);

  const isOutbound = flight.source.toUpperCase() === source.toUpperCase() && 
                     flight.destination.toUpperCase() === destination.toUpperCase();
  const isReturn = flight.source.toUpperCase() === destination.toUpperCase() && 
                   flight.destination.toUpperCase() === source.toUpperCase();

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200 relative overflow-hidden">
      {tripType === 'roundTrip' && (isOutbound || isReturn) && (
        <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold text-white rounded-bl-lg
          ${isOutbound ? 'bg-blue-500' : 'bg-green-500'}
        `}>
          {isOutbound ? 'OUTBOUND' : 'RETURN'}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center mt-2">
        <div className="flex flex-col">
          <div className="text-2xl font-bold text-gray-800">✈️</div>
          <div className="text-sm font-semibold text-gray-700">
            {getAirlineNameFromCode(flight.airline)}
          </div>
          <div className="text-xs text-gray-500">Flight {flight.flightNumber}</div>
        </div>

        <div className="flex flex-col">
          <div className="text-2xl font-bold text-gray-800">
            {formatTime(flight.departureTime)}
          </div>
          <div className="text-sm text-gray-600">{flight.source}</div>
          <div className="text-xs text-gray-500">
            {formatDate(flight.departureTime)}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="text-sm font-semibold text-gray-700">
            {formatDuration(flight.duration)}
          </div>
          <div className="w-32 h-px bg-gray-300 my-2"></div>
          <div className="text-xs text-gray-600">{getStopsLabel(flight.stops)}</div>
        </div>

        <div className="flex flex-col">
          <div className="text-2xl font-bold text-gray-800">
            {formatTime(flight.arrivalTime)}
          </div>
          <div className="text-sm text-gray-600">{flight.destination}</div>
          <div className="text-xs text-gray-500">
            {formatDate(flight.arrivalTime)}
          </div>
        </div>

        <div className="flex flex-col items-end justify-center">
          <div className="text-3xl font-bold text-blue-600">
            {formatPrice(flight.price)}
          </div>
          <button
            onClick={() => onSelect?.(flight)}
            className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
          >
            Select
          </button>
        </div>
      </div>

      {flight.stops > 0 && flight.stopsList.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-xs text-gray-600 font-semibold mb-2">Stops:</div>
          <div className="flex flex-wrap gap-2">
            {flight.stopsList.map((stop, idx) => (
              <span key={idx} className="bg-gray-100 px-2 py-1 rounded text-xs">
                {stop.code} • {stop.layOverTimeInMins ? `${stop.layOverTimeInMins}m` : ''}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
