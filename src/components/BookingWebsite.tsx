"use client";

import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";
import Image from "next/image";

type FormState = {
  company: string; sector: string; goal: string; timeline: string;
  name: string; email: string; phone: string; city: string; website: string;
  date: string; time: string; budget: string; message: string; consent: boolean;
};

const initial: FormState = {
  company: "", sector: "", goal: "Générer des prospects qualifiés", timeline: "Ce mois-ci",
  name: "", email: "", phone: "", city: "", website: "", date: "", time: "10:00",
  budget: "10 000 à 30 000 MAD", message: "", consent: false
};

const sectors = ["Éducation & formation", "Industrie & distribution", "Commerce & retail", "Services B2B", "Immobilier", "Santé & bien-être", "Autre"];
const goals = ["Générer des prospects qualifiés", "Augmenter les ventes", "Lancer une nouvelle offre", "Améliorer mon image de marque", "Structurer mon acquisition"];
const budgets = ["Moins de 10 000 MAD", "10 000 à 30 000 MAD", "30 000 à 100 000 MAD", "Plus de 100 000 MAD", "À définir"];
const times = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];

export function BookingWebsite() {
  const [form, setForm] = useState<FormState>(initial);
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const update = (key: keyof FormState, value: string | boolean) => setForm(current => ({ ...current, [key]: value }));
  const next = () => { setStep(current => Math.min(4, current + 1)); setError(""); };
  const back = () => { setStep(current => Math.max(1, current - 1)); setError(""); };
  const whatsappUrl = `https://wa.me/212703638662?text=${encodeURIComponent("Bonjour, je souhaite échanger avec ACQUISITION SYSTEM au sujet de mon projet B2B.")}`;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

  // The floating WhatsApp button can otherwise sit on top of the booking
  // card's own buttons on small screens (e.g. the timeline choices in step
  // 1), silently swallowing taps meant for the form. Hide it specifically
  // while the card is in view; the card has its own primary CTA, and its
  // own WhatsApp link once a request is submitted.
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardInView, setCardInView] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => setCardInView(entry.isIntersecting), { threshold: 0 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);


