import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, need, budget, message, consent } = body ?? {};
    if (!name || !email || !need || !consent) return NextResponse.json({ error: "Veuillez compléter les champs obligatoires." }, { status: 400 });
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.LEADS_EMAIL || "digilakagency@gmail.com";
    if (!apiKey) return NextResponse.json({ error: "Le formulaire n’est pas encore configuré. Contactez-nous sur WhatsApp au +212665939438." }, { status: 503 });
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.RESEND_FROM || "DIGILAK <onboarding@resend.dev>", to: [to], reply_to: email, subject: `Nouvelle demande de diagnostic — ${name}`, text: `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone || "Non fourni"}\nBesoin: ${need}\nBudget: ${budget || "Non précisé"}\n\n${message || ""}` })
    });
    if (!response.ok) return NextResponse.json({ error: "Impossible d’envoyer votre demande. Réessayez ou contactez-nous sur WhatsApp." }, { status: 502 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Requête invalide. Veuillez réessayer." }, { status: 400 });
  }
}
