import React, { useEffect, useState } from "react";
import { motion, useAnimation, Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { y: 26, opacity: 0, filter: "blur(8px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.7, ease: "easeOut" } },
};

interface HeroOdysseyProps {
  // typingText conservé pour compat de signature ; non utilisé (titre désormais fixe).
  typingText?: string;
  onCta: () => void;
  onPricing: () => void;
}

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export const HeroOdyssey: React.FC<HeroOdysseyProps> = ({ onCta, onPricing }) => {
  const SORA: React.CSSProperties = { fontFamily: "'Sora', sans-serif" };
  const INTER: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

  // Déclenchement explicite au montage. Framer met les animations en pause quand
  // l'onglet est en arrière-plan : on (re)lance donc "visible" au montage ET à chaque
  // retour au premier plan, pour garantir que le hero ne reste jamais invisible.
  const controls = useAnimation();
  useEffect(() => {
    let cancelled = false;
    const show = () => { if (!cancelled) controls.start("visible"); };
    show();
    document.addEventListener("visibilitychange", show);
    return () => { cancelled = true; document.removeEventListener("visibilitychange", show); };
  }, [controls]);

  // Parallaxe souris : décalage subtil des orbs (-1..1 normalisé depuis le centre).
  // Désactivé au tap mobile (pointer coarse) et sous prefers-reduced-motion.
  const [par, setPar] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      setPar({ x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "100vh", background: "#070512", overflow: "hidden" }}>

      {/* Retro grid — centré */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(hsl(217,32%,14%,.4) 1px, transparent 1px), linear-gradient(90deg, hsl(217,32%,14%,.4) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse 80% 55% at 50% 0%, black 25%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 55% at 50% 0%, black 25%, transparent 100%)",
      }} />

      {/* Aurora orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1, x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
        transition={{ opacity: { duration: 1.4 }, scale: { duration: 1.4 }, x: { duration: 20, repeat: Infinity, ease: "easeInOut" }, y: { duration: 20, repeat: Infinity, ease: "easeInOut" } }}
        style={{ position: "absolute", top: "-12%", left: "14%", width: "clamp(380px,48vw,620px)", height: "clamp(380px,48vw,620px)", borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, hsl(217,91%,60%,.24) 0%, transparent 70%)", filter: "blur(76px)", zIndex: 1, pointerEvents: "none", translate: `${par.x * 22}px ${par.y * 22}px`, transition: "translate .5s cubic-bezier(.22,1,.36,1)" }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1, x: [0, -25, 18, 0], y: [0, 18, -12, 0] }}
        transition={{ opacity: { duration: 1.8, delay: 0.3 }, scale: { duration: 1.8, delay: 0.3 }, x: { duration: 24, repeat: Infinity, ease: "easeInOut", delay: 2 }, y: { duration: 24, repeat: Infinity, ease: "easeInOut", delay: 2 } }}
        style={{ position: "absolute", top: "2%", right: "10%", width: "clamp(280px,38vw,500px)", height: "clamp(280px,38vw,500px)", borderRadius: "50%", background: "radial-gradient(circle at 70% 40%, hsl(263,80%,66%,.18) 0%, transparent 70%)", filter: "blur(84px)", zIndex: 1, pointerEvents: "none", translate: `${par.x * -30}px ${par.y * -30}px`, transition: "translate .6s cubic-bezier(.22,1,.36,1)" }}
      />

      {/* Content — pleine largeur, centré */}
      <div style={{ position: "relative", zIndex: 10, minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1500, margin: "0 auto", padding: "clamp(110px,15vw,170px) clamp(20px,5vw,48px) 70px", width: "100%" }}>
        <motion.div variants={container} initial="hidden" animate={controls} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "100%" }}>

          {/* Badge */}
          <motion.div variants={item}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 28, padding: "6px 18px", borderRadius: 999, border: "1px solid hsl(217,91%,60%,.2)", background: "hsl(217,91%,60%,.07)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "hsl(217,91%,60%)", boxShadow: "0 0 10px hsl(217,91%,60%,.7)", display: "inline-block" }} />
              <span style={{ ...INTER, fontSize: 11, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "hsl(217,91%,65%)" }}>Agence Web · Artisans &amp; indépendants</span>
            </div>
          </motion.div>

          {/* Title — fixe, keyword-rich, mots surlignés */}
          <motion.h1 variants={item} style={{ ...SORA, fontSize: "clamp(46px,9.5vw,132px)", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.045em", color: "#fff", margin: "0 0 26px" }}>
            <span aria-label="Site internet professionnel pour artisans et TPE, livré clé en main" role="text">
              <span aria-hidden="true">
                Votre site{" "}
                <span className="hero-grad">professionnel</span>,
                <br />livré{" "}
                <span className="hero-grad">clé en main</span>.
              </span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={item} style={{ ...INTER, fontSize: "clamp(16px,1.4vw,19px)", lineHeight: 1.75, color: "hsl(215,20%,62%)", maxWidth: 620, margin: "0 auto 38px" }}>
            Artisan, indépendant ou petite structure.&nbsp;
            <span style={{ color: "hsl(210,40%,88%)", fontWeight: 500 }}>Fluxa conçoit votre site</span> rapide, soigné et bien référencé — vous restez concentré sur votre métier.
          </motion.p>

          {/* CTAs — pilules */}
          <motion.div variants={item} style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <button onClick={onCta} className="hero-cta-primary">
              <span>Demander un devis gratuit</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
            <button onClick={onPricing} className="hero-cta-ghost">Voir les tarifs</button>
          </motion.div>

          {/* Preuve inline */}
          <motion.div variants={item} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18, marginTop: 34, flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", gap: 2 }}><Star /><Star /><Star /><Star /><Star /></span>
            <span style={{ ...INTER, fontSize: 14, color: "hsl(215,20%,62%)" }}><b style={{ color: "#fff", fontWeight: 600 }}>5,0</b> sur Google</span>
            <span style={{ width: 1, height: 20, background: "hsl(217,32%,18%)" }} />
            <span style={{ ...INTER, fontSize: 14, color: "hsl(215,20%,62%)" }}><b style={{ color: "#fff", fontWeight: 600 }}>890€</b> tout compris</span>
            <span style={{ width: 1, height: 20, background: "hsl(217,32%,18%)" }} />
            <span style={{ ...INTER, fontSize: 14, color: "hsl(215,20%,62%)" }}>Livré en <b style={{ color: "#fff", fontWeight: 600 }}>2–3 semaines</b></span>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        /* Titre : gradient qui flue lentement (crossfade des teintes) */
        .hero-grad {
          background: linear-gradient(110deg, hsl(217,91%,66%), hsl(263,80%,72%), hsl(217,91%,66%));
          background-size: 220% auto;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: heroGradFlow 9s ease-in-out infinite;
        }
        @keyframes heroGradFlow { 0%,100% { background-position: 0% center } 50% { background-position: 100% center } }

        .hero-cta-primary {
          position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: 9px;
          padding: 15px 30px; border-radius: 999px;
          font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; color: #fff;
          background: linear-gradient(100deg, hsl(217,91%,52%) 0%, hsl(217,91%,60%) 50%, hsl(217,91%,68%) 100%);
          border: none; cursor: pointer;
          box-shadow: 0 12px 34px -10px hsl(217,91%,60%,.5);
          transition: transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease;
        }
        /* Shimmer : balayage lumineux périodique qui attire vers l'action principale */
        .hero-cta-primary::before {
          content: ""; position: absolute; top: 0; left: 0; width: 60%; height: 100%;
          background: linear-gradient(100deg, transparent, hsl(0,0%,100%,.28), transparent);
          transform: skewX(-20deg); animation: heroShimmer 4.5s ease-in-out 1.5s infinite;
          pointer-events: none;
        }
        @keyframes heroShimmer { 0% { left: -70% } 22%,100% { left: 130% } }
        .hero-cta-primary > * { position: relative; z-index: 1; }
        .hero-cta-primary:hover { transform: translateY(-3px); box-shadow: 0 18px 46px -8px hsl(217,91%,60%,.6); }
        .hero-cta-ghost {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 15px 30px; border-radius: 999px;
          font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase; color: #fff;
          background: hsl(217,91%,60%,.06); border: 1px solid hsl(217,91%,60%,.2);
          cursor: pointer; transition: transform .3s cubic-bezier(.34,1.56,.64,1), background .3s, border-color .3s;
        }
        .hero-cta-ghost:hover { transform: translateY(-3px); background: hsl(217,91%,60%,.12); border-color: hsl(217,91%,60%,.45); }

        @media (prefers-reduced-motion: reduce) {
          .hero-grad { animation: none; background-position: 0% center; }
          .hero-cta-primary::before { animation: none; display: none; }
        }
      `}</style>
    </div>
  );
};
