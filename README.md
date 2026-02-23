# Flight Search UI

A modern, responsive Flight Search application built with Next.js, TypeScript, and Tailwind CSS. This project demonstrates a complete flight search and filtering system with sorting, pagination, and comprehensive state management.

## Features

✅ **Search Filters**
- Source and destination city selection
- Departure and return dates
- One-way and round-trip options
- Number of passengers selector
- Price range slider
- Stop filters (Non-stop, 1 stop, 2+ stops)
- Departure time range slider
- Airline filter

✅ **Flight Listing**
- Comprehensive flight cards with all details
- Airline information with flight numbers
- Departure and arrival times with dates
- Duration calculation and display
- Stops information with layover details
- Price display with currency formatting
- Stop details at a glance

✅ **Sorting Options**
- Sort by price (low to high)
- Sort by duration (short to long)
- Sort by departure time (early to late)
- Default recommended order

✅ **Pagination**
- 10 flights per page
- Previous/Next navigation
- Direct page number selection
- Results counter showing current range

✅ **Loading & Error States**
- Loading spinner during data fetch
- Error messages with proper formatting
- Empty state when no flights match filters
- Graceful error handling

✅ **User Experience**
- Responsive design (mobile, tablet, desktop)
- Real-time filter updates
- Smooth transitions and interactions
- Intuitive interface
- Organized sidebar for filters

## Tech Stack

| Area | Technology |
|------|-----------|
| **Framework** | Next.js 15+ with App Router |
| **Language** | TypeScript |
| **UI** | Tailwind CSS |
| **State Management** | Zustand |
| **Date Utilities** | date-fns |
| **HTTP Client** | Axios |

## Project Structure

```
flight-search/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Redirect to /flights
│   ├── globals.css             # Global styles
│   └── flights/
│       └── page.tsx            # Main flights page
├── components/
│   ├── SearchHeader.tsx        # Search input header
│   ├── SearchFilters.tsx       # Filter sidebar
│   ├── FlightCard.tsx          # Individual flight card
│   ├── FlightList.tsx          # Flight list with pagination
│   └── SortingOptions.tsx      # Sorting buttons
├── lib/
│   ├── flightParsers.ts        # Flight data transformation
│   └── useFilterAndSort.ts     # Filtering and sorting logic
├── stores/
│   └── flightStore.ts          # Zustand state management
├── types/
│   └── index.ts                # TypeScript type definitions
├── public/
│   └── flight (3).json         # Mock flight data
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── postcss.config.mjs
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "Flight Search"
   ```

2. **Install dependencies** (if not already installed)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - You'll be redirected to `/flights`

### Building for Production

```bash
npm run build
npm start
```

## API Data Structure

### JSON Format Overview

The mock API (`flight (3).json`) uses a normalized airline-industry data structure:

```json
{
  "data": {
    "searchId": "unique-search-id",
    "provider": "CRT",
    "success": true,
    "result": {
      "journeys": { ... },
      "sectors": { ... }
    }
  }
}
```

### Key Concepts

#### 1. **Journeys**
Represents full trips with associated sector information:
```json
"journeys": {
  "J1": { "sector": "DELSHJ20260302" }  // DEL → SHJ on 2026-03-02
}
```

#### 2. **Sectors**
Container for flight options for a specific origin-destination-date:
```json
"sectors": {
  "DELSHJ20260302": {
    "flight-key": { ... }  // Flight option details
  }
}
```

#### 3. **Flight Options**
Individual flight with segments, pricing, and details:
```json
{
  "flUnqiueId": "unique-id",
  "flights": [...],      // Segments
  "otherDetails": {...}, // Pre-calculated info
  "fares": [...]        // Pricing information
}
```

#### 4. **Segments** (flights array)
Individual plane legs with departure/arrival info:
```json
{
  "sequence": 1,
  "flightId": "DEL-DOH-QR-4771-1772466300",
  "fltNo": "4771",
  "airlineCode": "QR",
  "departureAirport": {...},
  "arrivalAirport": {...},
  "durationInMin": 290
}
```

