type AlertVariant = "error" | "success" | "info";

interface AlertProps {
  variant: AlertVariant;
  children: React.ReactNode;
}

export function Alert({ variant, children }: AlertProps) {
  return (
    <div className={`alert alert--${variant}`} role="alert">
      {children}
    </div>
  );
}
