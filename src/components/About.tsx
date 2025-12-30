"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="ueber-mich" className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-rose-light/30" />
              <Image
                src="/birgit.jpg"
                alt="Birgit Kabashi - Lebendigkeitsberatung"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-rose text-white p-6 rounded-xl shadow-lg"
            >
              <p className="font-serif text-3xl mb-1">10+</p>
              <p className="text-sm">Jahre Erfahrung</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-rose-dark text-lg mb-3 tracking-wider">
              Über mich
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
              Birgit Kabashi
            </h2>
            <div className="w-16 h-px bg-rose mb-8" />
            
            <div className="space-y-5 text-chocolate-light leading-relaxed">
              <p>
                Herzlich willkommen! Mein Name ist Birgit Kabashi und ich begleite 
                Menschen und Tiere auf ihrem Weg zu mehr Lebendigkeit, Gesundheit 
                und innerem Gleichgewicht.
              </p>
              <p>
                In meiner Praxis in Oberschlierbach, Oberösterreich, biete ich 
                verschiedene energetische Behandlungsmethoden an, die darauf 
                abzielen, Blockaden zu lösen und die Selbstheilungskräfte zu 
                aktivieren.
              </p>
              <p>
                Mein ganzheitlicher Ansatz verbindet traditionelles Wissen mit 
                modernen Techniken. Jede Behandlung wird individuell auf dich 
                abgestimmt, um die bestmögliche Unterstützung für dein 
                Wohlbefinden zu gewährleisten.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-chocolate">
                <div className="w-2 h-2 bg-rose rounded-full" />
                <span>Zertifizierte Energetikerin</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-chocolate">
                <div className="w-2 h-2 bg-rose rounded-full" />
                <span>Access Bars Practitioner</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-chocolate">
                <div className="w-2 h-2 bg-rose rounded-full" />
                <span>Craniosacral-Therapeutin</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
