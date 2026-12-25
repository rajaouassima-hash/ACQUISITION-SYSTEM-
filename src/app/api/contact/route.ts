import { NextResponse } from "next/server";

const clean = (value: unknown, maxLength = 1500) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = clean(body?.name, 100);
    const email = clean(body?.email, 180);
    const phone = clean(body?.phone, 30);
    const need = clean(body?.need, 160);
    const budget = clean(body?.budget, 80);
    const message = clean(body?.message, 2500);
    const consent = body?.consent === true;

    if (!name || !email || !phone || !need || !consent) {
      return NextResponse.json({ error: "Veuillez compléter les champs obligatoires." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Veuillez saisir une adresse email valide." }, { status: 400 });
    }
    if (phone.replace(/\D/g, "").length < 8) {
      return NextResponse.json({ error: "Veuillez saisir un numéro de téléphone valide." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.LEADS_EMAIL || "digilakagency@gmail.com";
    if (!apiKey) {
      return NextResponse.json({ error: "Le formulaire n’est pas encore configuré. Contactez notre équipe sur WhatsApp au +212665939438." }, { status: 503 });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "ACQUISITION SYSTEM <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: "Nouvelle demande de diagnostic ACQUISITION SYSTEM — " + name,
        text: "Nom: " + name + "\nEmail: " + email + "\nTéléphone: " + phone +
          "\nObjectif: " + need + "\nBudget: " + (budget || "Non précisé") + "\n\n" + message
      })
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Impossible d’envoyer votre demande. Réessayez ou contactez-nous sur WhatsApp." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Requête invalide. Veuillez réessayer." }, { status: 400 });
  }
}
