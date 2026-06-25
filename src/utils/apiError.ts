import { AxiosError } from "axios";


export function getApiErrorMessage(error: unknown): string {
  if (!(error instanceof AxiosError)) {
    return "Ocurrio un error inesperado.";
  }

  if (error.code === "ERR_CANCELED") {
    return "";
  }

  if (!error.response) {
    return "Sin conexion con el servidor. Verifica tu internet o que el backend este activo.";
  }

  const status = error.response.status;
  const backendMessage = extractBackendMessage(error.response.data);

  switch (status) {
    case 400:
      return backendMessage ?? "Datos invalidos. Revisa el formulario.";
    case 401:
      return "Tu sesion expiro. Inicia sesion de nuevo.";
    case 403:
      return "No tienes permiso para esta accion. Inicia sesion e intenta de nuevo.";
    case 404:
      return backendMessage ?? "No se encontro el recurso solicitado.";
    case 409:
      return backendMessage ?? "Conflicto con el estado actual del recurso.";
    case 500:
      return "Error del servidor. Es posible que el recurso no exista o haya un problema interno.";
    default:
      return backendMessage ?? "Ocurrio un error inesperado.";
  }
}

function extractBackendMessage(data: unknown): string | null {
  if (typeof data === "string" && data.trim().length > 0) {
    return data;
  }
  if (data && typeof data === "object" && "detail" in data) {
    const detail = (data as { detail?: unknown }).detail;
    if (typeof detail === "string" && detail.trim().length > 0) {
      return detail;
    }
  }
  return null;
}
