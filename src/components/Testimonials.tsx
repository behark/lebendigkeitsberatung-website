"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria S.",
    location: "Kirchdorf",
    text: "Die Zirbeldrüsenbehandlung bei Birgit war eine transformative Erfahrung. Ich fühle mich seitdem viel klarer und ausgeglichener.",
    rating: 5,
  },
  {
    name: "Thomas K.",
    location: "Linz",
    text: "Nach nur wenigen Sitzungen mit der Craniosacralen Körperarbeit sind meine chronischen Rückenschmerzen deutlich besser geworden.",
    rating: 5,
  },
  {
    name: "Sandra M.",
    location: "Wels",
    text: "Birgit hat eine wunderbare, einfühlsame Art. Die Access Bars Behandlung hat mir geholfen, alte Muster loszulassen.",
    rating: 5,
  },
  {
    name: "Peter H.",
    location: "Steyr",
    text: "Auch meinem Hund hat die energetische Behandlung sehr geholfen. Er ist viel ruhiger und ausgeglichener geworden.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="erfahrungen" className="py-20 md:py-32 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-rose-dark text-lg mb-3 tracking-wider">
            Das sagen meine Klienten
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
            Erfahrungsberichte
          </h2>
          <div className="w-16 h-px bg-rose mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-cream rounded-xl p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-rose-light" />
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-rose text-rose" />
                ))}
              </div>
              <p className="text-chocolate-light mb-6 leading-relaxed italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-medium text-chocolate">{testimonial.name}</p>
                <p className="text-sm text-chocolate-light">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
