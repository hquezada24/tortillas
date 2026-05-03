"use client";
import { motion } from "motion/react";
import SectionLabel from "./SectionLabel";
import AnimatedSection from "./AnimatedSection";
import { fadeUp } from "@/lib/animation";

const GALLERY_ITEMS = [
  { emoji: "🌾", label: "Fresh dough" },
  { emoji: "🔥", label: "On the comal" },
  { emoji: "🫓", label: "Perfect & fluffy" },
  { emoji: "👐", label: "Hand-rolled" },
];

const Gallery: React.FC = () => (
  <section
    id="gallery"
    style={{ padding: "6rem 0", background: "rgba(245,237,217,0.3)" }}
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        {/* Heading */}
        <div className="text-center mb-14">
          <SectionLabel accent="brown">Behind the Scenes</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-bold text-[#2C1810]"
          >
            Made With Care
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-[#7A6055] text-lg max-w-sm mx-auto"
          >
            From simple ingredients to warm tortillas on your table.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY_ITEMS.map((item, i) => {
            const isTall = i === 0 || i === 3;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.035 }}
                transition={{ duration: 0.22 }}
                className="group relative overflow-hidden rounded-3xl cursor-pointer"
                style={{ aspectRatio: isTall ? "3 / 4" : "1 / 1" }}
              >
                {/*
                  ↓ REPLACE with your photo:
                  <img
                    src={`/images/gallery-${i + 1}.jpg`}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                */}
                <div className="img-placeholder w-full h-full flex flex-col items-center justify-center gap-2">
                  <span style={{ fontSize: "2.5rem" }}>{item.emoji}</span>
                </div>

                {/* Hover overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(44,24,16,0.55) 0%, transparent 60%)",
                    opacity: 0,
                    transition: "opacity 0.3s",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "1rem",
                  }}
                  className="group-hover:opacity-100"
                >
                  <p
                    style={{
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                    }}
                  >
                    {item.emoji} {item.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default Gallery;
