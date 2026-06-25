import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { flightService } from "../services/flightService";
import { getApiErrorMessage } from "../utils/apiError";
import { getBookingIds } from "../utils/bookingsStorage";
import { formatDateTime } from "../utils/format";
import { Eyebrow } from "../components/Eyebrow";
import { Alert } from "../components/Alert";
import { Spinner } from "../components/Spinner";
import type { BookingDetail } from "../types";

interface BookingRow extends BookingDetail {
  airlineName?: string;
}

export function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const ids = getBookingIds(user.id);

    if (ids.length === 0) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const rows = await Promise.all(
          ids.map(async (id) => {
            const { data: booking } = await flightService.getBooking(
              id,
              controller.signal
            );
            let airlineName: string | undefined;
            try {
              const { data: flight } = await flightService.getById(
                booking.flightId,
                controller.signal
              );
              airlineName = flight.airlineName;
            } catch {
              airlineName = undefined;
            }
            return { ...booking, airlineName };
          })
        );
        setBookings(rows);
      } catch (err) {
        const message = getApiErrorMessage(err);
        if (message) setError(message);
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [user]);

  return (
    <div className="page">
      <Eyebrow>HISTORIAL</Eyebrow>
      <h1 className="page-title">Mis Reservas</h1>
      <p className="page-subtitle">
        Reservas que generaste en este dispositivo.
      </p>

      {error && <Alert variant="error">{error}</Alert>}

      <div className="card">
        {loading ? (
          <Spinner label="Cargando reservas..." />
        ) : bookings.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state__title">Todavia no tienes reservas.</p>
            <p className="empty-state__hint">
              Busca un vuelo y resérvalo para verlo aqui.
            </p>
            <Link to="/flights" className="btn btn--primary btn--sm">
              Buscar vuelos
            </Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID Reserva</th>
                  <th>Numero de vuelo</th>
                  <th>Aerolinea</th>
                  <th>Fecha de salida</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="table__mono">{booking.id}</td>
                    <td className="table__mono">{booking.flightNumber}</td>
                    <td>{booking.airlineName ?? "—"}</td>
                    <td>{formatDateTime(booking.estDepartureTime)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
