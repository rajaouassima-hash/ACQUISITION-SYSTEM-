import { NextResponse } from "next/server";

const clean = (value: unknown, maxLength = 1500) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const validEmail = (value: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
const allowedTimes = new Set(["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"]);

function isIsoDate(value: string) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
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

  // Quietly accept honeypot submissions without storing spam.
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
  const phoneDigits = phone.replace(/\\D/g, "");
  if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    return NextResponse.json({ error: "Veuillez saisir un numéro de téléphone valide." }, { status: 400 });
  }

  const moroccoToday = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Casablanca",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());

  if (!isIsoDate(appointmentDate) || appointmentDate < moroccoToday || !allowedTimes.has(appointmentTime)) {
    return NextResponse.json({ error: "Veuillez choisir une date et un créneau valides." }, { status: 400 });
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const apiKey = process.env.GOOGLE_SCRIPT_API_KEY;

  if (!scriptUrl || !scriptUrl.endsWith("/exec") || !apiKey) {
    return NextResponse.json(
      { error: "La connexion Google Sheets n’est pas encore configurée. Contactez-nous sur WhatsApp au +212665939438." },
      { status: 503 }
    );
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);

    let googleResponse: Response;
    try {
      googleResponse = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          apiKey,
          name,
          email,
          phone,
          company,
          sector,
          city,
          timeline,
          appointmentDate,
          appointmentTime,
          timezone: clean(body.timezone, 60) || "Africa/Casablanca",
          need,
          budget,
          message,
          consent,
          requestType: clean(body.requestType, 60) || "diagnostic",
          source: "Acquisition System Website"
        }),
        cache: "no-store",
        redirect: "follow",
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!googleResponse.ok) {
      throw new Error("Google Apps Script returned HTTP " + googleResponse.status);
    }

    const result: unknown = await googleResponse.json();
    if (!result || typeof result !== "object" || !("success" in result) || result.success !== true) {
      const messageFromGoogle =
        result && typeof result === "object" && "message" in result
          ? clean(result.message, 300)
          : "";
      console.error("Google Sheets rejected booking:", messageFromGoogle);
      return NextResponse.json(
        { error: messageFromGoogle || "Google Sheets n’a pas confirmé l’enregistrement." },
        { status: 502 }
      );
    }

    const bookingId =
      "bookingId" in result && typeof result.bookingId === "string"
        ? result.bookingId
        : undefined;

    return NextResponse.json({
      success: true,
      message: "Votre demande a bien été enregistrée.",
      bookingId
    });
  } catch (error) {
    console.error("Google Sheets booking error:", error);
    return NextResponse.json(
      { error: "Impossible d’enregistrer votre demande pour le moment. Réessayez ou contactez-nous sur WhatsApp." },
      { status: 502 }
    );
  }
}
