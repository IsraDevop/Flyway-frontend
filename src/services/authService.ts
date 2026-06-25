import { api } from "../api/axios";
import type { AuthTokenResponse, LoginRequest } from "../types";

export const authService = {
  login: (credentials: LoginRequest, signal?: AbortSignal) =>
    api.post<AuthTokenResponse>("/auth/login", credentials, { signal }),
};
