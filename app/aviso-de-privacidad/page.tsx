import type { Metadata } from "next";
import { SubpageShell } from "@/components/sections/SubpageShell";
import { Pending } from "@/components/ui/Pending";

export const metadata: Metadata = { title: "Aviso de privacidad", alternates: { canonical: "/aviso-de-privacidad/" } };

export default function Privacidad() {
  return (
    <SubpageShell title="Aviso de privacidad" eyebrow="Protección de datos personales">
      <div className="card space-y-5 p-6 text-sm leading-relaxed sm:p-10 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold">
        <p className="rounded-xl border border-sun bg-sun/10 p-4 text-[#6b4b00]">
          <strong>Borrador para revisión legal.</strong> Este texto es una base conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Debe completarse con los datos oficiales de RIXO y ser revisado por un profesional antes de publicarse.
        </p>
        <h2>1. Responsable</h2>
        <p>RIXO (<Pending>razón social</Pending>), con domicilio en <Pending>domicilio fiscal</Pending>, San Mateo Atenco, Estado de México, es responsable del tratamiento de sus datos personales.</p>
        <h2>2. Datos que recabamos</h2>
        <p>A través de los formularios del sitio podemos recabar: nombre, teléfono, correo electrónico, nombre del negocio o empresa, sucursal de preferencia y, en el caso de postulaciones, experiencia laboral, disponibilidad y currículum. No recabamos datos personales sensibles.</p>
        <h2>3. Finalidades</h2>
        <p>Atender solicitudes de cotización de mayoreo; evaluar postulaciones a vacantes; dar seguimiento a propuestas de proveedores; y responder dudas, comentarios y sugerencias. Finalidades secundarias (por ejemplo, envío de promociones) solo con su consentimiento.</p>
        <h2>4. Acceso y resguardo</h2>
        <p>La información se almacena en herramientas con acceso restringido únicamente al personal responsable de cada área (contratación, ventas o compras). No vendemos ni compartimos sus datos con terceros, salvo obligación legal.</p>
        <h2>5. Derechos ARCO</h2>
        <p>Usted puede acceder, rectificar, cancelar u oponerse al tratamiento de sus datos, así como revocar su consentimiento, enviando su solicitud a <Pending>correo de privacidad</Pending>.</p>
        <h2>6. Cambios al aviso</h2>
        <p>Cualquier modificación se publicará en esta página.</p>
        <p className="text-muted">Última actualización: <Pending>fecha</Pending></p>
      </div>
    </SubpageShell>
  );
}
