import { useState, type FormEvent } from "react";
import type { FlightSearchParams } from "../types";
import { Alert } from "./Alert";

interface SearchFormProps {
  onSearch: (params: FlightSearchParams) => void;
  loading: boolean;
}

export function SearchForm({ onSearch, loading }: SearchFormProps) {
  const [flightNumber, setFlightNumber] = useState("");
  const [airlineName, setAirlineName] = useState("");
  const [departureFrom, setDepartureFrom] = useState("");
  const [departureTo, setDepartureTo] = useState("");
  const [dateError, setDateError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (
      departureFrom &&
      departureTo &&
      new Date(departureFrom) > new Date(departureTo)
    ) {
      setDateError(
        "La fecha de salida 'desde' debe ser anterior a la de 'hasta'."
      );
      return;
    }
    setDateError(null);

    const params: FlightSearchParams = {};
    if (flightNumber.trim()) params.flightNumber = flightNumber.trim();
    if (airlineName.trim()) params.airlineName = airlineName.trim();
    if (departureFrom) params.estDepartureTimeFrom = toIso(departureFrom);
    if (departureTo) params.estDepartureTimeTo = toIso(departureTo);
    onSearch(params);
  };

  const handleClear = () => {
    setFlightNumber("");
    setAirlineName("");
    setDepartureFrom("");
    setDepartureTo("");
    setDateError(null);
    onSearch({});
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-form__row">
        <div className="field">
          <label htmlFor="flightNumber">Numero de vuelo</label>
          <input
            id="flightNumber"
            type="text"
            placeholder="Ej. LA123"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="airlineName">Aerolinea</label>
          <input
            id="airlineName"
            type="text"
            placeholder="Ej. LATAM"
            value={airlineName}
            onChange={(e) => setAirlineName(e.target.value)}
          />
        </div>
      </div>

      <div className="search-form__row">
        <div className="field">
          <label htmlFor="departureFrom">Salida desde</label>
          <input
            id="departureFrom"
            type="datetime-local"
            value={departureFrom}
            onChange={(e) => setDepartureFrom(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="departureTo">Salida hasta</label>
          <input
            id="departureTo"
            type="datetime-local"
            value={departureTo}
            onChange={(e) => setDepartureTo(e.target.value)}
          />
        </div>
      </div>

      {dateError && <Alert variant="error">{dateError}</Alert>}

      <div className="search-form__actions">
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? "Buscando..." : "Buscar vuelos"}
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={handleClear}
          disabled={loading}
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}

function toIso(localValue: string): string {
  const date = new Date(localValue);
  return Number.isNaN(date.getTime()) ? localValue : date.toISOString();
}
