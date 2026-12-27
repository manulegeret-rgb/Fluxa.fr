import { useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import fluxaLogo from "@/assets/logo-transparent.webp";
import fluxaSymbole from "@/assets/fluxa-symbole.webp";
import { cn } from "@/lib/utils";
import { NAV, useAnchorBase } from "./nav";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const base = useAnchorBase();
  const home = base === "";
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <a href="/" className="flex h-20 items-center overflow-hidden">
          {home ? (
            <span className="display flex items-center gap-2.5 text-xl !font-bold !tracking-normal"><img src={fluxaSymbole} alt="" width={37} height={28} />FLUXA</span>
          ) : (
            <img src={fluxaLogo} alt="Fluxa" className="-ml-7 h-[150px] w-auto max-w-none" />
          )}
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => <a key={item.href} href={base + item.href} className="text-[0.95rem] text-[var(--soft)] transition-colors hover:text-[var(--ink)]">{item.label}</a>)}
        </nav>
        <a href={base + "#contact-form"} className="btn btn-solid !hidden lg:!inline-flex">Nous contacter <ArrowRight size={15} /></a>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button aria-label="Menu" className="grid size-11 place-items-center border border-[var(--line)] lg:hidden"><Menu size={20} /></button>
          </SheetTrigger>
          <SheetContent side="right" aria-describedby={undefined} className={cn("sable w-[88vw] max-w-sm border-[var(--line)] bg-[var(--paper)]", home && "accueil")}>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav className="mt-12 flex flex-col">
              {NAV.map((item) => <a key={item.href} href={base + item.href} onClick={() => setMenuOpen(false)} className="display border-b border-[var(--line)] py-4 text-3xl">{item.label}</a>)}
              <a href={base + "#contact-form"} onClick={() => setMenuOpen(false)} className="btn btn-solid mt-8">Nous contacter <ArrowRight size={15} /></a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
