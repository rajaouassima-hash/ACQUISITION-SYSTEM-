"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

const needs = ["Notoriété", "Génération de prospects", "Ventes en ligne", "Candidatures / inscriptions", "Autre"];
const budgets = ["Moins de 10 000 MAD", "10 000 à 30 000 MAD", "30 000 à 100 000 MAD", "Plus de 100 000 MAD", "Je ne sais pas encore"];
const times = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];

type FormState = { name: string; email: string; phone: string; need: string; budget: string; date: string; time: string; message: string; consent: boolean };
const initial: FormState = { name: "", email: "", phone: "", need: needs[0], budget: budgets[1], date: "", time: "10:00", message: "", consent: false };

export function BookingWebsite() {
  const [form, setForm] = useState<FormState>(initial);
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const update = (key: keyof FormState, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }));
  const goToBooking = () => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    const message = [
      "DEMANDE DE RENDEZ-VOUS — DIAGNOSTIC DIGILAK (30 MIN)",
      `Créneau souhaité : ${form.date} à ${form.time} (heure du Maroc)`,
      `Besoin : ${form.need}`,
      `Budget mensuel : ${form.budget}`,
      form.message ? `Contexte : ${form.message}` : "",
      "Le créneau reste à confirmer par Digilak."
    ].filter(Boolean).join("\n");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, need: form.need, budget: form.budget, message, consent: form.consent, requestType: "diagnostic" })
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
    <section className="bk-hero">
      <div className="bk-hero__grid" />
      <div className="bk-container bk-hero__inner">
        <div className="bk-hero__copy">
          <span className="bk-kicker"><i /> CONSEIL & ACQUISITION · MAROC</span>
          <h1>Votre croissance mérite un <em>système.</em></h1>
          <p>Nous aidons les entreprises ambitieuses à transformer leur marketing en un moteur d’acquisition clair, mesurable et durable.</p>
          <div className="bk-actions"><button className="bk-button" onClick={goToBooking}>Réserver mon diagnostic <span>↗</span></button><a className="bk-text-link" href="#methode">Découvrir notre approche</a></div>
          <div className="bk-proof"><span>30 min</span><span>Diagnostic stratégique offert</span><span className="bk-proof__dot">·</span><span>Sans engagement</span></div>
        </div>
        <div className="bk-hero__visual" aria-label="Illustration du système d'acquisition Digilak">
          <div className="bk-orbit bk-orbit--one" /><div className="bk-orbit bk-orbit--two" />
          <div className="bk-visual-card bk-visual-card--main"><span className="bk-card-label">DIGILAK / GROWTH SYSTEM</span><div className="bk-visual-mark">D<span>.</span></div><strong>Stratégie → Acquisition → Croissance</strong><div className="bk-visual-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div><small>UN SYSTÈME. DES ACTIONS. DES RÉSULTATS.</small></div>
          <div className="bk-float bk-float--top"><span>01</span> Positionnement</div><div className="bk-float bk-float--bottom"><span>02</span> Acquisition qualifiée</div>
        </div>
      </div>
      <div className="bk-hero__bottom bk-container"><span>MOHAMMEDIA · PARTOUT AU MAROC</span><span>FAITES DE VOTRE MARKETING UN ACTIF.</span></div>
    </section>

    <section className="bk-strip"><div className="bk-container bk-strip__inner"><span>STRATÉGIE</span><b>✳</b><span>CRÉATION</span><b>✳</b><span>ACQUISITION</span><b>✳</b><span>TECHNOLOGIE</span><b>✳</b><span>PERFORMANCE</span></div></section>

    <section className="bk-section bk-problem" id="methode"><div className="bk-container"><div className="bk-section-head"><span className="bk-kicker bk-kicker--dark">LE VRAI PROBLÈME</span><h2>Plus d’actions ne veut pas dire <em>plus de croissance.</em></h2><p>Quand l’offre, le message, les campagnes et le suivi commercial ne travaillent pas ensemble, les opportunités se perdent.</p></div>
      <div className="bk-problem-grid"><article><span>01 / VISIBILITÉ</span><h3>On vous voit, mais on ne vous choisit pas.</h3><p>Votre différence n’est pas assez claire pour convaincre les bons clients.</p></article><article><span>02 / ACQUISITION</span><h3>Vous investissez sans vraie méthode.</h3><p>Les campagnes génèrent des clics, mais pas assez de demandes qualifiées.</p></article><article><span>03 / CONVERSION</span><h3>Les prospects n’avancent pas.</h3><p>Le parcours, la relance et le suivi ne transforment pas l’intérêt en opportunités.</p></article></div>
    </div></section>

    <section className="bk-section bk-dark"><div className="bk-container bk-system"><div><span className="bk-kicker">NOTRE APPROCHE</span><h2>Construire le système avant d’accélérer les <em>résultats.</em></h2><p>Digilak relie les leviers essentiels de votre développement commercial dans une seule démarche cohérente.</p><button className="bk-button bk-button--light" onClick={goToBooking}>Parler de mon projet <span>↗</span></button></div><div className="bk-system-list"><article><span>01</span><div><h3>Clarifier</h3><p>Positionnement, cible, offre et proposition de valeur.</p></div><b>↗</b></article><article><span>02</span><div><h3>Créer</h3><p>Messages, contenus, vidéos et pages qui convertissent.</p></div><b>↗</b></article><article><span>03</span><div><h3>Acquérir</h3><p>Campagnes et canaux adaptés à vos objectifs.</p></div><b>↗</b></article><article><span>04</span><div><h3>Optimiser</h3><p>Mesure, suivi commercial et amélioration continue.</p></div><b>↗</b></article></div></div></section>

    <section className="bk-section bk-services"><div className="bk-container"><div className="bk-section-head"><span className="bk-kicker bk-kicker--dark">CE QUE NOUS ACTIVONS</span><h2>Les bons leviers. <em>Dans le bon ordre.</em></h2></div><div className="bk-service-grid"><article><span>01</span><h3>Stratégie & branding</h3><p>Une marque claire, une offre compréhensible et une différence visible.</p></article><article><span>02</span><h3>Contenu & création</h3><p>Des vidéos et créations publicitaires pensées pour retenir l’attention et convaincre.</p></article><article><span>03</span><h3>Publicité digitale</h3><p>Meta Ads et acquisition multicanale pilotées par les objectifs business.</p></article><article><span>04</span><h3>Web & conversion</h3><p>Landing pages, sites et parcours qui facilitent la prise de décision.</p></article><article><span>05</span><h3>CRM & automatisation</h3><p>Organisation des prospects, relances et outils pour mieux suivre les opportunités.</p></article><article><span>06</span><h3>Analyse & optimisation</h3><p>Des indicateurs utiles pour comprendre, arbitrer et progresser.</p></article></div></div></section>

    <section className="bk-booking" id="booking"><div className="bk-container bk-booking__layout"><div className="bk-booking__intro"><span className="bk-kicker">VOTRE PROCHAINE ÉTAPE</span><h2>Parlons de votre <em>croissance.</em></h2><p>Réservez votre diagnostic stratégique gratuit de 30 minutes. Nous faisons le point sur votre situation et identifions les leviers prioritaires.</p><ul><li><b>✓</b> Échange confidentiel et sans engagement</li><li><b>✓</b> Analyse de vos objectifs et blocages</li><li><b>✓</b> Premières pistes d’action concrètes</li></ul><div className="bk-contact-card"><span>UNE QUESTION AVANT DE RÉSERVER ?</span><a href="https://wa.me/212665939438" target="_blank" rel="noreferrer">WhatsApp · +212 665 939 438 ↗</a><a href="mailto:digilakagency@gmail.com">digilakagency@gmail.com</a></div></div>
      <div className="bk-form-card"><div className="bk-form-top"><div><span>DIAGNOSTIC GRATUIT · 30 MIN</span><h3>{status === "success" ? "Demande envoyée" : "Réserver un échange"}</h3></div><div className="bk-step-count">{status === "success" ? "✓" : `0${step} / 02`}</div></div>
        {status === "success" ? <div className="bk-success"><div>✓</div><h3>Merci, votre demande est bien envoyée.</h3><p>Nous vous contacterons pour confirmer le créneau souhaité. Votre rendez-vous n’est pas confirmé tant que Digilak ne vous a pas répondu.</p><button className="bk-button" onClick={() => { setForm(initial); setStep(1); setStatus("idle"); }}>Nouvelle demande</button></div> :
        <form onSubmit={submit}>
          <div className="bk-progress"><i className={step === 1 ? "is-active" : "is-done"} /><i className={step === 2 ? "is-active" : ""} /></div>
          {step === 1 ? <div className="bk-form-fields"><label>Quel est votre objectif principal ?<select value={form.need} onChange={e => update("need", e.target.value)}>{needs.map(item => <option key={item}>{item}</option>)}</select></label><label>Quel budget marketing mensuel envisagez-vous ?<select value={form.budget} onChange={e => update("budget", e.target.value)}>{budgets.map(item => <option key={item}>{item}</option>)}</select></label><div className="bk-field-row"><label>Date souhaitée<input type="date" required value={form.date} onChange={e => update("date", e.target.value)} /></label><label>Heure souhaitée<select value={form.time} onChange={e => update("time", e.target.value)}>{times.map(item => <option key={item}>{item}</option>)}</select></label></div><p className="bk-hint">Heure du Maroc (UTC+1). Le créneau sera confirmé par notre équipe.</p><button type="button" className="bk-button bk-button--full" disabled={!form.date} onClick={() => setStep(2)}>Continuer <span>→</span></button></div> :
          <div className="bk-form-fields"><div className="bk-field-row"><label>Nom complet<input required maxLength={100} autoComplete="name" placeholder="Votre nom" value={form.name} onChange={e => update("name", e.target.value)} /></label><label>Téléphone / WhatsApp<input autoComplete="tel" placeholder="+212 ..." value={form.phone} onChange={e => update("phone", e.target.value)} /></label></div><label>Email professionnel<input type="email" required maxLength={180} autoComplete="email" placeholder="vous@entreprise.ma" value={form.email} onChange={e => update("email", e.target.value)} /></label><label>Quelques mots sur votre projet <textarea rows={3} maxLength={1500} placeholder="Votre activité, votre objectif, votre défi..." value={form.message} onChange={e => update("message", e.target.value)} /></label><label className="bk-consent"><input type="checkbox" checked={form.consent} onChange={e => update("consent", e.target.checked)} required /><span>J’accepte que Digilak utilise ces informations pour répondre à ma demande.</span></label>{status === "error" && <p className="bk-error" role="alert">{error}</p>}<div className="bk-form-actions"><button type="button" className="bk-back" onClick={() => setStep(1)}>← Retour</button><button type="submit" className="bk-button" disabled={status === "loading" || !form.consent}>{status === "loading" ? "Envoi..." : "Envoyer ma demande"} <span>↗</span></button></div></div>}
        </form>}
      </div>
    </div></section>

    <section className="bk-final"><div className="bk-container"><span className="bk-kicker bk-kicker--dark">DIGILAK · CONSTRUISONS VOTRE CROISSANCE</span><h2>Prêt à passer de l’intention à <em>l’action ?</em></h2><button className="bk-button" onClick={goToBooking}>Réserver mon diagnostic <span>↗</span></button></div></section>
    <footer className="bk-footer"><div className="bk-container bk-footer__inner"><Link href="/" className="bk-footer__logo">DIGILAK<span>.</span></Link><p>Construisons votre croissance.</p><div><a href="mailto:digilakagency@gmail.com">digilakagency@gmail.com</a><a href="https://wa.me/212665939438" target="_blank" rel="noreferrer">+212 665 939 438</a><span>Mohammedia · Maroc</span></div><small>© {new Date().getFullYear()} DIGILAK. Tous droits réservés.</small></div></footer>
  </main>;
}
