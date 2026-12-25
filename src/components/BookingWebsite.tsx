"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type FormState = {
  company: string; sector: string; goal: string; timeline: string;
  name: string; email: string; phone: string; city: string;
  date: string; time: string; budget: string; message: string; consent: boolean;
};

const initial: FormState = {
  company: "", sector: "", goal: "Générer des prospects qualifiés", timeline: "Ce mois-ci",
  name: "", email: "", phone: "", city: "", date: "", time: "10:00",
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.consent) return;
    setStatus("loading");
    setError("");
    const message = [
      "DEMANDE DE DIAGNOSTIC DIGILAK — 30 MIN",
      "Entreprise : " + form.company,
      "Secteur : " + form.sector,
      "Objectif : " + form.goal,
      "Délai : " + form.timeline,
      "Ville : " + form.city,
      "Budget mensuel : " + form.budget,
      "Créneau souhaité : " + form.date + " à " + form.time + " (heure du Maroc)",
      "Contexte : " + (form.message || "Non précisé"),
      "Le créneau est une préférence et doit être confirmé par Digilak."
    ].join("\n");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, need: form.goal, budget: form.budget, message, consent: form.consent, requestType: "diagnostic" })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Votre demande n'a pas pu être envoyée.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Réessayez.");
      setStatus("error");
    }
  }

  return <main className="booking-site" id="main">
    <section className="rd-booking" id="booking">
      <div className="rd-wrap">
        <div className="rd-heading">
          <span className="rd-eyebrow"><i /> DIGILAK · CONSEIL & ACQUISITION</span>
          <h1>Construisons votre <span>prochaine croissance.</span></h1>
          <p className="rd-subtitle">Réservez votre diagnostic stratégique gratuit.</p>
          <div className="rd-meta"><span>◷ 30 minutes</span><span>✳ Google Meet ou WhatsApp</span><span>✓ Gratuit, sans engagement</span></div>
        </div>

        <div className="rd-card">
          <aside className="rd-aside">
            <div className="rd-brand-mark">D<span>.</span></div>
            <div className="rd-founder"><span className="rd-avatar">D</span><div><b>Équipe DIGILAK</b><small>Stratégie & acquisition B2B</small></div></div>
            <h2>Diagnostic<br/><em>de croissance</em></h2>
            <ul className="rd-details">
              <li><span>◷</span><div><b>30 minutes</b><small>Un échange ciblé et concret</small></div></li>
              <li><span>◎</span><div><b>En ligne</b><small>Google Meet ou WhatsApp</small></div></li>
              <li><span>↗</span><div><b>Confirmation directe</b><small>Nous vous recontactons sur WhatsApp</small></div></li>
            </ul>
            <div className="rd-aside-note">UNE CONVERSATION UTILE.<br/>PAS UN DISCOURS COMMERCIAL.</div>
          </aside>

          <div className="rd-main">
            <div className="rd-step-head"><div className="rd-bars"><i className={step >= 1 ? "active" : ""}/><i className={step >= 2 ? "active" : ""}/><i className={step >= 3 ? "active" : ""}/><i className={step >= 4 ? "active" : ""}/></div><span>ÉTAPE {step} SUR 4</span></div>
            {status === "success" ? <div className="rd-done" role="status"><div className="rd-check">✓</div><p className="rd-step-label">DEMANDE ENREGISTRÉE</p><h3>C’est bien reçu.</h3><p>Votre demande de diagnostic est envoyée. Nous vous contactons pour confirmer le créneau et vous transmettre les informations de l’appel.</p><a className="rd-primary" href="https://wa.me/212665939438?text=Bonjour%2C%20je%20viens%20d'envoyer%20une%20demande%20de%20diagnostic%20DIGILAK" target="_blank" rel="noreferrer">Continuer sur WhatsApp ↗</a></div> :
            <form onSubmit={submit} noValidate>
              <p className="rd-step-label" aria-live="polite">{["Votre entreprise","Vos coordonnées","Votre créneau","Vérification"][step - 1]}</p>
              {step === 1 && <fieldset className="rd-fields"><legend>Parlez-nous de votre activité</legend>
                <label>Nom de votre entreprise<input required maxLength={120} placeholder="Ex. : Atlas Formation" value={form.company} onChange={e => update("company", e.target.value)}/></label>
                <label>Votre secteur<select value={form.sector} onChange={e => update("sector", e.target.value)}><option value="">Sélectionnez votre secteur</option>{sectors.map(x => <option key={x}>{x}</option>)}</select></label>
                <label>Votre objectif principal<select value={form.goal} onChange={e => update("goal", e.target.value)}>{goals.map(x => <option key={x}>{x}</option>)}</select></label>
                <label>Quand souhaitez-vous démarrer ?<div className="rd-options">{["Ce mois-ci","Dans 1 à 3 mois","Je me renseigne"].map(x => <button type="button" key={x} className={form.timeline === x ? "selected" : ""} onClick={() => update("timeline", x)}>{x}</button>)}</div></label>
                <button type="button" className="rd-primary rd-full" disabled={!form.company.trim() || !form.sector} onClick={next}>Continuer <span>→</span></button>
              </fieldset>}
              {step === 2 && <fieldset className="rd-fields"><legend>Comment pouvons-nous vous joindre ?</legend>
                <div className="rd-two"><label>Nom complet<input required autoComplete="name" placeholder="Prénom et nom" value={form.name} onChange={e => update("name", e.target.value)}/></label><label>Ville<input required autoComplete="address-level2" placeholder="Casablanca, Mohammedia..." value={form.city} onChange={e => update("city", e.target.value)}/></label></div>
                <label>Email professionnel<input required type="email" autoComplete="email" placeholder="vous@entreprise.ma" value={form.email} onChange={e => update("email", e.target.value)}/></label>
                <label>Numéro WhatsApp<input required type="tel" autoComplete="tel" placeholder="+212 6XX XX XX XX" value={form.phone} onChange={e => update("phone", e.target.value)}/></label>
                <p className="rd-help">Nous utiliserons ces informations uniquement pour donner suite à votre demande.</p>
                <div className="rd-nav"><button type="button" className="rd-back" onClick={back}>← Retour</button><button type="button" className="rd-primary" disabled={!form.name.trim() || !form.city.trim() || !form.email.includes("@") || form.phone.trim().length < 8} onClick={next}>Voir les créneaux →</button></div>
              </fieldset>}
              {step === 3 && <fieldset className="rd-fields"><legend>Choisissez votre créneau préféré</legend>
                <label>Date souhaitée<input required type="date" min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0,10)} value={form.date} onChange={e => update("date", e.target.value)}/></label>
                <label>Heure souhaitée <small className="rd-inline-note">Heure du Maroc</small><div className="rd-slots">{times.map(x => <button type="button" key={x} className={form.time === x ? "selected" : ""} onClick={() => update("time", x)}>{x}</button>)}</div></label>
                <label>Budget marketing mensuel<select value={form.budget} onChange={e => update("budget", e.target.value)}>{budgets.map(x => <option key={x}>{x}</option>)}</select></label>
                <p className="rd-help">Il s’agit d’une préférence de rendez-vous. Notre équipe vous contactera pour confirmer la disponibilité.</p>
                <div className="rd-nav"><button type="button" className="rd-back" onClick={back}>← Retour</button><button type="button" className="rd-primary" disabled={!form.date} onClick={next}>Vérifier ma demande →</button></div>
              </fieldset>}
              {step === 4 && <fieldset className="rd-fields"><legend>Vérifiez les informations avant l’envoi</legend>
                <div className="rd-summary"><div><small>ENTREPRISE</small><b>{form.company}</b><span>{form.sector} · {form.city}</span></div><div><small>OBJECTIF</small><b>{form.goal}</b><span>Budget : {form.budget}</span></div><div><small>CONTACT</small><b>{form.name}</b><span>{form.email} · {form.phone}</span></div><div><small>CRÉNEAU SOUHAITÉ</small><b>{form.date} · {form.time}</b><span>Heure du Maroc · à confirmer</span></div></div>
                <label>Informations complémentaires (facultatif)<textarea rows={3} maxLength={1200} placeholder="Un contexte utile à connaître avant notre échange..." value={form.message} onChange={e => update("message", e.target.value)}/></label>
                <label className="rd-consent"><input type="checkbox" checked={form.consent} onChange={e => update("consent", e.target.checked)}/><span>J’accepte que DIGILAK me recontacte au sujet de cette demande.</span></label>
                {status === "error" && <p className="rd-error" role="alert">{error}</p>}
                <div className="rd-nav"><button type="button" className="rd-back" onClick={back}>← Modifier</button><button type="submit" className="rd-primary" disabled={!form.consent || status === "loading"}>{status === "loading" ? "Envoi..." : "Envoyer ma demande ↗"}</button></div>
              </fieldset>}
            </form>}
          </div>
        </div>
        <p className="rd-footnote">Vos informations restent confidentielles. Le rendez-vous est confirmé uniquement après notre réponse.</p>
      </div>
    </section>

    <section className="rd-trust" id="diagnostic"><div className="rd-wrap"><span className="rd-eyebrow">L’OBJECTIF DE L’ÉCHANGE</span><h2>En 30 minutes, faisons le point sur votre <em>acquisition.</em></h2><div className="rd-benefits"><article><b>01</b><h3>Comprendre votre situation</h3><p>Votre offre, votre marché, vos clients et vos objectifs de croissance.</p></article><article><b>02</b><h3>Identifier les blocages</h3><p>Les points qui freinent aujourd’hui votre visibilité, vos prospects ou vos ventes.</p></article><article><b>03</b><h3>Définir les priorités</h3><p>Les leviers à activer pour construire un système d’acquisition cohérent.</p></article></div><a className="rd-secondary" href="#booking">Réserver mon diagnostic <span>↑</span></a></div></section>
    <section className="rd-direct" id="contact"><div className="rd-wrap"><div><span className="rd-eyebrow">VOUS PRÉFÉREZ ÉCHANGER DIRECTEMENT ?</span><h2>Parlons de votre projet.</h2></div><div><a className="rd-primary" href="https://wa.me/212665939438" target="_blank" rel="noreferrer">Écrire sur WhatsApp ↗</a><a className="rd-phone" href="mailto:digilakagency@gmail.com">digilakagency@gmail.com</a></div></div></section>
    <footer className="rd-footer"><div className="rd-wrap"><b>DIGILAK<span>.</span></b><p>Construisons votre croissance.</p><small>© {new Date().getFullYear()} DIGILAK · Mohammedia, Maroc</small></div></footer>
  </main>;
}
