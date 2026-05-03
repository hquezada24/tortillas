"use client";
import AnimatedSection from "./AnimatedSection";
import SectionLabel from "./SectionLabel";
import { motion } from "motion/react";
import { fadeUp } from "@/lib/animation";
import { MdWhatsapp } from "react-icons/md";
import whatsappUrl from "@/lib/whatsappHelpers";
import Button from "./Button";

const HOW_IT_WORKS_STEPS = [
  {
    emoji: "💬",
    number: "01",
    title: "Order via WhatsApp",
    description:
      "Send us a quick message with your quantity, preferred date, and whether you'd like pickup or delivery. It takes 30 seconds.",
  },
  {
    emoji: "✅",
    number: "02",
    title: "We Confirm Your Order",
    description:
      "We'll reply within a few hours to confirm availability, agree on a time, and send you the total.",
  },
  {
    emoji: "🎉",
    number: "03",
    title: "Pickup or Delivery",
    description:
      "Get your fresh tortillas at your door — or swing by to pick them up still warm from the griddle.",
  },
];

const HowItWorks: React.FC = () => (
  <section
    id="how-it-works"
    style={{ padding: "6rem 0", background: "rgba(245,237,217,0.35)" }}
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        {/* Heading */}
        <div className="text-center mb-16">
          <SectionLabel accent="brown">Simple Process</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-bold text-[#2C1810]"
          >
            How It Works
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-[#7A6055] text-lg max-w-sm mx-auto"
          >
            Fresh tortillas delivered in 3 effortless steps.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-10 relative">
          {/* Connector line (desktop only) */}
          <div
            className="hidden md:block absolute"
            style={{
              top: "3rem",
              left: "calc(16.67% + 3rem)",
              right: "calc(16.67% + 3rem)",
              height: "2px",
              background:
                "linear-gradient(90deg, var(--cream-mid), var(--cream-mid))",
            }}
          />

          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="relative mb-6">
                <div
                  style={{
                    width: "5.5rem",
                    height: "5.5rem",
                    borderRadius: "1.5rem",
                    background: "#fff",
                    boxShadow: "0 8px 32px rgba(44,24,16,0.09)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2.25rem",
                  }}
                >
                  {step.emoji}
                </div>
                {/* Step number badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "-0.5rem",
                    right: "-0.5rem",
                    width: "1.6rem",
                    height: "1.6rem",
                    borderRadius: "50%",
                    background: "#C4854A",
                    color: "#fff",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {i + 1}
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-[#2C1810] mb-3">
                {step.title}
              </h3>
              <p className="text-[#7A6055] leading-relaxed text-sm sm:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA below steps */}
        <motion.div variants={fadeUp} className="text-center mt-12">
          <Button href={whatsappUrl} variant="primary" size="md">
            <MdWhatsapp size={17} />
            Start Your Order
          </Button>
        </motion.div>
      </AnimatedSection>
    </div>
  </section>
);

export default HowItWorks;
