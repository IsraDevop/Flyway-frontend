import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { userService } from "../services/userService";
import { getApiErrorMessage } from "../utils/apiError";
import { Eyebrow } from "../components/Eyebrow";
import { Alert } from "../components/Alert";

export function Register() {
  const navigate = useNavigate();
  const controllerRef = useRef<AbortController | null>(null);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const validate = (): string | null => {
    if (!email.trim() || !firstName.trim() || !lastName.trim() || !password) {
      return "Completa todos los campos antes de continuar.";
    }
    if (!/^[A-Z]/.test(firstName.trim()) || !/^[A-Z]/.test(lastName.trim())) {
      return "Nombre y apellido deben comenzar con mayuscula.";
    }
    if (!/^(?=.*[A-Z])(?=.*[0-9]).{8,}$/.test(password)) {
      return "La contrasena debe tener al menos 8 caracteres, una mayuscula y un digito.";
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setSubmitting(true);
      await userService.register(
        {
          email: email.trim(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          password,
        },
        controller.signal
      );
      setSuccess("Cuenta creada con exito. Redirigiendo al login...");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      const message = getApiErrorMessage(err);
      if (message) setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <Eyebrow>BIENVENIDO</Eyebrow>
        <h1 className="page-title">Crea tu cuenta</h1>
        <p className="page-subtitle">
          Registrate para reservar vuelos en FlightDesk.
        </p>

        {error && <Alert variant="error">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="firstName">Nombre</label>
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="lastName">Apellido</label>
            <input
              id="lastName"
              type="text"
              autoComplete="family-name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Contrasena</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="field__hint">
              Minimo 8 caracteres, una mayuscula y un digito.
            </p>
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--block"
            disabled={submitting}
          >
            {submitting ? "Creando cuenta..." : "Registrarse"}
          </button>
        </form>

        <p className="auth-footer">
          Ya tienes cuenta? <Link to="/login">Inicia sesion</Link>
        </p>
      </div>
    </div>
  );
}
