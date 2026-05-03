"use client";
import { motion } from "motion/react";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "./Button";
import { MdWhatsapp } from "react-icons/md";
import { fadeUp } from "@/lib/animation";
import whatsappUrl from "@/lib/whatsappHelpers";

const FinalCTA: React.FC = () => (
  <section id="order" style={{ padding: "6rem 0", background: "var(--cream)" }}>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        <motion.div variants={fadeUp}>
          <div
            style={{
              background: "var(--cream-dark)",
              borderRadius: "2rem",
              padding: "clamp(3rem, 8vw, 5rem)",
              position: "relative",
              overflow: "hidden",
              textAlign: "center",
            }}
          >
            {/* Decorative emoji watermark */}
            <div
              style={{
                position: "absolute",
                top: "-1rem",
                right: "-1rem",
                fontSize: "11rem",
                opacity: 0.08,
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
              }}
            >
              🫓
            </div>

            <span
              style={{
                display: "inline-block",
                background: "rgba(196,133,74,0.12)",
                color: "#C4854A",
                fontSize: "0.7rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                padding: "0.4rem 1rem",
                borderRadius: "999px",
                marginBottom: "1.5rem",
              }}
            >
              ✦ Order Today
            </span>

            <h2
              className="font-display font-bold text-[#2C1810]"
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.25rem)",
                lineHeight: 1.15,
                marginBottom: "1.25rem",
                position: "relative",
                zIndex: 1,
              }}
            >
              Fresh Tortillas,
              <br />
              <em style={{ color: "#C4854A", fontStyle: "italic" }}>
                Ready When You Are
              </em>
            </h2>

            <p
              style={{
                color: "#7A6055",
                fontSize: "1.1rem",
                marginBottom: "2.5rem",
                maxWidth: "30rem",
                margin: "0 auto 2.5rem",
                lineHeight: 1.65,
                position: "relative",
                zIndex: 1,
              }}
            >
              Order before noon for same-day pickup. Or schedule your delivery
              for any day this week — we'll have them fresh and ready.
            </p>

            <div style={{ position: "relative", zIndex: 1 }}>
              <Button href={whatsappUrl} variant="secondary" size="lg">
                <MdWhatsapp size={22} />
                Order on WhatsApp
              </Button>
            </div>

            <p
              style={{
                marginTop: "1.5rem",
                fontSize: "0.85rem",
                color: "#7A6055",
                position: "relative",
                zIndex: 1,
              }}
            >
              🌾 No preservatives · Local & homemade · Made fresh daily
            </p>
          </div>
        </motion.div>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCTA;