async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (!form.consent || status === "loading") return;

  setStatus("loading");
  setError("");

  const message =
    form.message.trim() ||
    "Aucun contexte complémentaire fourni.";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        sector: form.sector,
        city: form.city,
        timeline: form.timeline,
        appointmentDate: form.date,
        appointmentTime: form.time,
        timezone: "Africa/Casablanca",
        need: form.goal,
        budget: form.budget,
        message,
        website: form.website,
        consent: form.consent,
        requestType: "diagnostic"
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.error || "Votre demande n'a pas pu être envoyée."
      );
    }

    setStatus("success");

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Une erreur est survenue. Réessayez."
    );

    setStatus("error");
  }
}


  return <main className="booking-site" id="main">
    <a className="rd-skip" href="#booking">Aller au formulaire</a>
    <section className="rd-booking" id="booking">
      <div className="rd-wrap">
        <div className="rd-heading">
          <span className="rd-eyebrow"><i /> ACQUISITION SYSTEM · STRATÉGIE & CROISSANCE B2B</span>
          <h1>Faites comprendre votre valeur. <span>Construisons votre croissance.</span></h1>
          <p className="rd-subtitle">Réservez un diagnostic stratégique gratuit pour identifier vos prochains leviers d’acquisition.</p>
          <div className="rd-meta"><span>◷ 30 minutes</span><span>✳ Google Meet</span><span>✓ Gratuit, sans engagement</span></div>
        </div>

        <div className="rd-card" ref={cardRef}>
          <aside className="rd-aside">
            <div className="rd-brand-lockup"><span className="rd-brand-symbol"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="asMarkBlue" x1="8" y1="7" x2="55" y2="58" gradientUnits="userSpaceOnUse"><stop stopColor="#9DC4FF"/><stop offset=".48" stopColor="#3978F6"/><stop offset="1" stopColor="#1743A1"/></linearGradient><linearGradient id="asMarkShine" x1="13" y1="8" x2="42" y2="48" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity=".9"/><stop offset="1" stopColor="white" stopOpacity="0"/></linearGradient><filter id="asMarkShadow" x="0" y="0" width="64" height="64" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="2"/></filter></defs><path d="M7 49 25 12a5 5 0 0 1 9 0l8 16-8 16-5-10-7 15H7Z" fill="#0c2b68" opacity=".28" filter="url(#asMarkShadow)" transform="translate(1 4)"/><path d="M7 49 25 12a5 5 0 0 1 9 0l8 16-8 16-5-10-7 15H7Z" fill="url(#asMarkBlue)" stroke="#DCE9FF" strokeWidth="1.4" strokeLinejoin="round"/><path d="m30 44 12-25 15 30H39l-4-9-5 4Z" fill="url(#asMarkBlue)" stroke="#DCE9FF" strokeWidth="1.4" strokeLinejoin="round"/><path d="m14 43 14-28 5 10-9 18H14Z" fill="url(#asMarkShine)" opacity=".48"/><path d="M12 51h42" stroke="#8DB7FF" strokeWidth="3" strokeLinecap="round"/><path d="M12 54h27" stroke="#3978F6" strokeWidth="2" strokeLinecap="round"/></svg></span><span><b>ACQUISITION</b><small>SYSTEM<span>.</span></small></span></div>
            <div className="rd-founder"><span className="rd-avatar"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 31 16.5 8a4 4 0 0 1 7 0l4.5 9-5 10-4-8-6 12H5Z" fill="currentColor"/><path d="m25 27 6-13 7 17H26Z" fill="currentColor" opacity=".72"/></svg></span><div><b>Équipe Acquisition System</b><small>Stratégie & acquisition B2B</small></div></div>
            <h2>Appel de<br/><em>découverte</em></h2>
            <ul className="rd-details">
              <li><span>◷</span><div><b>30 minutes</b><small>Un échange ciblé et concret</small></div></li>
              <li><span>◎</span><div><b>Google Meet</b><small>Un rendez-vous à distance</small></div></li>
              <li><span>↗</span><div><b>Confirmation WhatsApp</b><small>Après vérification du créneau</small></div></li>
            </ul>
            <div className="rd-aside-note">UNE CONVERSATION UTILE.<br/>PAS UN DISCOURS COMMERCIAL.</div>
          </aside>

          <div className="rd-main">
            <div className="rd-step-head"><div className="rd-bars"><i className={step >= 1 ? "active" : ""}/><i className={step >= 2 ? "active" : ""}/><i className={step >= 3 ? "active" : ""}/><i className={step >= 4 ? "active" : ""}/></div><span>ÉTAPE {step} SUR 4</span></div>
            {status === "success" ? <div className="rd-done" role="status"><div className="rd-check">✓</div><p className="rd-step-label">DEMANDE ENREGISTRÉE</p><h3>C’est bien reçu.</h3><p>Votre demande de diagnostic est envoyée. Nous vous contactons sur WhatsApp pour confirmer le créneau et vous transmettre les informations de l’appel.</p><a className="rd-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><svg className="rd-button-whatsapp" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C8.9 3 3.1 8.78 3.1 15.9c0 2.27.6 4.49 1.75 6.45L3 29l6.83-1.79a12.95 12.95 0 0 0 6.2 1.58h.01c7.13 0 12.94-5.79 12.94-12.9 0-3.45-1.35-6.7-3.8-9.14A12.87 12.87 0 0 0 16.04 3Z"/></svg>Écrire sur WhatsApp ↗</a></div> :
            <form onSubmit={submit} noValidate>
              <div className="rd-honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={e => update("website", e.target.value)}/></label></div>
              <p className="rd-step-label" aria-live="polite">{["Votre entreprise","Vos coordonnées","Votre créneau","Vérification"][step - 1]}</p>
              {step === 1 && <fieldset className="rd-fields"><legend>Parlez-nous de votre activité</legend>
                <label>Nom de votre entreprise<input required maxLength={120} placeholder="Ex. : Atlas Formation" value={form.company} onChange={e => update("company", e.target.value)}/></label>
                <label>Votre secteur<select required value={form.sector} onChange={e => update("sector", e.target.value)}><option value="">Sélectionnez votre secteur</option>{sectors.map(x => <option key={x}>{x}</option>)}</select></label>
                <label>Votre objectif principal<select value={form.goal} onChange={e => update("goal", e.target.value)}>{goals.map(x => <option key={x}>{x}</option>)}</select></label>
                <label>Quand souhaitez-vous démarrer ?<div className="rd-options">{["Ce mois-ci","Dans 1 à 3 mois","Je me renseigne"].map(x => <button type="button" key={x} className={form.timeline === x ? "selected" : ""} aria-pressed={form.timeline === x} onClick={() => update("timeline", x)}>{x}</button>)}</div></label>
                <button type="button" className="rd-primary rd-full" disabled={!form.company.trim() || !form.sector} onClick={next}>Continuer <span>→</span></button>
              </fieldset>}
              {step === 2 && <fieldset className="rd-fields"><legend>Comment pouvons-nous vous joindre ?</legend>
                <div className="rd-two"><label>Nom complet<input required autoComplete="name" placeholder="Prénom et nom" value={form.name} onChange={e => update("name", e.target.value)}/></label><label>Ville<input required autoComplete="address-level2" placeholder="Casablanca, Mohammedia..." value={form.city} onChange={e => update("city", e.target.value)}/></label></div>
                <label>Email professionnel<input required type="email" autoComplete="email" placeholder="vous@entreprise.ma" value={form.email} onChange={e => update("email", e.target.value)}/></label>
                <label>Numéro WhatsApp<input required type="tel" autoComplete="tel" placeholder="+212 6XX XX XX XX" value={form.phone} onChange={e => update("phone", e.target.value)}/></label>
                <p className="rd-help">Vos coordonnées servent uniquement à traiter votre demande et à confirmer le rendez-vous.</p>
                <div className="rd-nav"><button type="button" className="rd-back" onClick={back}>← Retour</button><button type="button" className="rd-primary" disabled={!form.name.trim() || !form.city.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.phone.replace(/\D/g, "").length < 8} onClick={next}>Voir les créneaux →</button></div>
              </fieldset>}
              {step === 3 && <fieldset className="rd-fields"><legend>Choisissez votre créneau préféré</legend>
                <label>Jour souhaité<input required type="date" min={today} value={form.date} onChange={e => update("date", e.target.value)}/></label>
                <label>Créneaux souhaités <small className="rd-inline-note">Heure du Maroc · à confirmer</small><div className="rd-slots">{times.map(x => <button type="button" key={x} className={form.time === x ? "selected" : ""} aria-pressed={form.time === x} onClick={() => update("time", x)}>{x}</button>)}</div></label>
                <label>Budget marketing mensuel<select value={form.budget} onChange={e => update("budget", e.target.value)}>{budgets.map(x => <option key={x}>{x}</option>)}</select></label>
                <p className="rd-help">Ce créneau est une préférence, pas une réservation automatique. Notre équipe vous contactera pour confirmer la disponibilité.</p>
                <div className="rd-nav"><button type="button" className="rd-back" onClick={back}>← Retour</button><button type="button" className="rd-primary" disabled={!form.date || form.date < today} onClick={next}>Vérifier ma demande →</button></div>
              </fieldset>}
              {step === 4 && <fieldset className="rd-fields"><legend>Vérifiez les informations avant l’envoi</legend>
                <div className="rd-summary"><div><small>ENTREPRISE</small><b>{form.company}</b><span>{form.sector} · {form.city}</span></div><div><small>OBJECTIF</small><b>{form.goal}</b><span>Départ : {form.timeline} · Budget : {form.budget}</span></div><div><small>CONTACT</small><b>{form.name}</b><span>{form.email} · {form.phone}</span></div><div><small>CRÉNEAU SOUHAITÉ</small><b>{form.date} · {form.time}</b><span>Heure du Maroc · à confirmer</span></div></div>
                <label>Informations complémentaires (facultatif)<textarea rows={3} maxLength={1200} placeholder="Votre offre, votre cible, votre principal défi..." value={form.message} onChange={e => update("message", e.target.value)}/></label>
                <label className="rd-consent"><input type="checkbox" checked={form.consent} onChange={e => update("consent", e.target.checked)}/><span>J’accepte que ACQUISITION SYSTEM me recontacte au sujet de cette demande.</span></label>
                {status === "error" && <p className="rd-error" role="alert">{error}</p>}
                <div className="rd-nav"><button type="button" className="rd-back" onClick={back}>← Modifier</button><button type="submit" className="rd-primary" disabled={!form.consent || status === "loading"}>{status === "loading" ? "Envoi..." : "Envoyer ma demande ↗"}</button></div>
              </fieldset>}
            </form>}
          </div>
        </div>
        <p className="rd-footnote">Vos informations restent confidentielles et ne sont jamais partagées. Aucun spam : nous vous contactons uniquement pour ce diagnostic. Le rendez-vous est confirmé uniquement après notre réponse.</p>
      </div>
    </section>

    <section className="rd-trust" id="diagnostic"><div className="rd-wrap"><span className="rd-eyebrow">L’OBJECTIF DE L’ÉCHANGE</span><h2>En 30 minutes, faisons le point sur votre <em>acquisition.</em></h2><div className="rd-benefits"><article><b>01</b><h3>Comprendre votre situation</h3><p>Votre offre, votre marché, vos clients et vos objectifs de croissance.</p></article><article><b>02</b><h3>Identifier les blocages</h3><p>Les points qui freinent aujourd’hui votre visibilité, vos prospects ou vos ventes.</p></article><article><b>03</b><h3>Définir les priorités</h3><p>Les leviers à activer pour construire un système d’acquisition cohérent.</p></article></div><a className="rd-secondary" href="#booking">Réserver mon diagnostic <span>↑</span></a></div></section>

    <section className="rd-explain"><div className="rd-wrap rd-explain__grid"><div><span className="rd-eyebrow">DE LA STRATÉGIE AUX RÉSULTATS</span><h2>Un système d’acquisition pensé pour votre <em>croissance.</em></h2><p>La publicité seule ne suffit pas. Nous travaillons sur les éléments qui transforment l’attention en opportunités commerciales.</p><ul><li>Clarifier votre positionnement et votre offre.</li><li>Créer des contenus qui expliquent votre valeur.</li><li>Attirer des prospects qualifiés avec la publicité.</li><li>Convertir les demandes grâce à un parcours structuré.</li></ul><a className="rd-primary" href="#booking">Parler de mon projet ↗</a></div><div className="rd-system-card"><span>B2B GROWTH & ACQUISITION</span><strong>Offre <i>→</i> Contenu <i>→</i> Acquisition <i>→</i> Conversion</strong><div className="rd-system-lines"><i/><i/><i/><i/></div><small>Une méthode cohérente. Des actions mesurables.</small></div></div></section>

    <section className="rd-proof"><div className="rd-wrap"><span className="rd-eyebrow">CRÉDIBILITÉ & TÉMOIGNAGES</span><h2>Nous aidons les entreprises à <em>structurer leur acquisition</em>, attirer les bons clients et développer leur croissance.</h2><div className="rd-founder-card"><span className="rd-avatar rd-avatar--lg rd-avatar--photo"><Image src="/salah.jpg" alt="Salah, fondateur d’Acquisition System" width={84} height={84}/></span><div><b>Salah</b><small>Fondateur, Acquisition System</small><p>Média buyer, performance marketer et brand builder basé à Casablanca, fort de 5 ans d’expérience, Salah accompagne les entreprises dans la structuration de leur acquisition clients : stratégie, marketing, technologie et exécution concrète. Il a notamment contribué à la création de deux marques de vêtements et d’une marketplace B2B dans la beauté, et fondé Digilak, une agence de marketing digital.</p><div className="rd-founder-stats"><div><b>$40K–$100K+</b><small>Budget publicitaire géré</small></div><div><b>90+</b><small>Campagnes menées</small></div><div><b>15 000+</b><small>Leads & clients qualifiés</small></div><div><b>10 000+</b><small>Ventes réalisées</small></div></div><div className="rd-meta rd-founder-tags"><span>Certifié Meta</span><span>Maroc</span><span>Pays du Golfe</span><span>Afrique</span></div><p className="rd-founder-extra"><b>Canaux & compétences </b>Meta Ads, Google Ads, TikTok Ads, Snapchat Ads, LinkedIn Ads, SEO.</p><p className="rd-founder-extra"><b>Marques accompagnées </b>B7R, Sweetheart, Calmea, Khalij Store, Kandy, Lamsa Store, Makeup.</p></div></div><div className="rd-reviews-head"><h3>Avis clients</h3><span className="rd-reviews-status">Témoignages réels</span></div><div className="rd-review-grid"><article className="rd-review-card"><small>YASSINE · SECTEUR DE L’EMBALLAGE</small><p>« Je bloquais sur le développement de mon entreprise. Salah m’a aidé à identifier les bons leviers pour structurer mon activité et accélérer sa croissance. Son approche est concrète et orientée résultats. »</p></article><article className="rd-review-card"><small>HAMZA · FONDATEUR DE MARQUE</small><p>« Avant d’être accompagné par Salah, je réalisais environ 5 commandes par jour. Grâce à son accompagnement, j’ai amélioré ma stratégie publicitaire et mon acquisition client. Aujourd’hui, mon activité dépasse les 40 commandes par jour ! »</p></article><article className="rd-review-card"><small>HAJA MALIKA · MARQUE DE CAFTANS</small><p>« À 50 ans, je pensais la publicité digitale compliquée. Grâce à cet accompagnement, j’ai appris à créer et gérer mes propres campagnes. Je suis devenue plus autonome dans la gestion de mon marketing. »</p></article></div><p className="rd-footnote">Témoignages authentiques d’entrepreneurs accompagnés par Salah, partagés avec leur accord.</p><a className="rd-primary" href="#booking">Démarrer mon diagnostic ↑</a></div></section>

    <section className="rd-direct" id="contact"><div className="rd-wrap"><div><span className="rd-eyebrow">VOUS PRÉFÉREZ ÉCHANGER DIRECTEMENT ?</span><h2>Parlons de votre projet.</h2></div><div><a className="rd-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp ↗</a><a className="rd-phone" href="mailto:digilakagency@gmail.com">digilakagency@gmail.com</a><a className="rd-phone" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp · +212 703 638 662 ↗</a></div></div></section>
    <footer className="rd-footer"><div className="rd-wrap"><b>ACQUISITION SYSTEM<span>.</span></b><p>Construisons votre croissance.</p><small>© {new Date().getFullYear()} ACQUISITION SYSTEM · Maroc</small><a href="mailto:digilakagency@gmail.com">Nous contacter</a></div></footer>
    {!cardInView && <a className="rd-wa-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contacter ACQUISITION SYSTEM sur WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C8.9 3 3.1 8.78 3.1 15.9c0 2.27.6 4.49 1.75 6.45L3 29l6.83-1.79a12.95 12.95 0 0 0 6.2 1.58h.01c7.13 0 12.94-5.79 12.94-12.9 0-3.45-1.35-6.7-3.8-9.14A12.87 12.87 0 0 0 16.04 3Zm0 23.6h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-4.05 1.06 1.08-3.94-.25-.4a10.67 10.67 0 0 1-1.64-5.7c0-5.91 4.81-10.72 10.73-10.72 2.86 0 5.55 1.12 7.57 3.14a10.64 10.64 0 0 1 3.14 7.58c0 5.91-4.82 10.7-10.73 10.7Zm5.89-8.02c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.33-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.1 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z"/></svg><span>WhatsApp</span><i>Réponse rapide</i></a>}
  </main>;
}
