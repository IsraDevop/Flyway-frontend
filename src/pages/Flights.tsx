import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { flightService } from "../services/flightService";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../utils/apiError";
import { addBookingId } from "../utils/bookingsStorage";
import { SearchForm } from "../components/SearchForm";
import { FlightTable } from "../components/FlightTable";
import { Eyebrow } from "../components/Eyebrow";
import { Alert } from "../components/Alert";
import { Spinner } from "../components/Spinner";
import type { Flight, FlightSearchParams } from "../types";

export function Flights() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const searchControllerRef = useRef<AbortController | null>(null);

  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const [bookingFlightId, setBookingFlightId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const runSearch = useCallback(async (params: FlightSearchParams) => {
    searchControllerRef.current?.abort();
    const controller = new AbortController();
    searchControllerRef.current = controller;

    setLoading(true);
    setError(null);
    setFeedback(null);
    setBookingError(null);

    try {
      const { data } = await flightService.search(params, controller.signal);
      setFlights(data.items);
    } catch (err) {
      const message = getApiErrorMessage(err);
      if (message) {
        setError(message);
        setFlights([]);
      }
    } finally {
      setSearched(true);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    runSearch({});
    return () => searchControllerRef.current?.abort();
  }, [runSearch]);

  const handleBook = async (flightId: number) => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/flights" } });
      return;
    }

    setFeedback(null);
    setBookingError(null);
    setBookingFlightId(flightId);

    try {
      const { data } = await flightService.book({ flightId });
      if (user) addBookingId(user.id, data.id);
      setFeedback(`Reserva creada con exito. ID de reserva: ${data.id}.`);
      setFlights((prev) =>
        prev.map((f) =>
          f.id === flightId
            ? { ...f, availableSeats: Math.max(0, f.availableSeats - 1) }
            : f
        )
      );
    } catch (err) {
      const message = getApiErrorMessage(err);
      if (message) setBookingError(message);
    } finally {
      setBookingFlightId(null);
    }
  };

  return (
    <div className="page">
      <Eyebrow>PANEL DE RESERVAS</Eyebrow>
      <h1 className="page-title">Buscar vuelos</h1>
      <p className="page-subtitle">
        {isAuthenticated && user?.username
          ? `Sesion iniciada como ${user.username}.`
          : "Inicia sesion para reservar los vuelos que encuentres."}
      </p>

      <div className="card">
        <SearchForm onSearch={runSearch} loading={loading} />
      </div>

      {feedback && <Alert variant="success">{feedback}</Alert>}
      {bookingError && <Alert variant="error">{bookingError}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}

      <div className="card">
        {loading ? (
          <Spinner label="Cargando vuelos..." />
        ) : flights.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state__title">
              {searched
                ? "No se encontraron vuelos con esos filtros."
                : "Aun no hay vuelos para mostrar."}
            </p>
            <p className="empty-state__hint">
              Ajusta el numero de vuelo, la aerolinea o el rango de fechas.
            </p>
          </div>
        ) : (
          <FlightTable
            flights={flights}
            isAuthenticated={isAuthenticated}
            bookingFlightId={bookingFlightId}
            onBook={handleBook}
          />
        )}
      </div>
    </div>
  );
}
