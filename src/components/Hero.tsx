"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-background to-rose-light/20" />
      
      <motion.div
        className="absolute top-20 right-10 w-64 h-64 bg-rose/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-rose-light/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-rose-dark text-lg md:text-xl mb-4 tracking-wider"
          >
            Energetische Gesundheitspraxis für Mensch &amp; Tier
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl text-chocolate mb-6 italic"
          >
            Lebendigkeitsberatung
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-24 h-px bg-rose mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-chocolate-light max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Du möchtest deine Symptome loswerden oder hast langjährige Beschwerden? 
            Dann hab ich folgendes für dich... Ganzheitliche energetische Behandlungen 
            für dein körperliches und seelisches Wohlbefinden.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="#leistungen" className="btn-primary">
              Meine Leistungen entdecken
            </Link>
            <Link href="#kontakt" className="btn-secondary">
              Jetzt Termin vereinbaren
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 text-center"
          >
            {[
              { number: "10+", label: "Jahre Erfahrung" },
              { number: "6", label: "Behandlungsmethoden" },
              { number: "100%", label: "Ganzheitlicher Ansatz" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 + index * 0.1 }}
                className={`${index === 2 ? "col-span-2 md:col-span-1" : ""}`}
              >
                <p className="font-serif text-3xl md:text-4xl text-rose mb-1">
                  {stat.number}
                </p>
                <p className="text-sm text-chocolate-light">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-rose rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-rose rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
