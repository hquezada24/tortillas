"use client";

import { motion } from "motion/react";
import SectionLabel from "./SectionLabel";
import { fadeUp } from "@/lib/animation";
import CONFIG from "@/lib/CONFIG";
import Card from "./Card";
import { MdCheck, MdWhatsapp } from "react-icons/md";
import whatsappUrl from "@/lib/whatsappHelpers";
import Button from "./Button";
import AnimatedSection from "./AnimatedSection";
import { buildWhatsAppUrl } from "@/lib/whatsappHelpers";

const CARD_FEATURES = [
  "Hand-rolled to order",
  "No preservatives",
  "Fluffy & perfectly soft",
];

const Menu: React.FC = () => (
  <section id="menu" style={{ padding: "6rem 0", background: "var(--cream)" }}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedSection>
        {/* Heading */}
        <div className="text-center mb-16">
          <SectionLabel accent="green">Simple Pricing</SectionLabel>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl font-bold text-[#2C1810]"
          >
            Menu & Pricing
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-[#7A6055] text-lg max-w-sm mx-auto"
          >
            Every tortilla is hand-rolled fresh. No batches. No day-old.
          </motion.p>
        </div>

        {/* Pricing cards */}
        <div className="grid sm:grid-cols-2 gap-7 max-w-2xl mx-auto">
          {CONFIG.pricing.map((item, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card
                className={`relative overflow-hidden ${
                  item.popular ? "ring-2 ring-[#C4854A] ring-offset-2" : ""
                }`}
              >
                {/* "Best Value" ribbon */}
                {item.popular && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      background: "#C4854A",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 800,
                      padding: "0.35rem 0.9rem",
                      borderBottomLeftRadius: "1rem",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                    }}
                  >
                    Best Value
                  </div>
                )}

                <div className="p-7">
                  {/* Image placeholder */}
                  <div
                    className="img-placeholder overflow-hidden rounded-2xl mb-6 flex items-center justify-center"
                    style={{ height: 170 }}
                  >
                    {/*
                      ↓ REPLACE with photo:
                      <img src={`/images/${i === 0 ? 'one-dozen' : 'two-dozen'}.jpg`}
                           alt={`${item.count} tortillas`}
                           className="w-full h-full object-cover" />
                    */}
                    <span style={{ fontSize: "3.5rem" }}>🫓</span>
                  </div>

                  {/* Label + price */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#2C1810]">
                        {item.label}
                      </h3>
                      <p className="text-sm text-[#7A6055]">
                        {item.count} freshly made tortillas
                      </p>
                    </div>
                    <span
                      className="font-display font-bold text-[#C4854A]"
                      style={{ fontSize: "2rem", lineHeight: 1 }}
                    >
                      {item.price}
                    </span>
                  </div>

                  {/* Feature list */}
                  <ul className="space-y-2 mt-4 mb-6">
                    {CARD_FEATURES.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-[#7A6055]"
                      >
                        <span className="text-[#2D7A45] shrink-0">
                          <MdCheck />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    href={buildWhatsAppUrl(
                      `Hi! I'd like to order ${item.count} tortillas (${item.label} - ${item.price}):\n- Date:\n- Pickup or delivery:`,
                    )}
                    variant={item.popular ? "secondary" : "ghost"}
                    fullWidth
                  >
                    <MdWhatsapp size={16} />
                    Order Now
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bulk note */}
        <motion.p
          variants={fadeUp}
          className="text-center mt-8 text-sm text-[#7A6055]"
        >
          Need more than 2 dozen?{" "}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#C4854A",
              fontWeight: 700,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            Message us for bulk pricing
          </a>
        </motion.p>
      </AnimatedSection>
    </div>
  </section>
);

export default Menu;
