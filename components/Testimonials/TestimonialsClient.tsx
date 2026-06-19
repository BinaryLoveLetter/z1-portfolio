"use client";

import { motion } from "framer-motion";
import { useSectionInView } from "@/hooks/useSectionInView";
import { Quote, Star, User } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { Testimonial } from "@/data/types";
import { useLocale } from "@/hooks/useLocale";

interface TestimonialsClientProps {
  testimonials: Testimonial[];
}

export default function TestimonialsClient({ testimonials }: TestimonialsClientProps) {
  const t = useLocale();
  const [ref, inView] = useSectionInView();

  return (
    <section className="py-20 relative" aria-label={t.testimonials.ariaLabel}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t.testimonials.sectionTitle}
          description={t.testimonials.sectionDescription}
          inView={inView}
        />

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={`${testimonial.company}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`bg-card backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 hover:shadow-glow-xl ${
                index === 0
                  ? "border-primary/30 md:scale-105 md:shadow-glow-xl hover:border-primary/50"
                  : "border-white/10 hover:border-primary/50"
              }`}
            >
              {index === 0 && (
                <span className="inline-block px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md mb-4 border border-primary/20">
                  最受认可
                </span>
              )}

              <div
                className="flex items-center gap-1 mb-4"
                role="img"
                aria-label={`${testimonial.rating} ${t.testimonials.starRating}`}
              >
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.min(Math.max(testimonial.rating, 0), 5)
                        ? "fill-primary text-primary"
                        : "fill-white/10 text-white/10"
                    }`}
                  />
                ))}
              </div>

              <div className="relative mb-6">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/20" />
                <p className="text-gray-300 leading-relaxed pl-6">
                  {testimonial.content}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
