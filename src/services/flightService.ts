import { api } from "../api/axios";
import type {
  BookingDetail,
  Flight,
  FlightSearchParams,
  FlightSearchResponse,
  NewBookingRequest,
  NewIdResponse,
} from "../types";

export const flightService = {
  search: (params: FlightSearchParams, signal?: AbortSignal) =>
    api.get<FlightSearchResponse>("/flights/search", { params, signal }),

  getById: (id: number, signal?: AbortSignal) =>
    api.get<Flight>(`/flights/${id}`, { signal }),

  book: (data: NewBookingRequest, signal?: AbortSignal) =>
    api.post<NewIdResponse>("/flights/book", data, { signal }),

  getBooking: (id: number, signal?: AbortSignal) =>
    api.get<BookingDetail>(`/flights/book/${id}`, { signal }),
};
