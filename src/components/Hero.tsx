"use client";
import { motion } from "motion/react";
import { staggerChildren, fadeUp } from "@/lib/animation";
import CONFIG from "@/lib/CONFIG";
import Button from "./Button";
import { MdWhatsapp, MdStar } from "react-icons/md";
import whatsappUrl from "@/lib/whatsappHelpers";

const Hero: React.FC = () => (
  <section
    id="hero"
    className="grain-texture relative min-h-screen flex items-center overflow-hidden bg-cream"
  >
    {/* Background blobs */}
    <div className="absolute -top-20 -right-24 w-md h-112 rounded-[50%] bg-cream-dark opacity-55" />
    <div className="absolute -bottom-16 -left-16 w-[20rem] h-80 rounded-[50%] bg-green-light opacity-45 " />

    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ── Left: Text ── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerChildren}
          className="text-center lg:text-left"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block bg-[#EBF5EE] text-[#2D7A45] text-xs font-bold uppercase tracking-[0.15em] px-4 py-2 rounded-full mb-6"
          >
            ✦ Made Fresh Daily
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold text-[#2C1810] leading-[1.1] mb-6"
          >
            {CONFIG.tagline},
            <br />
            <em className="text-[#C4854A] not-italic">
              {CONFIG.taglineAccent}hhhh
            </em>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-[#7A6055] text-lg leading-relaxed mb-10 max-w-md mx-auto lg:mx-0"
          >
            {CONFIG.subtagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button href={whatsappUrl} variant="secondary" size="lg">
              <MdWhatsapp size={22} />
              Order on WhatsApp
            </Button>
            <Button href="#menu" variant="ghost" size="lg">
              View Menu ↓
            </Button>
          </motion.div>

          {/* Social proof bar */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-4 justify-center lg:justify-start "
          >
            <div className="flex -space-x-5">
              {["#C4854A", "#8B5A2B", "#2D7A45", "#C4854A"].map((color, i) => (
                <div
                  key={i}
                  className="w-[36] h-[36] rounded-[50%] border-[2.5] border-solid border-[#FDF8F0]"
                  style={{
                    background: color,
                    opacity: 0.8 + i * 0.05,
                  }}
                />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <MdStar key={i} />
                ))}
              </div>
              <p className="text-sm text-[#7A6055]">
                Loved by <strong className="text-[#2C1810]">200+</strong> happy
                families
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Right: Hero image ── */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Main image card */}
          <div
            className="relative overflow-hidden rounded-3xl shadow-2xl"
            style={{
              aspectRatio: "4 / 5",
              boxShadow: "0 32px 64px rgba(44,24,16,0.18)",
            }}
          >
            {/*
              ↓ REPLACE with your own photo:
              <img
                src="/images/tortillas-hero.jpg"
                alt="Fresh homemade tortillas"
                className="w-full h-full object-cover"
              />
            */}
            <div className="img-placeholder w-full h-full flex flex-col items-center justify-center gap-3">
              <span style={{ fontSize: "5rem" }}>🫓</span>
              <p className="text-[#8B5A2B] font-semibold text-sm opacity-70">
                Replace with your photo
              </p>
            </div>

            {/* Bottom badge overlay */}
            <div
              style={{
                position: "absolute",
                bottom: "1.25rem",
                left: "1.25rem",
                background: "rgba(253,248,240,0.92)",
                backdropFilter: "blur(8px)",
                borderRadius: "1rem",
                padding: "0.65rem 1rem",
                boxShadow: "0 4px 20px rgba(44,24,16,0.1)",
              }}
            >
              <p
                style={{
                  fontSize: "0.7rem",
                  color: "#7A6055",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                Made fresh
              </p>
              <p
                className="font-display font-bold text-[#8B5A2B]"
                style={{ fontSize: "1.1rem" }}
              >
                Every Morning
              </p>
            </div>
          </div>

          {/* Floating ingredient badge */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: "-1.5rem",
              right: "-1rem",
              background: "#fff",
              borderRadius: "1.25rem",
              padding: "0.85rem 1rem",
              boxShadow: "0 8px 32px rgba(44,24,16,0.12)",
              maxWidth: 155,
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>🌾</div>
            <p
              style={{ fontWeight: 700, fontSize: "0.8rem", color: "#2C1810" }}
            >
              Simple Ingredients
            </p>
            <p style={{ fontSize: "0.7rem", color: "#7A6055" }}>
              No additives, ever
            </p>
          </motion.div>

          {/* Floating order badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
              delay: 1,
            }}
            style={{
              position: "absolute",
              bottom: "5rem",
              right: "-1.5rem",
              background: "#2D7A45",
              borderRadius: "1.25rem",
              padding: "0.85rem 1rem",
              boxShadow: "0 8px 32px rgba(45,122,69,0.25)",
              color: "#fff",
            }}
          >
            <p style={{ fontWeight: 700, fontSize: "0.8rem" }}>📦 Same-Day</p>
            <p style={{ fontSize: "0.7rem", opacity: 0.8 }}>
              Order before noon
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;
