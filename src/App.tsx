import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { PrivateRoute } from "./components/PrivateRoute";
import { Spinner } from "./components/Spinner";

const Register = lazy(() =>
  import("./pages/Register").then((m) => ({ default: m.Register }))
);
const Login = lazy(() =>
  import("./pages/Login").then((m) => ({ default: m.Login }))
);
const Flights = lazy(() =>
  import("./pages/Flights").then((m) => ({ default: m.Flights }))
);
const MyBookings = lazy(() =>
  import("./pages/MyBookings").then((m) => ({ default: m.MyBookings }))
);
const NotFound = lazy(() =>
  import("./pages/NotFound").then((m) => ({ default: m.NotFound }))
);

export default function App() {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <Suspense fallback={<Spinner label="Cargando..." />}>
          <Routes>
            <Route path="/" element={<Navigate to="/flights" replace />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/flights" element={<Flights />} />
            <Route
              path="/my-bookings"
              element={
                <PrivateRoute>
                  <MyBookings />
                </PrivateRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
