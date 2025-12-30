"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail } from "lucide-react";

const navItems = [
  { href: "/", label: "Startseite" },
  { href: "#leistungen", label: "Leistungen" },
  { href: "#termin", label: "Termin buchen" },
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#erfahrungen", label: "Erfahrungen" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-rose-light/30">
      <div className="container">
        <div className="hidden md:flex items-center justify-center gap-6 py-2 text-sm text-chocolate-light border-b border-rose-light/30">
          <a href="tel:+4306645470024" className="flex items-center gap-2 hover:text-rose transition-colors">
            <Phone size={14} />
            <span>0664 547 0024</span>
          </a>
          <a href="mailto:kabashi.birgit@gmx.at" className="flex items-center gap-2 hover:text-rose transition-colors">
            <Mail size={14} />
            <span>kabashi.birgit@gmx.at</span>
          </a>
        </div>
        
        <nav className="flex items-center justify-between py-4">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl text-chocolate italic">
              Birgit Kabashi
            </span>
            <span className="text-xs md:text-sm text-rose-dark tracking-wider">
              Lebendigkeitsberatung
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-chocolate hover:text-rose transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
            <Link href="#termin" className="btn-primary">
              Termin buchen
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-chocolate"
            aria-label="Menü öffnen"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-t border-rose-light/30"
          >
            <div className="container py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-chocolate hover:text-rose transition-colors py-2 text-lg"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-rose-light/30 flex flex-col gap-3">
                <a href="tel:+4306645470024" className="flex items-center gap-2 text-chocolate-light">
                  <Phone size={16} />
                  <span>0664 547 0024</span>
                </a>
                <a href="mailto:kabashi.birgit@gmx.at" className="flex items-center gap-2 text-chocolate-light">
                  <Mail size={16} />
                  <span>kabashi.birgit@gmx.at</span>
                </a>
              </div>
              <Link href="#termin" className="btn-primary text-center mt-2">
                Termin buchen
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
