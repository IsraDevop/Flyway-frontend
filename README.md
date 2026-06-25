# FlightDesk — Frontend Web (Fly Away Travel)

Frontend web de la app de reserva de vuelos **Fly Away Travel** (CS2031 — DBP).
Construido con **React + Vite + TypeScript**, `axios` para HTTP y `react-router-dom`
para navegación. Estilos en CSS plano con variables CSS (sin librerías de UI).

## Requisitos

- Node.js 18+ (probado con Node 22).
- El backend de Fly Away corriendo en `http://localhost:8080`.

## Puesta en marcha

```bash
cp .env.example .env   # crea tu configuración local
npm install
npm run dev            # http://localhost:5173
```

Otros scripts:

```bash
npm run build          # build de producción (typecheck + bundle)
npm run preview        # sirve el build de producción
```

## Variables de entorno

| Variable       | Descripción                                                   | Dev                     |
| -------------- | ------------------------------------------------------------ | ----------------------- |
| `VITE_API_URL` | URL base que usa axios. En dev usa `/api` (pasa por el proxy). | `/api`                  |
| `BACKEND_URL`  | Solo dev: destino real al que el proxy de Vite reenvía `/api`. | `http://localhost:8080` |

En **producción**, define `VITE_API_URL` con la URL real del backend
(p. ej. `https://tu-backend.tu-cloud.com`). Nunca se hardcodea la URL en el código.

## Nota sobre CORS

El backend de Fly Away **no expone configuración de CORS**, por lo que las llamadas
directas del navegador (`http://localhost:5173` → `http://localhost:8080`) serían
bloqueadas. Para evitarlo sin tocar el backend, en desarrollo usamos el **proxy de
Vite**: el frontend llama a `/api/...` y Vite reenvía la petición al backend
(`BACKEND_URL`). Así no hay petición cross-origin desde el navegador.

Si despliegas el frontend y el backend en orígenes distintos y aparece un error de
CORS, el backend debe **permitir explícitamente el origen del frontend**
(p. ej. `http://localhost:5173` en dev, o la URL desplegada en prod) en su
configuración de CORS de Spring Security.

## Estructura

```text
src/
├── api/          # instancia única de axios + interceptores (token / 401)
├── components/   # Navbar, SearchForm, FlightTable, PrivateRoute, Alert, Spinner, Eyebrow
├── context/      # AuthContext (sesión global + rehidratación)
├── pages/        # Register, Login, Flights, MyBookings, NotFound
├── services/     # authService, flightService, userService
├── utils/        # apiError, bookingsStorage, format
├── types.ts      # interfaces derivadas de openapi.yaml
├── App.tsx       # rutas (lazy loading + rutas protegidas + 404)
└── main.tsx      # punto de entrada
```

## Funcionalidad

**MUST HAVE**

- Registro (`/register`) con validación de campos y errores del backend.
- Login (`/login`) con JWT en `localStorage` y redirección a `/flights`.
- Búsqueda de vuelos (`/flights`) por número y/o aerolínea, con estado vacío.
- Reserva (`POST /flights/book`) solo para autenticados, con ID de reserva.
- Logout, rutas protegidas y navegación.

**NICE TO HAVE**

- Nombre del usuario autenticado (`GET /users/current`) en la navbar y el panel.
- Filtro de búsqueda por rango de fechas de salida.
- Detalle de reservas (`GET /flights/book/{id}`) en `/my-bookings`.
- Mis Reservas (`/my-bookings`) leyendo los IDs guardados en `localStorage`.

## Sesión y seguridad

- `AuthContext` mantiene token y usuario; **rehidrata** el token desde `localStorage`
  al montar, por lo que la sesión sobrevive a un refresh de la página.
- Interceptor de request: inyecta `Authorization: Bearer <token>`.
- Interceptor de response: ante un `401`, limpia la sesión y redirige a `/login`.
