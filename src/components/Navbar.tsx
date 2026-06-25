import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/flights" className="navbar__brand">
          FlightDesk
        </NavLink>

        <nav className="navbar__links">
          <NavLink to="/flights" className="navbar__link">
            Vuelos
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/my-bookings" className="navbar__link">
                Mis Reservas
              </NavLink>
              {user?.username && (
                <span className="navbar__user" title="Usuario autenticado">
                  {user.username}
                </span>
              )}
              <button
                type="button"
                className="btn btn--ghost"
                onClick={handleLogout}
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="navbar__link">
                Login
              </NavLink>
              <NavLink to="/register" className="navbar__link">
                Registro
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
