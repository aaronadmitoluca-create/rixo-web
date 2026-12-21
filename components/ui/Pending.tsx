/** Marca visible para datos que aún no tienen información oficial. */
export function Pending({ children = "Por confirmar" }: { children?: React.ReactNode }) {
  return <span className="pending" title="Dato pendiente de información oficial">{children}</span>;
}
