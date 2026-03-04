import Link from "next/link";

export default function HomePage() {
  return (
    <section className="card">
      <h1>Online-Mitgliedsantrag Frankenwaldverein</h1>
      <p>Digitales, DSGVO-orientiertes Antragsverfahren mit Stripe-Abwicklung für wiederkehrende Jahresbeiträge.</p>
      <Link href="/antrag">Jetzt Mitglied werden</Link>
    </section>
  );
}
