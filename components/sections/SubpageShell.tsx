import { ArrowLeft } from "lucide-react";
import { Logo } from "../ui/Logo";
import { Footer } from "./Footer";

export function SubpageShell({ title, eyebrow, children }: { title: string; eyebrow?: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-[72px] items-center justify-between">
          <a href="../" aria-label="RIXO, volver al inicio"><Logo className="h-11" /></a>
          <a href="../" className="btn-outline !py-2"><ArrowLeft className="size-4" aria-hidden="true" /> Volver al sitio</a>
        </div>
      </header>
      <main id="contenido" className="bg-mist">
        <div className="container-x max-w-4xl py-14">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h1>
          <div className="mt-8">{children}</div>
        </div>
      </main>
      <Footer base="../" />
    </>
  );
}
