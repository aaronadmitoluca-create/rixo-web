import { Eye, Target, Award, Handshake, HeartHandshake, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const values = [
  { Icon: ShieldCheck, label: "Responsabilidad" },
  { Icon: Handshake, label: "Honestidad" },
  { Icon: Users, label: "Trabajo en equipo" },
  { Icon: HeartHandshake, label: "Compromiso" },
  { Icon: Award, label: "Calidad" },
  { Icon: Sparkles, label: "Servicio al cliente" },
  { Icon: TrendingUp, label: "Mejora continua" },
];

export function About() {
  return (
    <section id="nosotros" className="section" aria-labelledby="nosotros-titulo">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div id="nosotros-titulo"><SectionHeading eyebrow="Acerca de RIXO" title="Una empresa mexicana que crece contigo" /></div>
          <p className="text-lg text-muted">
            RIXO es una empresa mexicana de cremerías y minisúper en San Mateo Atenco, comprometida con ofrecer productos de calidad, precios competitivos y una atención cercana a las familias y negocios de nuestra comunidad.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="card p-7">
            <span className="flex size-12 items-center justify-center rounded-xl bg-blue text-white"><Target aria-hidden="true" /></span>
            <h3 className="mt-4 text-xl font-bold">Misión</h3>
            <p className="mt-2 text-muted">Ofrecer productos de calidad a precios competitivos, satisfaciendo las necesidades de las familias y negocios mediante un servicio eficiente y cercano.</p>
          </Reveal>
          <Reveal className="card p-7" delay={80}>
            <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-white"><Eye aria-hidden="true" /></span>
            <h3 className="mt-4 text-xl font-bold">Visión</h3>
            <p className="mt-2 text-muted">Consolidarnos como una cadena de tiendas reconocida por su calidad, innovación, organización y compromiso con sus clientes y colaboradores.</p>
          </Reveal>
        </div>
        <h3 className="mt-14 text-center text-xl font-bold">Nuestros valores</h3>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {values.map(({ Icon, label }, k) => (
            <Reveal as="li" key={label} delay={k * 50} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-medium text-navy shadow-soft">
              <Icon className="size-4 text-blue" aria-hidden="true" /> {label}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