#### 5. **All Stops Detection**
- Length of `flights` array = number of segments
- 1 segment = Non-stop
- 2 segments = 1 stop
- 3+ segments = 2+ stops

#### 6. **Pricing**
Multiple fares per flight with passenger type breakdown:
```json
"fares": [{
  "fareGroup": "FARE_FAMILY",
  "paxFare": [
    { "paxType": "ADT", "paxCount": 2, "priceComponents": [...] },
    { "paxType": "CHD", "paxCount": 2, "priceComponents": [...] },
    { "paxType": "INF", "paxCount": 1, "priceComponents": [...] }
  ]
}]
```

## Data Transformation

The application flattens the normalized JSON structure into simplified flight objects for easier UI rendering:

```typescript
interface FlattenedFlight {
  id: string;
  source: string;              // From airport code
  destination: string;         // To airport code
  departureTime: string;       // ISO 8601 format
  arrivalTime: string;         // ISO 8601 format
  duration: number;            // Total minutes
  stops: number;               // 0, 1, or 2+
  price: number;               // Lowest price
  currency: string;            // INR
  airline: string;             // Airline code
  flightNumber: string;        // Flight number
  segments: Segment[];         // Flight legs
  otherDetails: OtherDetails;  // Metadata
  fares: Fare[];              // Pricing details
}
```

### Parsing Logic
1. Iterate through all sectors
2. For each sector, extract source/destination/date from sector key
3. For each flight option in sector:
   - Parse segments to determine stops
   - Calculate total duration
   - Extract pricing and airline info
   - Create flattened object

## State Management (Zustand)

### Store Structure
```typescript
interface FlightStore {
  // Data
  flights: FlattenedFlight[];
  filteredFlights: FlattenedFlight[];

  // Search Parameters
  source: string;
  destination: string;
  departureDate: string;
  passengers: number;

  // Filters
  filters: {
    priceRange: [min, max];
    stops: string[];
    departureTimeRange: [start, end];
    airline: string[];
  };

  // Sorting & Pagination
  sortBy: 'price' | 'duration' | 'departure' | 'default';
  currentPage: number;

  // Actions
  setFlights(flights);
  setFilters(filters);
  setSortBy(sortBy);
  setCurrentPage(page);
}
```

### Usage Example
```typescript
const { flights, setFilters } = useFlightStore();

// Update filters
setFilters({ priceRange: [1000, 50000] });

// Subscribe to changes
const unsubscribe = useFlightStore.subscribe(
  (state) => state.filteredFlights,
  (flights) => console.log('Flights updated:', flights)
);
```

## Component Documentation

### SearchHeader
Displays search form with:
- Trip type selector (One-way/Round-trip)
- Source/destination inputs
- Date pickers
- Passenger selector
- Search button

### SearchFilters
Sidebar with all available filters:
- Price range slider (dual handle)
- Stops checkboxes
- Departure time range slider
- Airline multi-select
- Reset button

### FlightCard
Individual flight display showing:
- Airline info with flight number
- Departure time and airport
- Duration with stops info
- Arrival time and airport
- Price display
- Select button
- Stop details (if applicable)

### FlightList
Main content area with:
- Flight pagination
- Empty/error states
- Loading spinner
- Results counter
- Prev/Next navigation

### SortingOptions
Button group for sorting:
- Recommended
- Price (low to high)
- Duration (short to long)
- Departure (early to late)

## Filtering Logic

### Price Range Filter
```typescript
flight.price >= minPrice && flight.price <= maxPrice
```

### Stops Filter
```typescript
filter.stops.includes(flight.stops)  // [0, 1, 2]
```

### Departure Time Filter
```typescript
departureHour >= minHour && departureHour <= maxHour
```

### Airline Filter
```typescript
filter.airline.includes(flight.airline)
```

### Combined Filtering
All filters are combined with AND logic - flight must match all selected filters.

## Sorting Implementation

### Price Sort
```typescript
flights.sort((a, b) => a.price - b.price)
```

