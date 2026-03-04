"use client";

import { useState } from "react";

type Result = { ok: boolean; applicationId?: string; error?: string };

export default function AntragPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setResult(null);

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      street: String(formData.get("street") || ""),
      postalCode: String(formData.get("postalCode") || ""),
      city: String(formData.get("city") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      birthDate: String(formData.get("birthDate") || ""),
      membershipType: String(formData.get("membershipType") || "EINZEL"),
      startDate: String(formData.get("startDate") || ""),
      paymentMethod: String(formData.get("paymentMethod") || "SEPA"),
      privacyAccepted: Boolean(formData.get("privacyAccepted")),
      contactConsent: Boolean(formData.get("contactConsent"))
    };

    const res = await fetch("/api/application", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setResult({ ok: false, error: data.error || "Fehler beim Speichern" });
      return;
    }

    if (payload.paymentMethod === "ONLINE") {
      const cRes = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicationId: data.applicationId })
      });
      const cData = await cRes.json();
      if (cData.url) {
        window.location.href = cData.url;
        return;
      }
    }

    setResult({ ok: true, applicationId: data.applicationId });
  }

  return (
    <section className="card">
      <h1>Mitgliedschaftsanmeldung</h1>
      <p>
        Bitte füllen Sie den Antrag vollständig aus. Pflichtfelder sind markiert. Die Datenschutzerklärung und Satzung können unten eingesehen werden.
      </p>
      <form action={onSubmit} className="grid">
        <div className="grid grid-2">
          <div><label htmlFor="fullName">Vor- und Nachname *</label><input id="fullName" name="fullName" required /></div>
          <div><label htmlFor="email">E-Mail *</label><input id="email" type="email" name="email" required /></div>
          <div><label htmlFor="street">Straße & Hausnummer *</label><input id="street" name="street" required /></div>
          <div><label htmlFor="postalCode">PLZ *</label><input id="postalCode" name="postalCode" pattern="\d{5}" required /></div>
          <div><label htmlFor="city">Ort *</label><input id="city" name="city" required /></div>
          <div><label htmlFor="phone">Telefon (optional)</label><input id="phone" name="phone" /></div>
          <div><label htmlFor="birthDate">Geburtsdatum (optional)</label><input id="birthDate" type="date" name="birthDate" /></div>
          <div><label htmlFor="startDate">Startdatum *</label><input id="startDate" type="date" name="startDate" required /></div>
          <div><label htmlFor="membershipType">Mitgliedsart *</label><select id="membershipType" name="membershipType" required><option value="EINZEL">Einzel</option><option value="FAMILIE">Familie</option><option value="ERMAESSIGT">Ermäßigt</option></select></div>
          <div><label htmlFor="paymentMethod">Zahlungsart *</label><select id="paymentMethod" name="paymentMethod"><option value="SEPA">SEPA / Lastschrift</option><option value="ONLINE">Online-Zahlung (Stripe Checkout)</option></select></div>
        </div>

        <label><input type="checkbox" name="privacyAccepted" required style={{ width: "auto", marginRight: 8 }} /> Ich habe die Datenschutzerklärung gelesen und akzeptiert.</label>
        <label><input type="checkbox" name="contactConsent" style={{ width: "auto", marginRight: 8 }} /> Ich willige in eine Kontaktaufnahme per E-Mail/Telefon ein (optional).</label>

        <small>
          <a href="/api/privacy" target="_blank">Datenschutzerklärung</a> · <a href="/setup#satzung">Satzung</a>
        </small>
        <button disabled={loading}>{loading ? "Wird gesendet..." : "Antrag absenden"}</button>
      </form>
      {result && <p role="status">{result.ok ? `Antrag gespeichert. ID: ${result.applicationId}` : result.error}</p>}
    </section>
  );
}
