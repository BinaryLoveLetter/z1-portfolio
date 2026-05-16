"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote, Star } from "lucide-react";
import Image from "next/image";
import { testimonials } from "@/data/testimonials";
import SectionHeader from "./SectionHeader";

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative" aria-label="推荐与评价">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="推荐与评价"
          description="来自合作伙伴和同事的真实反馈"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              ref={index === 0 ? ref : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`bg-card backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] ${
                index === 0
                  ? "border-primary/30 md:scale-105 md:shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:border-primary/50"
                  : "border-white/10 hover:border-primary/50"
              }`}
            >
              {index === 0 && (
                <span className="inline-block px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md mb-4 border border-primary/20">
                  最受认可
                </span>
              )}

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating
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
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/30">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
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
