"use client";
import { motion } from "motion/react";
import AnimatedSection from "./AnimatedSection";
import CONFIG from "@/lib/CONFIG";
import { fadeUp } from "@/lib/animation";
import { MdPinDrop } from "react-icons/md";
import { BsTruck } from "react-icons/bs";
const ServiceArea: React.FC = () => (
  <section
    id="service"
    style={{
      padding: "6rem 0",
      background: "#2D7A45",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* Decorative blobs */}
    <div
      style={{
        position: "absolute",
        top: "-5rem",
        right: "-5rem",
        width: "24rem",
        height: "24rem",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.06)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: "-4rem",
        left: "-4rem",
        width: "18rem",
        height: "18rem",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.05)",
      }}
    />

    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        {/* Heading */}
        <div className="text-center mb-12">
          <motion.span
            variants={fadeUp}
            style={{
              display: "inline-block",
              background: "rgba(255,255,255,0.15)",
              color: "#fff",
              fontSize: "0.7rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              marginBottom: "1.25rem",
            }}
          >
            Where We Serve
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Serving the {CONFIG.serviceArea}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "1.1rem",
              maxWidth: "36rem",
              margin: "0 auto",
            }}
          >
            Order from anywhere in the area — we'll get your tortillas to you
            fresh, every time.
          </motion.p>
        </div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {[
            {
              icon: <MdPinDrop />,
              title: "Free Pickup",
              desc: `Pick up your order at our home kitchen. Address is shared once your order is confirmed. No rush — ready exactly at your chosen time.`,
            },
            {
              icon: <BsTruck />,
              title: "Local Delivery",
              desc: `Available within ${CONFIG.deliveryRadius}. A small delivery fee applies based on distance. Tortillas are packaged warm and arrive ready to enjoy.`,
            },
          ].map((item, i) => (
            <motion.div key={i} variants={fadeUp}>
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  borderRadius: "1.5rem",
                  padding: "1.75rem",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "0.875rem",
                    background: "rgba(255,255,255,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    marginBottom: "1rem",
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    lineHeight: 1.65,
                    fontSize: "0.95rem",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default ServiceArea;
