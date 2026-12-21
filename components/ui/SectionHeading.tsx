/** Encabezado de sección: título claro y, si hace falta, una línea de contexto. */
export function SectionHeading({ title, text, center = false, light = false }: { eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className={`text-3xl leading-[1.1] font-bold tracking-[-0.02em] sm:text-[2.6rem] ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-base sm:text-lg ${light ? "text-white/75" : "text-muted"}`}>{text}</p>}
    </div>
  );
}
