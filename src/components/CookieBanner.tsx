import { useState, useEffect } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("fluxa-cookie-consent");
    if (!consent) setVisible(true);
  }, []);

  const updateConsent = (state: "granted" | "denied") => {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.("consent", "update", {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  };

  const accept = () => {
    localStorage.setItem("fluxa-cookie-consent", "accepted");
    updateConsent("granted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("fluxa-cookie-consent", "declined");
    updateConsent("denied");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[200] px-4 pb-4"
      style={{ pointerEvents: "none" }}
    >
      <div
        className="mx-auto max-w-3xl lg:mx-0 lg:max-w-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl px-5 py-4"
        style={{
          background: "#fff",
          border: "1px solid rgb(14 26 51 / 13%)",
          boxShadow: "0 16px 48px -16px rgb(14 26 51 / 35%)",
          pointerEvents: "all",
        }}
      >
        {/* Texte */}
        <p className="text-[13.5px] flex-1 leading-relaxed" style={{ color: "#4d5b76" }}>
          Nous utilisons des cookies de mesure d'audience (Google Analytics) et de suivi des conversions publicitaires (Google Ads). Vous pouvez les accepter ou les refuser.{" "}
          <a href="/politique-confidentialite" className="underline underline-offset-2 " style={{ color: "#0040b0" }}>
            Politique de confidentialité
          </a>
        </p>

        {/* Actions — même mise en avant pour les deux choix (recommandation CNIL) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={decline}
            className="text-[13px] font-semibold text-[#0e1a33] transition-colors hover:border-[#0040b0]"
            style={{
              padding: "8px 18px",
              borderRadius: 9,
              background: "#f3f6fb",
              border: "1px solid rgb(14 26 51 / 35%)",
            }}
          >
            Refuser
          </button>
          <button
            onClick={accept}
            className="text-[13px] font-semibold text-[#0e1a33] transition-colors hover:border-[#0040b0]"
            style={{
              padding: "8px 18px",
              borderRadius: 9,
              background: "#f3f6fb",
              border: "1px solid rgb(14 26 51 / 35%)",
            }}
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
