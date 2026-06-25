import { api } from "../api/axios";
import type { NewIdResponse, RegisterRequest, UserProfile } from "../types";

export const userService = {
  register: (data: RegisterRequest, signal?: AbortSignal) =>
    api.post<NewIdResponse>("/users/register", data, { signal }),

  getCurrent: (signal?: AbortSignal) =>
    api.get<UserProfile>("/users/current", { signal }),
};
