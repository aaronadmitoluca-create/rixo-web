import type { Metadata } from "next";
import { Lock, ShieldCheck } from "lucide-react";
import { SubpageShell } from "@/components/sections/SubpageShell";
import { modules, roleLabels, roles } from "@/lib/permissions";

export const metadata: Metadata = { title: "Mi RIXO · Portal de colaboradores", robots: { index: false, follow: false } };

const stageLabel = { 2: "Etapa 2", 3: "Etapa 3", 4: "Etapa 4" } as const;

export default function MiRixo() {
  return (
    <SubpageShell title="Mi RIXO" eyebrow="Portal de colaboradores">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="card p-6 sm:p-8">
          <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-white"><Lock aria-hidden="true" /></span>
          <h2 className="mt-4 text-xl font-bold">Acceso de colaboradores</h2>
          <p className="mt-2 text-sm text-muted">
            El portal Mi RIXO está en desarrollo. Funcionará como una aplicación independiente del sitio público, con inicio de sesión seguro y permisos verificados en el servidor según el puesto de cada colaborador.
          </p>
          <form className="mt-6 grid gap-3" aria-describedby="login-aviso">
            <label className="block"><span className="label">Usuario</span><input className="input" disabled placeholder="Disponible próximamente" /></label>
            <label className="block"><span className="label">Contraseña</span><input type="password" className="input" disabled /></label>
            <button type="button" className="btn-navy mt-2" disabled>Iniciar sesión</button>
          </form>
          <p id="login-aviso" className="mt-4 rounded-xl bg-mist p-3 text-xs text-muted">El inicio de sesión aún no está activo. No ingreses datos aquí: RIXO te avisará cuando el portal esté disponible.</p>
        </div>

        <div className="card p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-xl font-bold"><ShieldCheck className="text-blue" aria-hidden="true" /> Módulos planeados</h2>
          <p className="mt-1 text-sm text-muted">Cada colaborador verá únicamente la información que le corresponde.</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {modules.filter((m) => m.id !== "admin").map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2 text-sm">
                <span>{m.label}</span><span className="chip bg-blue-50 text-blue">{stageLabel[m.stage]}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-sm font-semibold">Perfiles de acceso</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {roles.map((r) => <li key={r} className="chip bg-mist text-ink">{roleLabels[r]}</li>)}
          </ul>
        </div>
      </div>
    </SubpageShell>
  );
}
