import { http } from "./http";

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type AuthPayload = {
  name: string;
  password: string;
};

export type AuthUser = {
  id: number;
  name: string;
};

export function submitContact(data: ContactPayload) {
  return http.post<{ ok: boolean }>("/api/contact", data);
}

export function registerUser(data: AuthPayload) {
  return http.post<{ ok: boolean; user: AuthUser }>("/api/auth/register", data);
}

export function loginUser(data: AuthPayload) {
  return http.post<{ ok: boolean; user: AuthUser }>("/api/auth/login", data);
}

export function getSession() {
  return http.get<{ ok: boolean; user: AuthUser | null }>("/api/auth/login");
}

export function logoutUser() {
  return http.delete<{ ok: boolean }>("/api/auth/login");
}
