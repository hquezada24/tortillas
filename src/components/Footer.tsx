import CONFIG from "@/lib/CONFIG";
import { MdWhatsapp } from "react-icons/md";
import whatsappUrl from "@/lib/whatsappHelpers";

const Footer: React.FC = () => (
  <footer
    style={{ background: "#2C1810", color: "#fff", padding: "3.5rem 0 2rem" }}
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid sm:grid-cols-3 gap-8 mb-10">
        {/* Brand */}
        <div>
          <h3 className="font-display text-2xl font-bold text-[#C4854A] mb-3">
            {CONFIG.businessName}
          </h3>
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "0.875rem",
              lineHeight: 1.7,
            }}
          >
            Handmade flour tortillas crafted with love and the simplest
            ingredients. Fresh every single day.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4
            style={{
              fontSize: "0.7rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.35)",
              marginBottom: "1rem",
            }}
          >
            Contact
          </h4>
          <ul style={{ listStyle: "none" }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "rgba(255,255,255,0.65)",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#C4854A")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "rgba(255,255,255,0.65)")
                }
              >
                <MdWhatsapp size={14} />
                WhatsApp Orders
              </a>
            </li>
            <li
              style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.875rem" }}
            >
              📍 {CONFIG.serviceArea}
            </li>
            {/* Add phone/email here */}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4
            style={{
              fontSize: "0.7rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.35)",
              marginBottom: "1rem",
            }}
          >
            Follow Us
          </h4>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            {/* ↓ Replace '#' with actual social media URLs */}
            {[
              { label: "Instagram", href: "#" },
              { label: "Facebook", href: "#" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "#fff",
                  padding: "0.4rem 0.9rem",
                  borderRadius: "0.75rem",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "#C4854A")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.1)")
                }
              >
                {social.label}
              </a>
            ))}
          </div>
          {/* ↓ Replace with your actual handle */}
          <p
            style={{
              marginTop: "0.75rem",
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            @
            {CONFIG.businessName
              .toLowerCase()
              .replace(/\s+/g, "")
              .replace(/[^a-z0-9]/g, "")}
          </p>
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "0.75rem",
          color: "rgba(255,255,255,0.25)",
        }}
        className="sm:flex-row"
      >
        <p>
          © {new Date().getFullYear()} {CONFIG.businessName}. All rights
          reserved.
        </p>
        <p>Made with ❤️ and a rolling pin</p>
      </div>
    </div>
  </footer>
);

export default Footer;
