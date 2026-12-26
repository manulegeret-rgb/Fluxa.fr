import { useState } from "react";
import { cn } from "@/lib/utils";

const STEPS = [
  { title: "Échange initial", text: "On discute de votre activité, vos besoins et vos objectifs. Gratuit et sans engagement." },
  { title: "Maquette et design", text: "On crée la maquette visuelle de votre site. Vous validez, on ajuste ensemble." },
  { title: "Développement", text: "On code votre site, optimisé SEO, rapide et responsive. Vous suivez l'avancement en temps réel." },
  { title: "Mise en ligne", text: "Votre site est en ligne, avec domaine et hébergement configurés. Vous êtes visible." },
];

const Bar = ({ className }: { className?: string }) => <span className={cn("block h-2.5 bg-[var(--line)]", className)} />;

/** Illustrations dessinées en HTML : aucune image à charger. */
function StepVisual({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="flex h-full flex-col justify-center gap-4 text-sm sm:text-base">
        <p className="max-w-[80%] self-start border border-[var(--line)] p-4">Bonjour, j'aurais besoin d'un site pour présenter mon activité.</p>
        <p className="max-w-[80%] self-end bg-[#2563eb] p-4 text-white">Avec plaisir. Parlez-moi de vos clients et de ce que vous voulez mettre en avant.</p>
        <p className="max-w-[80%] self-start border border-[var(--line)] p-4">Mes services, mes photos et un formulaire.</p>
      </div>
    );
  if (step === 1)
    return (
      <div className="grid h-full grid-cols-5 grid-rows-[auto_1fr_auto] gap-4 border border-dashed border-[var(--accent)] p-5">
        <div className="col-span-5 flex items-center justify-between"><Bar className="w-16" /><Bar className="w-32" /></div>
        <div className="col-span-3 flex flex-col justify-center gap-3"><Bar className="h-6 w-full" /><Bar className="h-6 w-3/4" /><Bar className="w-5/6" /><span className="mt-2 h-8 w-28 bg-[#2563eb]" /></div>
        <div className="col-span-2 grid place-items-center border border-[var(--line)]"><span className="blue-orb size-16 rounded-full sm:size-24" /></div>
        <div className="col-span-5 grid grid-cols-3 gap-4"><Bar className="h-14" /><Bar className="h-14" /><Bar className="h-14" /></div>
      </div>
    );
  if (step === 2)
    return (
      <pre className="flex h-full flex-col justify-center overflow-hidden font-mono text-[0.72rem] leading-loose text-[var(--soft)] sm:text-sm">
        <span>{"<main>"}</span>
        <span className="text-[var(--ink)]">{"  <h1>Votre activité</h1>"}</span>
        <span>{"  <Services />"}</span>
        <span>{"  <Galerie />"}</span>
        <span className="text-[var(--accent)]">{"  <DemandeDeDevis />"}</span>
        <span>{"</main>"}</span>
      </pre>
    );
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="border border-[var(--line)]">
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3 text-xs text-[var(--soft)]">
          <span className="size-2 rounded-full bg-[var(--accent)]" />votre-activite.fr
        </div>
        <div className="px-5 py-10 sm:py-14">
          <p className="display text-3xl sm:text-5xl">Votre site<br />est en ligne.</p>
          <span className="mt-6 inline-block bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white">Demander un devis</span>
        </div>
      </div>
    </div>
  );
}

export function MethodShowcase() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ol className="border-t border-[var(--line)] lg:col-span-6">
        {STEPS.map((step, i) => (
          <li key={step.title} className="border-b border-[var(--line)]">
            <button type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} aria-pressed={active === i} className="flex w-full gap-4 py-6 text-left">
              <span className="w-8 shrink-0 pt-2 text-xs text-[var(--soft)]">0{i + 1}</span>
              <span>
                <span className={cn("display block text-[clamp(1.6rem,3vw,2.6rem)] transition-colors", active === i && "text-[var(--accent)]")}>{step.title}</span>
                <span className="mt-3 block max-w-md text-[0.95rem] leading-relaxed text-[var(--soft)]">{step.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="hidden lg:col-span-6 lg:block">
        <div className="aspect-[4/3] overflow-hidden bg-[var(--surface)] p-10 sticky top-28">
          <div key={active} className="step-visual h-full"><StepVisual step={active} /></div>
        </div>
      </div>
    </div>
  );
}
