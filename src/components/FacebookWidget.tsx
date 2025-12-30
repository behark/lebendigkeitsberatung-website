"use client";

import { motion } from "framer-motion";
import { Facebook, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function FacebookWidget() {
  return (
    <section className="py-16 bg-cream">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-background rounded-xl p-8 md:p-12 shadow-sm border border-rose-light/30">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-[#1877F2] rounded-full flex items-center justify-center">
                  <Facebook className="w-12 h-12 text-white" />
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-serif text-2xl md:text-3xl text-chocolate mb-3">
                  Folge mir auf Facebook
                </h3>
                <p className="text-chocolate-light mb-6">
                  Bleibe auf dem Laufenden über aktuelle Angebote, Termine und interessante 
                  Beiträge rund um energetische Gesundheit und Wohlbefinden.
                </p>
                <Link
                  href="https://www.facebook.com/birgit.kabashi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1877F2] text-white px-6 py-3 rounded-lg hover:bg-[#166FE5] transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                  Zur Facebook-Seite
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
