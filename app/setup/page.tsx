export default function SetupPage() {
  return (
    <section className="card">
      <h1>Setup, Stripe & DSGVO-Hinweise</h1>
      <ol>
        <li>In Stripe je Mitgliedsart ein Produkt + jährlich wiederkehrenden Preis anlegen.</li>
        <li>Preis-IDs in <code>.env</code> eintragen (EINZEL/FAMILIE/ERMAESSIGT).</li>
        <li>Checkout auf Subscription stellen und Apple Pay / Google Pay via Karte aktivieren.</li>
        <li>PayPal in Stripe aktivieren (falls im Konto/Region verfügbar).</li>
        <li>Webhook auf <code>/api/webhooks/stripe</code> setzen (Events: checkout.session.completed, invoice.payment_failed, customer.subscription.deleted).</li>
        <li>SMTP und Admin-Zugangsdaten konfigurieren.</li>
      </ol>

      <h2>DSGVO</h2>
      <ul>
        <li>Datenminimierung: nur notwendige Antragsdaten speichern.</li>
        <li>Retention: unvollständige Anträge nach X Tagen löschen (Script <code>npm run retention</code>).</li>
        <li>Einwilligungen mit Timestamp, optional IP, Policy-Version protokollieren.</li>
        <li>Auftragsverarbeitung mit Stripe/SMTP-Anbieter vertraglich absichern.</li>
      </ul>

      <h2 id="satzung">Satzung</h2>
      <p>Bitte hier den Link zur jeweils aktuellen Vereinssatzung einpflegen.</p>
    </section>
  );
}
