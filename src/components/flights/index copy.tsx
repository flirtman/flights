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

  return (
    <ul>
      {flights.map((flight) => (
        <li key={flight.id}>
          <strong>{flight.flight_number}</strong> — {flight.departure_airport} →{' '}
          {flight.arrival_airport} ({flight.aircraft_model})
        </li>
      ))}
    </ul>
  );
};

export default Flights;