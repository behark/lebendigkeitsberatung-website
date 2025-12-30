"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

const posts = [
  {
    slug: "zirbeldruse-aktivieren",
    title: "Die Zirbeldrüse aktivieren: Tor zur Intuition",
    excerpt: "Erfahre, wie die Aktivierung der Zirbeldrüse deine Intuition stärken und für mehr Klarheit in deinem Leben sorgen kann.",
    date: "15. Dezember 2024",
    category: "Wissen",
  },
  {
    slug: "stress-abbauen-eft",
    title: "Mit EFT Klopfakupressur Stress abbauen",
    excerpt: "Eine einfache Technik, die du auch zuhause anwenden kannst, um emotionalen Stress schnell zu reduzieren.",
    date: "8. Dezember 2024",
    category: "Tipps",
  },
  {
    slug: "energetische-behandlung-tiere",
    title: "Energetische Behandlung für Tiere",
    excerpt: "Auch unsere vierbeinigen Freunde können von energetischen Behandlungen profitieren. Erfahre mehr darüber.",
    date: "1. Dezember 2024",
    category: "Tiere",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 md:py-32 bg-cream">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-rose-dark text-lg mb-3 tracking-wider">
            Wissen & Inspiration
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-chocolate mb-6">
            Aktuelles & Blog
          </h2>
          <div className="w-16 h-px bg-rose mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-background rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
            >
              <div className="h-48 bg-gradient-to-br from-rose-light/40 to-rose/20 flex items-center justify-center">
                <span className="text-6xl opacity-30">✨</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-xs font-medium text-rose bg-rose-light/30 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="text-xs text-chocolate-light flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-chocolate mb-3 group-hover:text-rose transition-colors">
                  {post.title}
                </h3>
                <p className="text-chocolate-light text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-sm text-rose hover:text-rose-dark font-medium transition-colors"
                >
                  Weiterlesen
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
