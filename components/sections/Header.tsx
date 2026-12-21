"use client";
import { useEffect, useState } from "react";
import { Menu, UserRound, X } from "lucide-react";
import { nav } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "../ui/Logo";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "bg-white/90 shadow-soft backdrop-blur" : "bg-white"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <a href="#inicio" aria-label="RIXO, ir al inicio" className="shrink-0">
          <Logo className="h-11" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={active === n.href ? "true" : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition hover:text-blue ${active === n.href ? "bg-blue-50 text-blue" : "text-ink"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="mi-rixo/" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-muted hover:text-navy sm:inline-flex" title="Portal de colaboradores">
            <UserRound className="size-4" aria-hidden="true" /> Mi RIXO
          </a>
          <a href={waLink("Hola RIXO, me gustaría recibir información.")} target="_blank" rel="noopener noreferrer" className="btn-wa hidden !py-2.5 sm:inline-flex">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
          <button type="button" className="inline-flex size-11 items-center justify-center rounded-full text-navy hover:bg-mist lg:hidden" aria-expanded={open} aria-controls="menu-movil" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen((v) => !v)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav aria-label="Menú móvil" className="container-x py-4">
            <ul className="grid gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-display text-lg font-semibold text-navy hover:bg-mist">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 border-t border-line pt-6">
              <a href={waLink("Hola RIXO, me gustaría recibir información.")} target="_blank" rel="noopener noreferrer" className="btn-wa w-full"><WhatsAppIcon className="size-4" /> Escríbenos por WhatsApp</a>
              <a href="mi-rixo/" className="btn-outline w-full"><UserRound className="size-4" aria-hidden="true" /> Mi RIXO · Colaboradores</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
