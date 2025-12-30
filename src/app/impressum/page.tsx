import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | Birgit Kabashi - Lebendigkeitsberatung",
  description: "Impressum und rechtliche Informationen",
};

export default function ImpressumPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl text-chocolate mb-8">
          Impressum
        </h1>
        <div className="w-16 h-px bg-rose mb-10" />

        <div className="prose prose-lg max-w-none text-chocolate-light">
          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            Informationen gemäß § 5 ECG
          </h2>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Diensteanbieter
          </h3>
          <p>
            Birgit Kabashi<br />
            Lebendigkeitsberatung<br />
            Energetische Gesundheitspraxis für Mensch &amp; Tier
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Kontaktdaten
          </h3>
          <p>
            Heindlmühlstraße 71<br />
            4554 Oberschlierbach<br />
            Österreich
          </p>
          <p>
            Telefon: <a href="tel:+4306645470024" className="text-rose hover:text-rose-dark">0664 547 0024</a><br />
            E-Mail: <a href="mailto:kabashi.birgit@gmx.at" className="text-rose hover:text-rose-dark">kabashi.birgit@gmx.at</a>
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Berufsbezeichnung
          </h3>
          <p>
            Energetikerin (Freies Gewerbe gemäß § 94 GewO)<br />
            Verleihungsstaat: Österreich
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Anwendbare Rechtsvorschriften
          </h3>
          <p>
            Gewerbeordnung: <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" className="text-rose hover:text-rose-dark">www.ris.bka.gv.at</a>
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Aufsichtsbehörde
          </h3>
          <p>
            Bezirkshauptmannschaft Kirchdorf an der Krems
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            EU-Streitschlichtung
          </h3>
          <p>
            Gemäß Verordnung über Online-Streitbeilegung in 
            Verbraucherangelegenheiten (ODR-Verordnung) möchten wir Sie über 
            die Online-Streitbeilegungsplattform (OS-Plattform) informieren.
          </p>
          <p>
            Verbraucher haben die Möglichkeit, Beschwerden an die Online 
            Streitbeilegungsplattform der Europäischen Kommission unter 
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-rose hover:text-rose-dark ml-1">
              https://ec.europa.eu/consumers/odr
            </a> zu richten.
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Haftungsausschluss
          </h3>
          <p>
            Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. 
            Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte 
            kann jedoch keine Gewähr übernommen werden.
          </p>
          <p>
            Die energetischen Behandlungen ersetzen keine ärztliche Diagnose 
            oder Therapie. Sie dienen der Aktivierung der Selbstheilungskräfte 
            und können begleitend eingesetzt werden.
          </p>

          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Urheberrecht
          </h3>
          <p>
            Die durch den Seitenbetreiber erstellten Inhalte und Werke auf 
            diesen Seiten unterliegen dem österreichischen Urheberrecht. Die 
            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der 
            Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der 
            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>
        </div>
      </div>
    </div>
  );
}
