import { FlightSearchResponse, FlattenedFlight, Segment } from '@/types';
import { parse as parseDate } from 'date-fns';

export function flattenFlights(data: FlightSearchResponse): FlattenedFlight[] {
  const flattened: FlattenedFlight[] = [];
  const result = data.data.result;

  Object.entries(result.sectors).forEach(([sectorKey, sector]) => {
    const source = sectorKey.substring(0, 3);
    const destination = sectorKey.substring(3, 6);

    Object.entries(sector).forEach(([_, flightOption]) => {
      if (!flightOption.flights || flightOption.flights.length === 0) return;

      const firstSegment = flightOption.flights[0];
      const lastSegment = flightOption.flights[flightOption.flights.length - 1];
      
      const totalDuration = flightOption.flights.reduce(
        (acc, segment) => acc + segment.durationInMin,
        0
      );

      const stops = flightOption.otherDetails.stops || [];
      const totalStops = flightOption.otherDetails.totalStops || 0;

      const price = parseFloat(flightOption.otherDetails.lowestPrice || '0');

      const airlineCode = flightOption.otherDetails.airline?.[0] || 'unknown';
      const flightNumber = firstSegment.fltNo;

      const departureTime = flightOption.otherDetails.departureTime;
      const arrivalTime = lastSegment.arrivalAirport.time;

      const flattenedFlight: FlattenedFlight = {
        id: flightOption.flUnqiueId,
        source,
        destination,
        departureTime,
        arrivalTime,
        duration: totalDuration,
        stops: totalStops,
        stopsList: stops,
        price,
        currency: 'INR',
        airline: airlineCode,
        flightNumber,
        segments: flightOption.flights,
        otherDetails: flightOption.otherDetails,
        fares: flightOption.fares,
      };

      flattened.push(flattenedFlight);
    });
  });

  return flattened;
}

export function getAirlineNameFromCode(code: string): string {
  const airlines: Record<string, string> = {
    AI: 'Air India',
    BA: 'British Airways',
    AA: 'American Airlines',
    UA: 'United Airlines',
    LH: 'Lufthansa',
    AF: 'Air France',
    QR: 'Qatar Airways',
    EK: 'Emirates',
    SQ: 'Singapore Airlines',
    CX: 'Cathay Pacific',
    AC: 'Air Canada',
    NZ: 'Air New Zealand',
    SV: 'Saudia',
    EY: 'Etihad',
    FX: 'Fedex',
    DL: 'Delta Airlines',
    '6E': 'IndiGo',
    G8: 'GoAir',
    UK: 'Vistara',
    S2: 'S2 Airlines',
  };
  return airlines[code] || code;
}

export function formatTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return dateString;
  }
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function getStopsLabel(stops: number): string {
  if (stops === 0) return 'Non-stop';
  if (stops === 1) return '1 Stop';
  return `${stops} Stops`;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getHourFromTime(timeString: string): number {
  try {
    const date = new Date(timeString);
    return date.getHours();
  } catch {
    return 0;
  }
}

export function filterFlights(
  flights: FlattenedFlight[],
  filters: {
    priceRange?: [number, number];
    stops?: number[];
    departureTimeRange?: [number, number];
    airline?: string[];
  }
): FlattenedFlight[] {
  return flights.filter((flight) => {
    if (
      filters.priceRange &&
      (flight.price < filters.priceRange[0] || flight.price > filters.priceRange[1])
    ) {
      return false;
    }

    if (filters.stops && filters.stops.length > 0 && !filters.stops.includes(flight.stops)) {
      return false;
    }

    if (filters.departureTimeRange) {
      const departureHour = getHourFromTime(flight.departureTime);
      if (
        departureHour < filters.departureTimeRange[0] ||
        departureHour > filters.departureTimeRange[1]
      ) {
        return false;
      }
    }

    if (filters.airline && filters.airline.length > 0) {
      if (!filters.airline.includes(flight.airline)) {
        return false;
      }
    }

    return true;
  });
}

export function sortFlights(
  flights: FlattenedFlight[],
  sortBy: 'price' | 'duration' | 'departure'
): FlattenedFlight[] {
  const sorted = [...flights];

  switch (sortBy) {
    case 'price':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'duration':
      sorted.sort((a, b) => a.duration - b.duration);
      break;
    case 'departure':
      sorted.sort((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime());
      break;
  }

  return sorted;
}
