"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const images = [
  { id: 1, title: "Praxisraum", description: "Ruhige und entspannte Atmosphäre" },
  { id: 2, title: "Behandlung", description: "Sanfte energetische Arbeit" },
  { id: 3, title: "Kristalle", description: "Lemurianische Heilkristalle" },
  { id: 4, title: "Natur", description: "Eingebettet in die Natur Oberösterreichs" },
  { id: 5, title: "Entspannung", description: "Zeit für dich selbst" },
  { id: 6, title: "Wohlbefinden", description: "Ganzheitliche Behandlung" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="galerie" className="py-20 md:py-32 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-rose-dark text-lg mb-3 tracking-wider">
            Einblicke
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
            Galerie
          </h2>
          <div className="w-16 h-px bg-rose mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {images.map((image, index) => (
            <motion.button
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(image.id)}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-light/60 to-rose/40" />
              <div className="absolute inset-0 bg-chocolate/0 group-hover:bg-chocolate/40 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center text-white p-4">
                  <p className="font-serif text-lg">{image.title}</p>
                  <p className="text-sm opacity-80">{image.description}</p>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl opacity-30 group-hover:opacity-0 transition-opacity">
                  🌸
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-chocolate-light mt-8 text-sm"
        >
          Füge deine eigenen Bilder hinzu, um die Galerie zu personalisieren
        </motion.p>
      </div>

      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-rose transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="bg-gradient-to-br from-rose-light to-rose w-full max-w-2xl aspect-video rounded-xl flex items-center justify-center">
            <div className="text-center text-white">
              <p className="font-serif text-2xl mb-2">
                {images.find(i => i.id === selectedImage)?.title}
              </p>
              <p className="opacity-80">
                {images.find(i => i.id === selectedImage)?.description}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
