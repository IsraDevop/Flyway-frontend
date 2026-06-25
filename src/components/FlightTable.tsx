import type { Flight } from "../types";
import { formatDateTime } from "../utils/format";

interface FlightTableProps {
  flights: Flight[];
  isAuthenticated: boolean;
  bookingFlightId: number | null;
  onBook: (flightId: number) => void;
}

export function FlightTable({
  flights,
  isAuthenticated,
  bookingFlightId,
  onBook,
}: FlightTableProps) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Numero</th>
            <th>Aerolinea</th>
            <th>Salida</th>
            <th>Llegada</th>
            <th>Asientos</th>
            <th aria-label="Acciones" />
          </tr>
        </thead>
        <tbody>
          {flights.map((flight) => (
            <tr key={flight.id}>
              <td className="table__mono">{flight.flightNumber}</td>
              <td>{flight.airlineName}</td>
              <td>{formatDateTime(flight.estDepartureTime)}</td>
              <td>{formatDateTime(flight.estArrivalTime)}</td>
              <td>{flight.availableSeats}</td>
              <td className="table__action">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  disabled={
                    bookingFlightId === flight.id || flight.availableSeats <= 0
                  }
                  onClick={() => onBook(flight.id)}
                >
                  {bookingFlightId === flight.id
                    ? "Reservando..."
                    : isAuthenticated
                    ? "Reservar"
                    : "Inicia sesion"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
