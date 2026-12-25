import { NextResponse } from "next/server";

const clean = (value: unknown, maxLength = 1500) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const allowedTimes = new Set(["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"]);

function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > 12_000) {
    return NextResponse.json({ error: "Votre demande est trop volumineuse." }, { status: 413 });
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Format de requête non pris en charge." }, { status: 415 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Le contenu envoyé est invalide." }, { status: 400 });
  }

  // Quietly accept honeypot submissions without sending email.
  if (clean(body.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 180).toLowerCase();
  const phone = clean(body.phone, 30);
  const company = clean(body.company, 120);
  const sector = clean(body.sector, 100);
  const city = clean(body.city, 100);
  const timeline = clean(body.timeline, 60);
  const appointmentDate = clean(body.appointmentDate, 10);
  const appointmentTime = clean(body.appointmentTime, 5);
  const need = clean(body.need, 160);
  const budget = clean(body.budget, 80);
  const message = clean(body.message, 2500);
  const consent = body.consent === true;

  if (!name || !email || !phone || !company || !sector || !city || !need || !consent) {
    return NextResponse.json({ error: "Veuillez compléter les champs obligatoires." }, { status: 400 });
  }
  if (!validEmail(email)) {
    return NextResponse.json({ error: "Veuillez saisir une adresse email valide." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 8 || phone.replace(/\D/g, "").length > 15) {
    return NextResponse.json({ error: "Veuillez saisir un numéro de téléphone valide." }, { status: 400 });
  }
  const moroccoToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  if (!isIsoDate(appointmentDate) || appointmentDate < moroccoToday || !allowedTimes.has(appointmentTime)) {
    return NextResponse.json({ error: "Veuillez choisir une date et un créneau valides." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_EMAIL || "digilakagency@gmail.com";
  if (!apiKey) {
    return NextResponse.json(
      { error: "Le formulaire n’est pas encore configuré. Contactez notre équipe sur WhatsApp au +212665939438." },
      { status: 503 }
    );
  }
  if (!validEmail(to)) {
    return NextResponse.json({ error: "La configuration de réception des demandes est invalide." }, { status: 503 });
  }

  const emailText = [
    "NOUVELLE DEMANDE DE DIAGNOSTIC — ACQUISITION SYSTEM",
    "",
    "ENTREPRISE",
    "Société : " + company,
    "Secteur : " + sector,
    "Ville : " + city,
    "Objectif : " + need,
    "Démarrage : " + (timeline || "Non précisé"),
    "Budget mensuel : " + (budget || "Non précisé"),
    "",
    "CONTACT",
    "Nom : " + name,
    "Email : " + email,
    "Téléphone / WhatsApp : " + phone,
    "",
    "CRÉNEAU DEMANDÉ",
    "Date : " + appointmentDate,
    "Heure : " + appointmentTime + " (Africa/Casablanca)",
    "À confirmer par notre équipe — aucune réservation automatique.",
    "",
    "CONTEXTE",
    message || "Non précisé"
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "ACQUISITION SYSTEM <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: "Nouveau diagnostic B2B — " + company + " — " + name,
        text: emailText
      }),
      signal: AbortSignal.timeout(12_000)
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Impossible d’envoyer votre demande pour le moment. Réessayez ou contactez-nous sur WhatsApp." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Le service d’envoi est momentanément indisponible. Réessayez ou contactez-nous sur WhatsApp." },
      { status: 502 }
    );
  }
}
