"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Vielen Dank für deine Nachricht! Ich melde mich bald bei dir.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="kontakt" className="py-20 md:py-32 bg-rose-light/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-rose-dark text-lg mb-3 tracking-wider">Kontakt</p>
          <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
            Termin vereinbaren
          </h2>
          <div className="w-16 h-px bg-rose mx-auto mb-6" />
          <p className="text-chocolate-light max-w-2xl mx-auto">
            Ich freue mich auf deine Nachricht und beantworte gerne alle Fragen 
            zu meinen Behandlungen.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-chocolate mb-2 font-medium">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-rose-light/50 rounded-lg focus:outline-none focus:border-rose transition-colors"
                    placeholder="Dein Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-chocolate mb-2 font-medium">
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-rose-light/50 rounded-lg focus:outline-none focus:border-rose transition-colors"
                    placeholder="deine@email.at"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-chocolate mb-2 font-medium">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-rose-light/50 rounded-lg focus:outline-none focus:border-rose transition-colors"
                    placeholder="+43 664 ..."
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-chocolate mb-2 font-medium">
                    Gewünschte Behandlung
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-rose-light/50 rounded-lg focus:outline-none focus:border-rose transition-colors"
                  >
                    <option value="">Bitte auswählen...</option>
                    <option value="zirbeldruese">Zirbeldrüsenbehandlung</option>
                    <option value="kristalle">Lemurianische Kristalle</option>
                    <option value="cranio">Craniosacrale Körperarbeit</option>
                    <option value="wirbelsaeule">Wirbelsäulenaufrichtung</option>
                    <option value="access">Access Bars / Facelift</option>
                    <option value="eft">Klopfakupressur (EFT)</option>
                    <option value="tier">Behandlung für Tiere</option>
                    <option value="sonstiges">Sonstiges</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-chocolate mb-2 font-medium">
                  Nachricht *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-background border border-rose-light/50 rounded-lg focus:outline-none focus:border-rose transition-colors resize-none"
                  placeholder="Erzähl mir von deinem Anliegen..."
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Send className="w-4 h-4 mr-2" />
                Nachricht senden
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-background rounded-xl p-8 shadow-sm border border-rose-light/30">
              <h3 className="font-serif text-2xl text-chocolate mb-6">
                Kontaktinformationen
              </h3>
              <div className="space-y-5">
                <a
                  href="tel:+4306645470024"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-rose-light/30 rounded-full flex items-center justify-center shrink-0 group-hover:bg-rose/20 transition-colors">
                    <Phone className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <p className="font-medium text-chocolate">Telefon</p>
                    <p className="text-chocolate-light group-hover:text-rose transition-colors">
                      0664 547 0024
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:kabashi.birgit@gmx.at"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-rose-light/30 rounded-full flex items-center justify-center shrink-0 group-hover:bg-rose/20 transition-colors">
                    <Mail className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <p className="font-medium text-chocolate">E-Mail</p>
                    <p className="text-chocolate-light group-hover:text-rose transition-colors">
                      kabashi.birgit@gmx.at
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-rose-light/30 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <p className="font-medium text-chocolate">Adresse</p>
                    <p className="text-chocolate-light">
                      Heindlmühlstraße 71<br />
                      4554 Oberschlierbach<br />
                      Österreich
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-rose-light/30 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <p className="font-medium text-chocolate">Termine</p>
                    <p className="text-chocolate-light">
                      Nach Vereinbarung<br />
                      Auch Hausbesuche möglich
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-rose/10 rounded-xl p-6 border border-rose/20">
              <p className="text-chocolate-light text-sm">
                <strong className="text-chocolate">Hinweis:</strong> Energetische 
                Behandlungen ersetzen keine ärztliche Diagnose oder Therapie. Sie 
                dienen der Aktivierung der Selbstheilungskräfte und können 
                begleitend eingesetzt werden.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
