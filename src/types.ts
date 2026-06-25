// Tipos derivados directamente de openapi.yaml. No inventar nombres de campos.

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthTokenResponse {
  token: string;
}

export interface RegisterRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface NewIdResponse {
  id: number;
}

export type UserRole = "USER" | "ADMIN";

export interface UserProfile {
  id: number;
  username: string | null;
  role: UserRole;
}

export interface Flight {
  id: number;
  airlineName: string;
  flightNumber: string;
  estDepartureTime: string;
  estArrivalTime: string;
  availableSeats: number;
}

export interface FlightSearchResponse {
  items: Flight[];
}

export interface FlightSearchParams {
  flightNumber?: string;
  airlineName?: string;
  estDepartureTimeFrom?: string;
  estDepartureTimeTo?: string;
}

export interface NewBookingRequest {
  flightId: number;
}

export interface BookingDetail {
  id: number;
  bookingDate: string;
  flightId: number;
  flightNumber: string;
  customerId: number;
  customerFirstName: string;
  customerLastName: string;
  estDepartureTime: string;
  estArrivalTime: string;
}
