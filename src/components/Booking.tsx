"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";

const services = [
  { id: "zirbel", name: "Zirbeldrüsenbehandlung & Reinigung", duration: "60 Min" },
  { id: "kristalle", name: "Lemurianische Kristalle", duration: "45 Min" },
  { id: "cranio", name: "Integrative Craniosacrale Körperarbeit", duration: "75 Min" },
  { id: "wirbel", name: "Energetische Wirbelsäulenaufrichtung", duration: "60 Min" },
  { id: "access", name: "Access Bars & Access Facelift", duration: "90 Min" },
  { id: "eft", name: "Klopfakupressur (EFT)", duration: "45 Min" },
];

const timeSlots = [
  "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"
];

export default function Booking() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <section id="termin" className="py-20 md:py-32 bg-rose-light/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto text-center bg-background rounded-xl p-12 shadow-lg"
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h3 className="font-serif text-2xl md:text-3xl text-chocolate mb-4">
              Terminanfrage gesendet!
            </h3>
            <p className="text-chocolate-light mb-6">
              Vielen Dank für deine Anfrage. Ich werde mich innerhalb von 24 Stunden bei dir melden, um den Termin zu bestätigen.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="btn-secondary"
            >
              Weitere Anfrage stellen
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="termin" className="py-20 md:py-32 bg-rose-light/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-rose-dark text-lg mb-3 tracking-wider">
            Buche deinen Termin
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
            Online Terminbuchung
          </h2>
          <div className="w-16 h-px bg-rose mx-auto mb-6" />
          <p className="text-chocolate-light max-w-2xl mx-auto">
            Wähle deine gewünschte Behandlung und einen passenden Termin. 
            Ich bestätige deine Anfrage innerhalb von 24 Stunden.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-background rounded-xl p-8 md:p-12 shadow-lg"
        >
          <div className="mb-8">
            <label className="block text-chocolate font-medium mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose" />
              Behandlung auswählen
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedService(service.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedService === service.id
                      ? "border-rose bg-rose-light/30"
                      : "border-rose-light/30 hover:border-rose/50"
                  }`}
                >
                  <p className="font-medium text-chocolate text-sm">{service.name}</p>
                  <p className="text-xs text-chocolate-light mt-1">{service.duration}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-chocolate font-medium mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-rose" />
                Datum wählen
              </label>
              <input
                type="date"
                min={today}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-rose-light/30 focus:border-rose focus:ring-2 focus:ring-rose/20 outline-none transition-all bg-background"
              />
            </div>

            <div>
              <label className="block text-chocolate font-medium mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-rose" />
                Uhrzeit wählen
              </label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 px-3 rounded-lg border text-sm transition-all ${
                      selectedTime === time
                        ? "border-rose bg-rose text-white"
                        : "border-rose-light/30 hover:border-rose/50 text-chocolate"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <input
              type="text"
              placeholder="Dein Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="px-4 py-3 rounded-lg border border-rose-light/30 focus:border-rose focus:ring-2 focus:ring-rose/20 outline-none transition-all"
            />
            <input
              type="email"
              placeholder="E-Mail Adresse *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="px-4 py-3 rounded-lg border border-rose-light/30 focus:border-rose focus:ring-2 focus:ring-rose/20 outline-none transition-all"
            />
            <input
              type="tel"
              placeholder="Telefonnummer"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="px-4 py-3 rounded-lg border border-rose-light/30 focus:border-rose focus:ring-2 focus:ring-rose/20 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={!selectedService || !selectedDate || !selectedTime || !name || !email}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Termin anfragen
          </button>

          <p className="text-xs text-chocolate-light text-center mt-4">
            Nach deiner Anfrage erhältst du eine Bestätigung per E-Mail.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
