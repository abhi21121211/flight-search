export interface Airport {
  code: string;
  terminal?: {
    name: string;
    gate: string;
  };
  zoneId: string;
  time: string;
}

export interface Segment {
  sequence: number;
  flightId: string;
  fltNo: string;
  aircraftType: string;
  airlineCode: string;
  departureAirport: Airport;
  arrivalAirport: Airport;
  stops: Airport | false;
  durationInMin: number;
  layoverInformation: Array<{
    stopSequenceId: number;
    transitVisaRequired: boolean;
    transitVisaMessage: string;
    baggageReCheckInRequired: boolean;
  }>;
}

export interface Stop {
  code: string;
  terminal?: {
    name: string;
    gate: string;
  };
  zoneId: string;
  time: string;
  layOverTimeInMins?: number;
}

export interface OtherDetails {
  stops: Stop[];
  lowestPrice: string;
  departureTime: string;
  airline: string[];
  aircraftType: string[];
  airportCode: string;
  totalStops: number;
}

export interface PriceComponent {
  category: string;
  code: string;
  amount: number;
  currency: string;
}

export interface PaxFare {
  paxType: 'ADT' | 'CHD' | 'INF';
  paxCount: number;
  priceComponents: PriceComponent[];
}

export interface Fare {
  fareId: string;
  fareGroup: string;
  baggages: Record<string, any>;
  paxFare: PaxFare[];
}

export interface FlightOption {
  flUnqiueId: string;
  flights: Segment[];
  otherDetails: OtherDetails;
  fares: Fare[];
}

export interface Sector {
  [key: string]: FlightOption;
}

export interface Journey {
  sector: string;
}

export interface Result {
  journeys: {
    [key: string]: Journey;
  };
  sectors: {
    [key: string]: Sector;
  };
}

export interface FlightSearchResponse {
  data: {
    searchId: string;
    provider: string;
    success: boolean;
    result: Result;
  };
}

export interface SearchFilters {
  source: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  tripType: 'oneWay' | 'roundTrip';
  passengers: number;
  priceRange: [number, number];
  stops: string[];
  departureTimeRange: [number, number];
  airline: string[];
}

export interface FlattenedFlight {
  id: string;
  source: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: number;
  stops: number;
  stopsList: Stop[];
  price: number;
  currency: string;
  airline: string;
  flightNumber: string;
  segments: Segment[];
  otherDetails: OtherDetails;
  fares: Fare[];
}
