import { useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import fluxaSymbole from "@/assets/fluxa-symbole.webp";
import { NAV, useAnchorBase } from "./nav";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const base = useAnchorBase();
  return (
    <header className="site-header fixed inset-x-0 z-50">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <a href="/" className="flex h-20 items-center overflow-hidden">
          <span className="display flex items-center gap-3 text-[1.6rem] !font-bold sm:text-3xl !tracking-normal"><img src={fluxaSymbole} alt="" width={56} height={42} className="h-auto w-12 sm:w-14" />FLUXA</span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {NAV.map((item) => <a key={item.href} href={base + item.href} className="text-[1.0625rem] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]">{item.label}</a>)}
        </nav>
        <a href={base + "#contact-form"} className="btn btn-solid !hidden lg:!inline-flex">Nous contacter <ArrowRight size={15} /></a>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button aria-label="Menu" className="grid size-11 place-items-center border border-[var(--line)] lg:hidden"><Menu size={20} /></button>
          </SheetTrigger>
          <SheetContent side="right" aria-describedby={undefined} className="site w-[88vw] max-w-sm border-[var(--line)] bg-[var(--paper)]">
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
