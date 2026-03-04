# Frankenwaldverein – Online-Mitgliedsantrag

React/Next.js-Webapp für digitale Mitgliedsanträge inkl. DSGVO-Einwilligungen, Stripe-Subscriptions, Admin-Dashboard und Export.

## Features
- Deutsches, responsives Formular (barrierearm) mit Pflicht-/Optionalfeldern.
- DSGVO-Checkboxen, Versionierung von Datenschutzerklärung/Satzung, Consent-Logging (Timestamp/IP optional).
- Serverseitige Validierung (Zod), Speicherung mit Prisma (SQLite lokal, Postgres produktiv möglich).
- PDF-Bestätigung und E-Mail an Antragsteller + Admin.
- Stripe Checkout (Abo jährlich) inkl. Apple Pay/Google Pay über Karte und PayPal via Stripe (wenn verfügbar).
- Webhook-Verarbeitung für `paid`, `failed`, `canceled`.
- Admin-Login, Liste/Suche/CSV-Export, Zahlungsstatus.
- Retention-Skript zum Löschen unvollständiger Anträge.

## Schnellstart
1. `cp .env.example .env`
2. `.env` Werte befüllen
3. `npm install`
4. `npx prisma generate`
5. `npx prisma migrate dev --name init`
6. `npm run dev`

## Stripe Setup (jährliche Beiträge)
1. Produkte in Stripe anlegen: Einzel/Familie/Ermäßigt.
2. Pro Produkt Preis mit **Billing period: yearly** anlegen.
3. Preis-IDs in `.env` setzen (`STRIPE_PRICE_ID_*`).
4. Wallets aktivieren:
   - Apple Pay / Google Pay via Card Payments + Domain Verification
   - PayPal als Zahlungsmethode in Stripe aktivieren (sofern verfügbar)
5. Webhook anlegen:
   - URL: `https://deine-domain/api/webhooks/stripe`
   - Secret in `STRIPE_WEBHOOK_SECRET`
   - Events: `checkout.session.completed`, `invoice.payment_failed`, `customer.subscription.deleted`

## DSGVO-Hinweise (organisatorisch)
- AV-Verträge mit Stripe und SMTP-Anbieter abschließen.
- Datenschutzerklärung im Verein abstimmen und Versionsnummer (`PRIVACY_POLICY_VERSION`) pflegen.
- Satzungslink aktuell halten.
- Retention regelmäßig ausführen (Cron: `npm run retention`).

## ENV-Variablen
Siehe `.env.example`.
