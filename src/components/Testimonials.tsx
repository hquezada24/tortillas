"use client";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";
import Card from "./Card";
import { motion } from "motion/react";
import { MdStar } from "react-icons/md";
import { fadeUp } from "@/lib/animation";

const TESTIMONIALS = [
  {
    name: "Maria G.",
    text: "Best tortillas I've had in years. They taste exactly like my abuela used to make. I order every week now.",
    stars: 5,
  },
  {
    name: "James R.",
    text: "We order 2 dozen every weekend. The whole family is obsessed — they're gone within an hour of arriving.",
    stars: 5,
  },
  {
    name: "Sofia L.",
    text: "Soft, fluffy, and so flavorful. Nothing from the store even comes close to these.",
    stars: 5,
  },
  {
    name: "David M.",
    text: "The delivery was fast and the tortillas arrived still warm. Easy ordering process too — just WhatsApp.",
    stars: 5,
  },
  {
    name: "Carmen V.",
    text: "Tastes just like homemade. Which, of course, it is! Highly recommend to anyone in the area.",
    stars: 5,
  },
];

const Testimonials: React.FC = () => (
  <section
    id="testimonials"
    style={{ padding: "6rem 0", background: "var(--cream)" }}
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        {/* Heading */}
        <div className="text-center mb-14">
          <SectionLabel accent="green">Happy Customers</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-bold text-[#2C1810]"
          >
            What People Are Saying
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="p-6 flex flex-col h-full">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <MdStar key={j} />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#2C1810] leading-relaxed flex-1 mb-5 font-medium">
                  "{t.text}"
                </p>

                {/* Author */}
                <div
                  className="flex items-center gap-3 pt-4"
                  style={{ borderTop: "1px solid #F5EDD9" }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "var(--cream-dark)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#C4854A",
                      fontWeight: 800,
                      fontSize: "1rem",
                      flexShrink: 0,
                    }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <p
                      style={{
                        fontWeight: 700,
                        fontSize: "0.875rem",
                        color: "#2C1810",
                      }}
                    >
                      {t.name}
                    </p>
                    <p style={{ fontSize: "0.7rem", color: "#7A6055" }}>
                      Verified Customer
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default Testimonials;
