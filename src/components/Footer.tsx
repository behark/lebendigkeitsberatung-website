"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-chocolate text-white/80">
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-2xl text-white italic">
                Birgit Kabashi
              </span>
              <span className="block text-sm text-rose-light tracking-wider">
                Lebendigkeitsberatung
              </span>
            </Link>
            <p className="text-white/70 max-w-md leading-relaxed">
              Energetische Gesundheitspraxis für Mensch &amp; Tier. Ganzheitliche 
              Behandlungen für mehr Lebendigkeit, Gesundheit und inneres 
              Gleichgewicht.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Leistungen</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/leistungen/zirbeldruesenbehandlung" className="hover:text-rose-light transition-colors">
                  Zirbeldrüsenbehandlung
                </Link>
              </li>
              <li>
                <Link href="/leistungen/lemurianische-kristalle" className="hover:text-rose-light transition-colors">
                  Lemurianische Kristalle
                </Link>
              </li>
              <li>
                <Link href="/leistungen/craniosacrale-koerperarbeit" className="hover:text-rose-light transition-colors">
                  Craniosacrale Körperarbeit
                </Link>
              </li>
              <li>
                <Link href="/leistungen/wirbelsaeulenaufrichtung" className="hover:text-rose-light transition-colors">
                  Wirbelsäulenaufrichtung
                </Link>
              </li>
              <li>
                <Link href="/leistungen/access-bars-facelift" className="hover:text-rose-light transition-colors">
                  Access Bars &amp; Facelift
                </Link>
              </li>
              <li>
                <Link href="/leistungen/klopfakupressur" className="hover:text-rose-light transition-colors">
                  Klopfakupressur
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Kontakt</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+4306645470024" className="flex items-center gap-2 hover:text-rose-light transition-colors">
                  <Phone size={16} />
                  <span>0664 547 0024</span>
                </a>
              </li>
              <li>
                <a href="mailto:kabashi.birgit@gmx.at" className="flex items-center gap-2 hover:text-rose-light transition-colors">
                  <Mail size={16} />
                  <span>kabashi.birgit@gmx.at</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="shrink-0 mt-1" />
                <span>
                  Heindlmühlstraße 71<br />
                  4554 Oberschlierbach
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>&copy; {currentYear} Birgit Kabashi - Lebendigkeitsberatung. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:text-rose-light transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-rose-light transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
