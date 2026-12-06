import Layout, { useSEO } from '../components/Layout'

export default function ImpressumPage() {
  useSEO({
    title: 'Impressum',
    description: 'Impressum von Wissn: Angaben gemäß § 5 DDG.',
  })

  return (
    <Layout>
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-10">Impressum</h1>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Angaben gemäß § 5 DDG</h2>
              {/* Name exakt wie Gewerbeanmeldung und D&B (D-U-N-S 317356035) — Apple prüft,
                  ob die Website zum Rechtsträger passt. Nicht kürzen oder umformulieren.
                  Geschäftsanschrift seit der Gewerbeummeldung (Stand 25.11.2026):
                  Köhlerstraße 90. Sie gilt auch unter „Verantwortlich für den Inhalt“;
                  verantwortlich bleibt dort Laurens Samberg. */}
              <p>GbR Samberg, Laurens Jacob und Maurer, Felix<br />Geschäftsbezeichnung: Wissn-AI GbR<br />Köhlerstraße 90<br />01640 Coswig</p>
              <p className="mt-2"><strong>Vertreten durch die Gesellschafter:</strong><br />Laurens Jacob Samberg<br />Felix Maurer</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Kontakt</h2>
              {/* PO-Entscheid 25.11.2026: Sammeladresse statt persönlicher
                  Adresse, als Telefon die Nummer von Felix Maurer (dieselbe wie
                  auf /kontakt). § 5 DDG verlangt neben der E-Mail einen zweiten
                  schnellen Kontaktweg, deshalb die Nummer nicht ersatzlos streichen. */}
              <p>E-Mail: kontakt@wissn-ai.de<br />Telefon: +49 160 90910550</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Umsatzsteuer</h2>
              {/* Pflichtangabe nach § 5 Abs. 1 Nr. 6 DDG, seit die GbR eine USt-IdNr. hat
                  (Bescheid des Bundeszentralamts für Steuern, Dezember 2026). Dieselbe Zeile
                  steht im App-Impressum (assets/legal/impressum.md) – bei Änderung beide. */}
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: DE466845262</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
              <p>Laurens Samberg<br />Köhlerstraße 90<br />01640 Coswig</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Verbraucherstreitbeilegung</h2>
              {/* Die EU-Plattform zur Online-Streitbeilegung (OS-Plattform) wurde zum
                  20. Juli 2025 eingestellt (Verordnung (EU) 2024/3228). Der Link dorthin
                  ist entfallen. Die Informationspflicht nach § 36 VSBG bleibt bestehen:
                  Es muss gesagt werden, ob wir an einem Schlichtungsverfahren teilnehmen. */}
              <p>
                Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
                Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen
                oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-3">Haftung für Links</h2>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben.
                Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
