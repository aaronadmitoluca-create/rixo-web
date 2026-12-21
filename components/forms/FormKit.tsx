"use client";
import { createContext, useContext, useId, useRef, useState } from "react";
import { CheckCircle2, Loader2, AlertTriangle } from "lucide-react";
import { fileToPayload, MAX_FILE_MB, schemas, submitForm, type FormType } from "@/lib/forms";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

type Errors = Record<string, string | undefined>;
const ErrCtx = createContext<Errors>({});

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "fallback"; wa: string } | { kind: "error"; wa: string; msg?: string };

/**
 * Formulario con validación (zod), protección anti‑spam (campo trampa) y envío
 * a Google Sheets mediante Apps Script. Si el envío en línea aún no está
 * configurado, ofrece enviar la misma información por WhatsApp: nunca simula
 * un envío exitoso.
 */
export function SmartForm({ type, children, submitLabel, toWhatsApp, fileField, successText }: {
  type: FormType;
  children: React.ReactNode;
  submitLabel: string;
  toWhatsApp: (d: Record<string, string>) => string;
  fileField?: string;
  successText: string;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("sitio_web") ?? "")) { setStatus({ kind: "sent" }); return; } // bot
    const raw: Record<string, string> = {};
    fd.forEach((v, k) => { if (typeof v === "string" && k !== "sitio_web") raw[k] = v; });
    // Campos vacíos (selects sin elegir, casillas sin marcar) se envían como "" para mostrar el mensaje correcto
    Array.from(e.currentTarget.elements).forEach((el) => { const n = (el as HTMLInputElement).name; if (n && n !== "sitio_web" && (el as HTMLInputElement).type !== "file") raw[n] ??= ""; });

    const parsed = schemas[type].safeParse(raw);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    const wa = waLink(toWhatsApp(raw));
    setStatus({ kind: "sending" });

    let file = null;
    if (fileField) {
      try { file = await fileToPayload(fd.get(fileField) as File | null); }
      catch (err) { setErrors({ [fileField]: (err as Error).message }); setStatus({ kind: "idle" }); return; }
    }
    const res = await submitForm(type, { ...parsed.data, ...(file ? { archivo: file } : {}) });
    if (res.ok) { setStatus({ kind: "sent" }); formRef.current?.reset(); }
    else if (res.reason === "not-configured") setStatus({ kind: "fallback", wa });
    else setStatus({ kind: "error", wa });
  }

  if (status.kind === "sent") {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-[#e7f8f0] p-8 text-center" role="status">
        <CheckCircle2 className="size-10 text-leaf" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-bold text-navy">¡Gracias! Recibimos tu información.</p>
        <p className="mt-1 text-sm text-muted">{successText}</p>
        <button type="button" className="btn-outline mt-5" onClick={() => setStatus({ kind: "idle" })}>Enviar otra solicitud</button>
      </div>
    );
  }

  return (
    <ErrCtx.Provider value={errors}>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
        {/* Campo trampa anti‑spam: invisible para personas */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>No llenar este campo<input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
        </div>
        {children}
        <div className="sm:col-span-2">
          <button type="submit" className="btn-primary w-full sm:w-auto sm:px-8" disabled={status.kind === "sending"}>
            {status.kind === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />} {submitLabel}
          </button>
        </div>
        {(status.kind === "fallback" || status.kind === "error") && (
          <div className="flex flex-col gap-3 rounded-2xl border border-sun bg-sun/10 p-4 text-sm text-[#6b4b00] sm:col-span-2 sm:flex-row sm:items-center" role="alert">
            <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
            <p className="flex-1">
              {status.kind === "fallback"
                ? "El envío en línea se activará próximamente. Tus datos están listos: envíalos por WhatsApp con un clic."
                : "No pudimos enviar el formulario. Inténtalo de nuevo o envíalo por WhatsApp."}
              {fileField && " Si tienes un archivo, adjúntalo en el chat."}
            </p>
            <a href={status.wa} target="_blank" rel="noopener noreferrer" className="btn-wa shrink-0"><WhatsAppIcon className="size-4" /> Enviar por WhatsApp</a>
          </div>
        )}
      </form>
    </ErrCtx.Provider>
  );
}

function useField(name: string) {
  const errors = useContext(ErrCtx);
  const id = useId();
  const err = errors[name];
  return { id, err, a11y: { id, name, "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined } };
}

function Wrap({ id, label, err, full, required, hint, children }: { id: string; label: string; err?: string; full?: boolean; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="label">{label}{required && <span className="text-promo" aria-hidden="true"> *</span>}</label>
      {children}
      {hint && !err && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {err && <p id={`${id}-err`} className="mt-1 text-xs font-medium text-promo">{err}</p>}
    </div>
  );
}

export function Field({ name, label, type = "text", full, required, hint, ...rest }: { name: string; label: string; type?: string; full?: boolean; required?: boolean; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const { id, err, a11y } = useField(name);
  return <Wrap id={id} label={label} err={err} full={full} required={required} hint={hint}><input type={type} className="input" required={required} {...a11y} {...rest} /></Wrap>;
}

export function TextArea({ name, label, full = true, required, hint, ...rest }: { name: string; label: string; full?: boolean; required?: boolean; hint?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { id, err, a11y } = useField(name);
  return <Wrap id={id} label={label} err={err} full={full} required={required} hint={hint}><textarea rows={3} className="input" required={required} {...a11y} {...rest} /></Wrap>;
}

export function Select({ name, label, options, full, required, placeholder = "Selecciona una opción" }: { name: string; label: string; options: string[]; full?: boolean; required?: boolean; placeholder?: string }) {
  const { id, err, a11y } = useField(name);
  return (
    <Wrap id={id} label={label} err={err} full={full} required={required}>
      <select className="input" defaultValue="" required={required} {...a11y}>
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Wrap>
  );
}

export function FileField({ name, label, accept }: { name: string; label: string; accept: string }) {
  const { id, err, a11y } = useField(name);
  return (
    <Wrap id={id} label={label} err={err} full hint={`Opcional · PDF, Word o imagen · máximo ${MAX_FILE_MB} MB`}>
      <input type="file" accept={accept} className="input file:mr-3 file:rounded-full file:border-0 file:bg-blue-50 file:px-3 file:py-1 file:text-sm file:font-medium file:text-blue" {...a11y} />
    </Wrap>
  );
}

export function Consent({ name = "privacidad" }: { name?: string }) {
  const { id, err, a11y } = useField(name);
  return (
    <div className="sm:col-span-2">
      <label htmlFor={id} className="flex items-start gap-2 text-sm text-muted">
        <input type="checkbox" className="mt-0.5 size-4 accent-blue" {...a11y} />
        <span>He leído y acepto el <a href="aviso-de-privacidad/" target="_blank" className="font-medium text-blue underline">aviso de privacidad</a>. Mis datos se usarán solo para atender esta solicitud.</span>
      </label>
      {err && <p id={`${id}-err`} className="mt-1 text-xs font-medium text-promo">{err}</p>}
    </div>
  );
}
