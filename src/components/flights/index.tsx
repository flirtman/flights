import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

const API_URL = 'https://databasesample.com/mock/air-travel-insights/flights';


type Flight = {
    aircraft_model: string,
    airline_id: number,
    arrival_airport: string,
    departure_airport: string,
    flight_number: string,
    id: number
}

async function fetchFlights(signal?: AbortSignal): Promise<Flight[]> {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch flights: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

const Flights = () => {
  const [search, setSearch] = useState('');

  const { data: flights, isPending, isError, error } = useQuery({
    queryKey: ['flights'],
    queryFn: ({ signal }) => fetchFlights(signal),
  });

  if (isPending) {
    return <p>Loading flights...</p>;
  }

  if (isError) {
    return <p>Error loading flights: {error.message}</p>;
  }

  /*** Search */
  const query = search.trim().toLowerCase();
  
  const filteredFlights = flights.filter((flight) => {
    if (!query) return true;

    return (
      flight.flight_number.toLowerCase().includes(query) ||
      flight.departure_airport.toLowerCase().includes(query) ||
      flight.arrival_airport.toLowerCase().includes(query) ||
      flight.aircraft_model.toLowerCase().includes(query)
    );
  });


  return (
    <div>
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search flight #, airport, or aircraft..."
        aria-label="Search flights"
      />

      {filteredFlights.length === 0 ? (
        <p>No flights match "{search}".</p>
      ) : (
        <ul>
          {filteredFlights.map((flight) => (
            <li key={flight.id}>
              <strong>{flight.flight_number}</strong> — {flight.departure_airport} →{' '}
              {flight.arrival_airport} ({flight.aircraft_model})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Flights;