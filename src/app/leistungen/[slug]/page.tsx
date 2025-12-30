import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Euro, CheckCircle } from "lucide-react";

const services = {
  zirbeldruesenbehandlung: {
    title: "Zirbeldrüsenbehandlung & Reinigung",
    subtitle: "Aktiviere dein drittes Auge",
    description:
      "Die Zirbeldrüse, auch als drittes Auge bekannt, ist ein wichtiges Zentrum für Intuition, Klarheit und spirituelle Verbindung. Durch gezielte energetische Arbeit kann die Zirbeldrüse von Verkalkungen und Blockaden befreit werden.",
    benefits: [
      "Verbesserter Schlaf und tiefere Erholung",
      "Gesteigerte Intuition und innere Klarheit",
      "Erhöhte Melatonin-Produktion",
      "Bessere Verbindung zum höheren Selbst",
      "Unterstützung bei Migräne und Kopfschmerzen",
    ],
    duration: "60-90 Minuten",
    price: "Auf Anfrage",
    process:
      "Die Behandlung erfolgt im Liegen in einer entspannten Atmosphäre. Durch sanfte Berührung und energetische Techniken wird die Zirbeldrüse aktiviert und gereinigt.",
  },
  "lemurianische-kristalle": {
    title: "Lemurianische Kristalle",
    subtitle: "Uraltes Wissen für die Heilung",
    description:
      "Lemurianische Kristalle tragen die Weisheit einer vergangenen Hochkultur in sich. Diese besonderen Quarzkristalle unterstützen die energetische Transformation und Heilung auf tiefer Ebene.",
    benefits: [
      "Tiefgreifende energetische Reinigung",
      "Zugang zu altem Heilwissen",
      "Unterstützung bei spiritueller Entwicklung",
      "Harmonisierung der Chakren",
      "Lösung alter Muster und Blockaden",
    ],
    duration: "60 Minuten",
    price: "Auf Anfrage",
    process:
      "Die Kristalle werden gezielt auf und um den Körper platziert, um ihre heilende Schwingung zu übertragen. Jede Sitzung ist individuell auf deine Bedürfnisse abgestimmt.",
  },
  "craniosacrale-koerperarbeit": {
    title: "Integrative Craniosacrale Körperarbeit",
    subtitle: "Sanfte Berührung, tiefe Wirkung",
    description:
      "Die Craniosacrale Körperarbeit ist eine sanfte manuelle Behandlungsmethode, die das craniosacrale System - bestehend aus Schädel, Wirbelsäule und Kreuzbein - harmonisiert und das Nervensystem beruhigt.",
    benefits: [
      "Tiefe Entspannung und Stressabbau",
      "Lösung von Verspannungen und Blockaden",
      "Harmonisierung des Nervensystems",
      "Unterstützung bei chronischen Schmerzen",
      "Förderung der Selbstheilungskräfte",
    ],
    duration: "60-90 Minuten",
    price: "Auf Anfrage",
    process:
      "Mit sehr sanften, kaum spürbaren Berührungen an Kopf, Wirbelsäule und Becken werden Spannungen gelöst und der natürliche Rhythmus des Körpers wiederhergestellt.",
  },
  wirbelsaeulenaufrichtung: {
    title: "Energetische Wirbelsäulenaufrichtung",
    subtitle: "Aufrichtung auf allen Ebenen",
    description:
      "Die energetische Wirbelsäulenaufrichtung ist eine kraftvolle Methode, um körperliche und seelische Fehlstellungen zu korrigieren. Sie wirkt auf allen Ebenen - körperlich, emotional und spirituell.",
    benefits: [
      "Korrektur von Beckenschiefstand",
      "Ausgleich von Beinlängendifferenzen",
      "Aufrichtung der Wirbelsäule",
      "Lösung emotionaler Blockaden",
      "Mehr Stabilität und Balance im Leben",
    ],
    duration: "45-60 Minuten",
    price: "Auf Anfrage",
    process:
      "Ohne körperliche Manipulation wird durch reine Energiearbeit eine Aufrichtung der Wirbelsäule angeregt. Die Wirkung ist oft sofort sicht- und spürbar.",
  },
  "access-bars-facelift": {
    title: "Access Bars & Access Facelift",
    subtitle: "Leichtigkeit für Körper und Geist",
    description:
      "Access Bars® ist eine sanfte Behandlungsmethode, bei der 32 Punkte am Kopf berührt werden. Der Access Energetic Facelift™ ist eine wunderbare Verjüngungsmethode für Gesicht und Körper.",
    benefits: [
      "Auflösung einschränkender Gedankenmuster",
      "Tiefe Entspannung und Stressabbau",
      "Natürliche Verjüngung und Straffung",
      "Mehr Leichtigkeit im Alltag",
      "Verbessertes Hautbild",
    ],
    duration: "60-90 Minuten",
    price: "Auf Anfrage",
    process:
      "Bei den Access Bars werden 32 Punkte am Kopf sanft berührt. Beim Facelift werden Gesicht, Nacken und Dekolleté mit speziellen energetischen Techniken behandelt.",
  },
  klopfakupressur: {
    title: "Klopfakupressur (EFT)",
    subtitle: "Klopfen für emotionale Freiheit",
    description:
      "Die Klopfakupressur, auch EFT (Emotional Freedom Techniques) genannt, ist eine effektive Methode zur Auflösung emotionaler Blockaden. Durch sanftes Klopfen auf Meridianpunkte werden Stress und negative Emotionen gelöst.",
    benefits: [
      "Schneller Stressabbau",
      "Auflösung von Ängsten und Phobien",
      "Verarbeitung traumatischer Erlebnisse",
      "Linderung körperlicher Beschwerden",
      "Erlernbar zur Selbstanwendung",
    ],
    duration: "60 Minuten",
    price: "Auf Anfrage",
    process:
      "Während du an ein belastendes Thema denkst, werden bestimmte Punkte im Gesicht und am Oberkörper sanft beklopft. Diese Technik kann auch für die Selbstanwendung erlernt werden.",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug as keyof typeof services];

  if (!service) {
    return {
      title: "Leistung nicht gefunden",
    };
  }

  return {
    title: `${service.title} | Birgit Kabashi - Lebendigkeitsberatung`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services[slug as keyof typeof services];

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        <Link
          href="/#leistungen"
          className="inline-flex items-center gap-2 text-rose hover:text-rose-dark transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Zurück zur Übersicht</span>
        </Link>

        <div className="max-w-4xl">
          <p className="text-rose-dark text-lg mb-3 tracking-wider">
            {service.subtitle}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-chocolate mb-6">
            {service.title}
          </h1>
          <div className="w-16 h-px bg-rose mb-8" />

          <p className="text-lg text-chocolate-light leading-relaxed mb-10">
            {service.description}
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-cream rounded-xl p-8">
              <h2 className="font-serif text-2xl text-chocolate mb-6">
                Vorteile
              </h2>
              <ul className="space-y-3">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-rose shrink-0 mt-0.5" />
                    <span className="text-chocolate-light">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-rose-light/20 rounded-xl p-8">
                <h2 className="font-serif text-2xl text-chocolate mb-4">
                  Ablauf
                </h2>
                <p className="text-chocolate-light leading-relaxed">
                  {service.process}
                </p>
              </div>

              <div className="bg-background border border-rose-light/30 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-rose" />
                  <div>
                    <p className="text-sm text-chocolate-light">Dauer</p>
                    <p className="font-medium text-chocolate">{service.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Euro className="w-5 h-5 text-rose" />
                  <div>
                    <p className="text-sm text-chocolate-light">Preis</p>
                    <p className="font-medium text-chocolate">{service.price}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-rose/10 rounded-xl p-8 text-center">
            <h3 className="font-serif text-2xl text-chocolate mb-4">
              Interesse geweckt?
            </h3>
            <p className="text-chocolate-light mb-6 max-w-xl mx-auto">
              Ich freue mich darauf, dich auf deinem Weg zu mehr Wohlbefinden 
              zu begleiten. Kontaktiere mich für ein unverbindliches Gespräch.
            </p>
            <Link href="/#kontakt" className="btn-primary">
              Jetzt Termin vereinbaren
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
