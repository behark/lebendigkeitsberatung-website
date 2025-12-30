import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Birgit Kabashi - Lebendigkeitsberatung",
  description: "Datenschutzerklärung gemäß DSGVO",
};

export default function DatenschutzPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl text-chocolate mb-8">
          Datenschutzerklärung
        </h1>
        <div className="w-16 h-px bg-rose mb-10" />

        <div className="prose prose-lg max-w-none text-chocolate-light">
          <p className="text-sm text-chocolate-light mb-8">
            Stand: {new Date().toLocaleDateString("de-AT", { month: "long", year: "numeric" })}
          </p>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            1. Verantwortlicher
          </h2>
          <p>
            Birgit Kabashi<br />
            Heindlmühlstraße 71<br />
            4554 Oberschlierbach<br />
            Österreich<br />
            E-Mail: <a href="mailto:kabashi.birgit@gmx.at" className="text-rose hover:text-rose-dark">kabashi.birgit@gmx.at</a><br />
            Telefon: <a href="tel:+4306645470024" className="text-rose hover:text-rose-dark">0664 547 0024</a>
          </p>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            2. Übersicht der Verarbeitungen
          </h2>
          <p>
            Die nachfolgende Übersicht fasst die Arten der verarbeiteten Daten 
            und die Zwecke ihrer Verarbeitung zusammen und verweist auf die 
            betroffenen Personen.
          </p>
          <h3 className="font-serif text-xl text-chocolate mt-6 mb-3">
            Arten der verarbeiteten Daten
          </h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Bestandsdaten (z.B. Namen, Adressen)</li>
            <li>Kontaktdaten (z.B. E-Mail, Telefonnummern)</li>
            <li>Inhaltsdaten (z.B. Eingaben in Kontaktformularen)</li>
            <li>Nutzungsdaten (z.B. besuchte Webseiten, Zugriffszeiten)</li>
            <li>Meta-/Kommunikationsdaten (z.B. Geräte-Informationen, IP-Adressen)</li>
          </ul>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            3. Rechtsgrundlagen
          </h2>
          <p>
            Im Folgenden erhalten Sie eine Übersicht der Rechtsgrundlagen der 
            DSGVO, auf deren Basis wir personenbezogene Daten verarbeiten:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Einwilligung (Art. 6 Abs. 1 S. 1 lit. a DSGVO)</strong> - Die betroffene Person hat ihre Einwilligung in die Verarbeitung gegeben.</li>
            <li><strong>Vertragserfüllung (Art. 6 Abs. 1 S. 1 lit. b DSGVO)</strong> - Die Verarbeitung ist für die Erfüllung eines Vertrags erforderlich.</li>
            <li><strong>Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f DSGVO)</strong> - Die Verarbeitung ist zur Wahrung unserer berechtigten Interessen erforderlich.</li>
          </ul>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            4. Kontaktformular
          </h2>
          <p>
            Wenn Sie uns über das Kontaktformular kontaktieren, werden Ihre 
            Angaben zur Bearbeitung der Kontaktanfrage und deren Abwicklung 
            verarbeitet. Die Daten werden nach Abschluss der Bearbeitung und 
            Ablauf gesetzlicher Aufbewahrungsfristen gelöscht.
          </p>
          <p>
            <strong>Rechtsgrundlage:</strong> Vertragserfüllung und vorvertragliche 
            Anfragen (Art. 6 Abs. 1 S. 1 lit. b DSGVO), Berechtigte Interessen 
            (Art. 6 Abs. 1 S. 1 lit. f DSGVO).
          </p>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            5. Hosting
          </h2>
          <p>
            Diese Website wird bei einem externen Dienstleister gehostet. Die 
            personenbezogenen Daten, die auf dieser Website erfasst werden, 
            werden auf den Servern des Hosters gespeichert.
          </p>
          <p>
            Der Einsatz des Hosters erfolgt zum Zwecke der Vertragserfüllung 
            gegenüber unseren potenziellen und bestehenden Kunden und im 
            Interesse einer sicheren, schnellen und effizienten Bereitstellung 
            unseres Online-Angebots.
          </p>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            6. Ihre Rechte
          </h2>
          <p>Sie haben folgende Rechte:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Sie haben das Recht, Auskunft über Ihre verarbeiteten Daten zu erhalten.</li>
            <li><strong>Berichtigungsrecht (Art. 16 DSGVO):</strong> Sie haben das Recht, unrichtige Daten berichtigen zu lassen.</li>
            <li><strong>Löschungsrecht (Art. 17 DSGVO):</strong> Sie haben das Recht, die Löschung Ihrer Daten zu verlangen.</li>
            <li><strong>Einschränkungsrecht (Art. 18 DSGVO):</strong> Sie haben das Recht, die Einschränkung der Verarbeitung zu verlangen.</li>
            <li><strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Sie haben das Recht, der Verarbeitung zu widersprechen.</li>
            <li><strong>Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie haben das Recht, Ihre Daten in einem übertragbaren Format zu erhalten.</li>
            <li><strong>Beschwerderecht:</strong> Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren.</li>
          </ul>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            7. Aufsichtsbehörde
          </h2>
          <p>
            Österreichische Datenschutzbehörde<br />
            Barichgasse 40-42<br />
            1030 Wien<br />
            Telefon: +43 1 52 152-0<br />
            E-Mail: dsb@dsb.gv.at<br />
            Website: <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" className="text-rose hover:text-rose-dark">www.dsb.gv.at</a>
          </p>

          <h2 className="font-serif text-2xl text-chocolate mt-8 mb-4">
            8. Änderungen dieser Datenschutzerklärung
          </h2>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit 
            sie stets den aktuellen rechtlichen Anforderungen entspricht oder 
            um Änderungen unserer Leistungen umzusetzen.
          </p>
        </div>
      </div>
    </div>
  );
}
