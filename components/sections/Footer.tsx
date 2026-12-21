import { FacebookIcon, InstagramIcon, TikTokIcon } from "../ui/SocialIcons";
import { localBranches } from "@/lib/local-data";
import { nav, site } from "@/lib/site";
import { Logo } from "../ui/Logo";
import { CurrentYear } from "../ui/CurrentYear";

export function Footer({ base = "" }: { base?: string }) {
  const socials = [
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.tiktok, label: "TikTok", Icon: TikTokIcon },
  ];
  return (
    <footer className="bg-navy-900 text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-14" />
          <p className="mt-4 max-w-sm text-sm">Cremerías y minisúper en {site.city}, {site.state}. Venta al menudeo y mayoreo con calidad, variedad y atención cercana.</p>
          <p className="mt-5 font-display text-lg font-semibold text-white">{site.closing}</p>
        </div>
        <nav aria-label="Enlaces rápidos">
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">Enlaces rápidos</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {nav.map((n) => <li key={n.href}><a className="hover:text-white" href={`${base}${n.href}`}>{n.label}</a></li>)}
            <li><a className="hover:text-white" href={`${base}#proveedores`}>Proveedores</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">Sucursales</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {localBranches.map((b) => <li key={b.id}>{b.name}{b.zone ? <span className="text-white/50"> · {b.zone}</span> : null}</li>)}
          </ul>
          <p className="mt-4 text-xs text-white/50">{site.defaultHours}</p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">Contacto</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>WhatsApp: {site.whatsapp ? <a className="hover:text-white" href={`https://wa.me/${site.whatsapp}`}>{site.whatsapp.slice(-10).replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3")}</a> : <span className="text-white/50">por confirmar</span>}</li>
            <li>Correo: {site.email ? <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a> : <span className="text-white/50">por confirmar</span>}</li>
          </ul>
          <div className="mt-5 flex gap-2">
            {socials.map(({ href, label, Icon }) =>
              href ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex size-10 items-center justify-center rounded-full bg-white/10 hover:bg-blue"><Icon className="size-4" /></a>
              ) : (
                <span key={label} title={`${label}: cuenta por confirmar`} className="flex size-10 items-center justify-center rounded-full bg-white/5 text-white/30"><Icon className="size-4" /><span className="sr-only">{label} (próximamente)</span></span>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear /> RIXO. Todos los derechos reservados.</p>
          <ul className="flex flex-wrap gap-4">
            <li><a className="hover:text-white" href={`${base}aviso-de-privacidad/`}>Aviso de privacidad</a></li>
            <li><a className="hover:text-white" href={`${base}terminos/`}>Términos y condiciones</a></li>
            <li><a className="hover:text-white" href={`${base}mi-rixo/`}>Mi RIXO</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