### Duration Sort
```typescript
flights.sort((a, b) => a.duration - b.duration)
```

### Departure Time Sort
```typescript
flights.sort((a, b) => 
  new Date(a.departureTime) - new Date(b.departureTime)
)
```

## Utility Functions

### `flattenFlights(data)`
Transforms API response into flattened flight array.

### `getAirlineNameFromCode(code)`
Maps airline codes to full names (e.g., "AI" → "Air India").

### `formatTime(dateString)`
Formats ISO date to HH:MM AM/PM format.

### `formatDate(dateString)`
Formats ISO date to short date format.

### `formatDuration(minutes)`
Converts minutes to "Xh Ym" format.

### `formatPrice(price)`
Formats number as Indian currency (₹).

### `filterFlights(flights, filters)`
Applies all active filters to flight array.

### `sortFlights(flights, sortBy)`
Sorts flights by selected criteria.

## Code Quality

### Architecture
- ✅ **Reusable Components**: Each component is self-contained and reusable
- ✅ **Type Safety**: Full TypeScript coverage with strict mode
- ✅ **Separation of Concerns**: Logic separated from UI (stores, hooks, utilities)
- ✅ **No Prop Drilling**: Zustand provides global state access
- ✅ **Custom Hooks**: `useFilterAndSort` hook for reactive filtering
- ✅ **Meaningful Naming**: Clear, descriptive names throughout

### Best Practices
- Components are functional and use hooks
- Client component directives where needed
- Proper error handling and loading states
- Responsive design with Tailwind
- Clean, maintainable code structure
- TypeScript for type safety
- Separation of concerns

## Responsive Design

The application is fully responsive:
- **Mobile**: Single column layout, touch-friendly buttons
- **Tablet**: Two-column layout with side filters
- **Desktop**: Three-column layout with optimal spacing

Breakpoints:
- `md:` - 768px and above
- `lg:` - 1024px and above

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lazy loading filter components
- Pagination to limit DOM elements
- Debounced filter updates (500ms)
- Optimized re-renders with Zustand
- CSS modules via Tailwind (production-ready)
- Static file serving for JSON data

## Future Enhancements

- [ ] Integration with real flight API
- [ ] User authentication and saved searches
- [ ] Advanced filtering (cabin class, baggage)
- [ ] Flight comparison mode
- [ ] Booking flow integration
- [ ] Multi-leg trip search
- [ ] Price trend analysis
- [ ] Email alerts for price drops
- [ ] Mobile app version (React Native)
- [ ] Offline support with service workers

## Troubleshooting

### JSON file not found
Ensure `public/flight (3).json` exists in the project root.

### Filters not updating
Check browser console for errors. Verify Zustand store subscriptions.

### Styling not applied
Run `npm install` to ensure Tailwind CSS is installed.
Clear `.next` cache: `rm -rf .next`

### Port 3000 already in use
Use different port: `npm run dev -- -p 3001`

## License

ISC License - See LICENSE file for details

## Author

Built as a Frontend Developer Assignment demonstrating:
- Next.js and React best practices
- TypeScript type safety
- State management with Zustand
- Responsive UI design
- Complex data transformation
- Filtering and sorting algorithms
- Modern web development practices

---

## Development Timeline

This project was completed following the 5-day development timeline:

**Day 1**: Project setup + Layout + Mock API
- Next.js with TypeScript setup
- Tailwind CSS configuration
- Basic layout structure
- JSON data loading

**Day 2**: Search filters UI
- Search header component
- Filter sidebar implementation
- Price range slider
- Stops, airline, and time filters

**Day 3**: Flight list & filtering logic
- Flight card component
- Flight listing with pagination
- Filtering algorithm implementation
- Data transformation from API

**Day 4**: Sorting, pagination, polish
- Sorting functionality
- Pagination implementation
- Empty and error states
- Loading states

**Day 5**: Code cleanup + documentation
- Component refinement
- TypeScript improvements
- Comprehensive documentation
- README with API details

---

**Happy flying! 🛫**
