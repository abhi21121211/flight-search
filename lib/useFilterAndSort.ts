import { useEffect } from "react";
import { useFlightStore } from "@/stores/flightStore";
import { filterFlights, sortFlights } from "@/lib/flightParsers";

export function useFilterAndSort() {
  const {
    flights,
    filters,
    sortBy,
    source,
    destination,
    departureDate,
    returnDate,
    tripType,
    setCurrentPage: setPageInStore,
  } = useFlightStore();

  useEffect(() => {
    let searchFiltered = flights;

    if (source && destination && departureDate) {
      searchFiltered = flights.filter((flight) => {
        const isOutboundMatch =
          flight.source.toUpperCase() === source.toUpperCase() &&
          flight.destination.toUpperCase() === destination.toUpperCase() &&
          flight.departureTime.startsWith(departureDate);

        if (tripType === "oneWay") {
          return isOutboundMatch;
        } else if (tripType === "roundTrip" && returnDate) {
          const isReturnMatch =
            flight.source.toUpperCase() === destination.toUpperCase() &&
            flight.destination.toUpperCase() === source.toUpperCase() &&
            flight.departureTime.startsWith(returnDate);

          return isOutboundMatch || isReturnMatch;
        }

        return isOutboundMatch;
      });
    }

    const finalFiltered = filterFlights(searchFiltered, {
      priceRange: filters.priceRange,
      stops: filters.stops.map((s) => parseInt(s)),
      departureTimeRange: filters.departureTimeRange,
      airline: filters.airline,
    });

    let sorted = finalFiltered;
    if (sortBy !== "default") {
      sorted = sortFlights(finalFiltered, sortBy);
    }

    useFlightStore.setState({ filteredFlights: sorted, currentPage: 1 });
  }, [
    filters,
    sortBy,
    flights,
    source,
    destination,
    departureDate,
    returnDate,
    tripType,
  ]);
}
