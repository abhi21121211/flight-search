Frontend Developer Assignment
Project: Flight Search UI

Objective
Build a Flight Search module using Next.js that allows users to search and filter flight
results based on a provided wireframe.
This assignment evaluates:
● Frontend architecture
● State management
● UI implementation
● Filtering logic
● Code quality
Tech Stack
Area Requirement
Framework Next.js (App Router preferred)
Language TypeScript (Preferred, not mandatory)
UI Library Ant Design / Bootstrap / Material UI / Tailwind
API Attached JSON file in assignment
State React Context / Zustand / Redux / Local State
Styling CSS Modules
Scope
Only build the Flight Search & Listing module.
No authentication
No payment
No booking flow
Pages to Build
Flight Search Page (/flights)
Must contain:
🔍 Search Filters (from given sample)
● Source city
● Destination city
● Departure date
● Return date (optional)
● One-way / Round-trip
● Number of passengers
● Price range slider
● Stops (Non-stop, 1 stop, 2+ stops)
● Departure time range
Flight Results Section
Each flight card should show:
● Airline logo (can be simple plane png)
● Airline name
● Flight number
● Departure time
● Arrival time
● Duration
● Stops
● Price
● Select button
🧠 Functional Requirements
Feature Required
Filter flights ✅
Sorting (price, duration,
departure)
✅
Pagination or Infinite scroll ✅
Loading state ✅
Empty state ✅
Error handling ✅
📦 Data Source
Use a mock API:
● JSON file
🧪 Code Quality Expectations
Must demonstrate:
● Reusable components
● Typed models (if TypeScript)
● Separation of concerns
● No inline business logic inside JSX
● Meaningful naming
● No prop drilling mess
Timeline
Day Task
Day 1 Project setup + Layout + Mock API
Day 2 Search filters UI
Day 3 Flight list & filtering logic
Day 4 Sorting, pagination, polish
Day 5 Code cleanup + documentation
⏱ Total time: 4–5 days
📄 Submission Requirements
Candidate must submit:
1. GitHub repository
2. README.md containing:
Flight Search API – JSON Explanation
This API returns all available flight options for a single search (DEL → BLR on 31 Jan
2026).
It is designed in a normalized airline-industry structure, not in simple arrays.
Your job as a frontend developer is to flatten, map, and display this data correctly.
1️⃣Top-Level Fields
{
"searchId": "...",
"provider": "CRT",
"success": true,
"result": { ... }
}
Field Meaning
search
Id
Unique ID for this flight search
provid
er
Flight data supplier
succes
s
Whether search succeeded
result All flight, fare & metadata
2️⃣Journeys
"journeys": {
"J1": {
"sector": "DELBLR20260131"
}
}
A journey is a full trip.
Here it means:
DEL → BLR on 2026-01-31
This value is used to look up actual flights in sectors.
3️⃣Sectors (Most Important)
"sectors": {
"DELBLR20260131": {
"DEL-AMD-AI-531-...": { ... }
}
}
A sector is one origin-destination-date combination.
Inside each sector you will find multiple flight options.
Each key like:
DEL-AMD-AI-531_ AMD-BLR-AI-9777
represents one full flight option.
4️⃣Flight Option
Each object inside a sector is one flight card in your UI.
{
"flUnqiueId": "...",
"flights": [ ... ],
"otherDetails": { ... },
"fares": [ ... ]
}
4.1 flights (Segments)
This is the actual plane legs.
"flights": [
{ "sequence": 1, "departureAirport": { "code": "DEL" }, "arrivalAirport": { "code": "AMD"}},
{ "sequence": 2, "departureAirport": { "code": "AMD" }, "arrivalAirport": { "code": "BLR" }}
]
This means:
DEL → AMD → BLR
If only one object exists → Non-stop
If two → 1 stop
If three → 2 stops
Use this for:
● Stops filter
● Timeline UI
● Duration calculation
4.2 otherDetails (For UI)
"otherDetails": {
"totalStops": 1,
"lowestPrice": "13366.54",
"departureTime": "2026-01-31T19:45:00+05:30",
"airline": ["AI"]
}
This is pre-calculated info for the UI.Use it for:
● Stop filter
● Price sorting
● Airline filter
● Departure time filter
4.3 fares (Pricing)
Each flight can have multiple fares.
"fares": [
{
"fareGroup": "REGULAR_FARE",
"price": {
"pricePerAdult": "13366.54"
},
"refundable": true,
"fareIdentifiers": {
"cabinType": "ECONOMY",
"availableSeatCount": 9
}
}
]
Use this for:
● Price display