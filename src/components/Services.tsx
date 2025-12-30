"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Brain, Flower2, Columns3, Hand, Heart } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Zirbeldrüsenbehandlung & Reinigung",
    description:
      "Aktivierung und Reinigung der Zirbeldrüse für mehr Klarheit, besseren Schlaf und erweiterte Intuition.",
    slug: "zirbeldruesenbehandlung",
  },
  {
    icon: Sparkles,
    title: "Lemurianische Kristalle",
    description:
      "Die heilende Wirkung der Lemurianischen Kristalle zur Unterstützung deiner energetischen Transformation.",
    slug: "lemurianische-kristalle",
  },
  {
    icon: Flower2,
    title: "Integrative Craniosacrale Körperarbeit",
    description:
      "Sanfte manuelle Behandlung zur Harmonisierung des Nervensystems und Lösung körperlicher Blockaden.",
    slug: "craniosacrale-koerperarbeit",
  },
  {
    icon: Columns3,
    title: "Energetische Wirbelsäulenaufrichtung",
    description:
      "Aufrichtung der Wirbelsäule auf energetischer Ebene für mehr Balance und Stabilität im Körper.",
    slug: "wirbelsaeulenaufrichtung",
  },
  {
    icon: Hand,
    title: "Access Bars & Access Facelift",
    description:
      "Sanfte Berührungstechniken zur Auflösung einschränkender Gedankenmuster und natürlichen Verjüngung.",
    slug: "access-bars-facelift",
  },
  {
    icon: Heart,
    title: "Klopfakupressur (EFT)",
    description:
      "Effektive Technik zur Auflösung emotionaler Blockaden und Stressabbau durch sanftes Klopfen auf Meridianpunkte.",
    slug: "klopfakupressur",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function Services() {
  return (
    <section id="leistungen" className="py-20 md:py-32 bg-cream">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-rose-dark text-lg mb-3 tracking-wider">
            Folgendes biete ich dir an
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
            Meine Leistungen
          </h2>
          <div className="w-16 h-px bg-rose mx-auto mb-6" />
          <p className="text-chocolate-light max-w-2xl mx-auto">
            Ganzheitliche energetische Behandlungen für Körper, Geist und Seele. 
            Jede Methode ist darauf ausgerichtet, dein natürliches Gleichgewicht wiederherzustellen.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                variants={itemVariants}
                className="group bg-background rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-rose-light/30"
              >
                <div className="w-14 h-14 bg-rose-light/30 rounded-full flex items-center justify-center mb-6 group-hover:bg-rose/20 transition-colors">
                  <Icon className="w-7 h-7 text-rose" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-chocolate mb-3">
                  {service.title}
                </h3>
                <p className="text-chocolate-light mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link
                  href={`/leistungen/${service.slug}`}
                  className="inline-flex items-center text-rose hover:text-rose-dark font-medium transition-colors group/link"
                >
                  Mehr erfahren
                  <svg
                    className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-chocolate-light mb-4">
            Auch Behandlungen für Tiere möglich
          </p>
          <Link href="#kontakt" className="btn-secondary">
            Unverbindlich anfragen
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
