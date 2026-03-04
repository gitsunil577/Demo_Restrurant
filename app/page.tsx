"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

/* ─── Types ─────────────────────────────────────────── */
type MenuCat = "starters" | "mains" | "biryani" | "drinks";

interface Dish {
  name: string;
  desc: string;
  price: string;
  img: string;
  badge?: string;
}

/* ─── Real Menu Data ─────────────────────────────────── */
const menu: Record<MenuCat, Dish[]> = {
  starters: [
    {
      name: "Chicken Pakoda",
      desc: "Juicy chicken pieces marinated in spiced gram flour batter, deep fried to golden perfection",
      price: "₹180",
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80",
      badge: "Popular",
    },
    {
      name: "American Salt & Pepper",
      desc: "Crispy tossed chicken with fresh bell peppers, onions, and house salt & pepper seasoning",
      price: "₹220",
      img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500&q=80",
      badge: "Chef's Pick",
    },
    {
      name: "Hot & Sour Soup",
      desc: "Classic Indo-Chinese broth with vegetables, egg drops, vinegar, and a fiery chili kick",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80",
    },
    {
      name: "Golden Fried Baby Corn",
      desc: "Tender baby corn in crispy batter, tossed with garlic, chilies, and spring onions",
      price: "₹160",
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80",
    },
  ],
  mains: [
    {
      name: "Butter Chicken",
      desc: "Slow-cooked chicken in a rich, velvety tomato-butter gravy with aromatic whole spices",
      price: "₹280",
      img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500&q=80",
      badge: "Bestseller",
    },
    {
      name: "Chinese Main Course",
      desc: "Choice of Manchurian, Chilli, or Schezwan style — chicken or vegetarian — served with rice",
      price: "₹250",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&q=80",
    },
    {
      name: "Butter Naan Basket",
      desc: "Soft, pillowy naans freshly baked in our tandoor, brushed with real butter and garlic",
      price: "₹60",
      img: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80",
    },
    {
      name: "Veg Pulao",
      desc: "Fragrant basmati rice slow-cooked with seasonal vegetables, whole spices, and saffron",
      price: "₹180",
      img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80",
    },
  ],
  biryani: [
    {
      name: "CityKitchen SPL Veg Biriyani Sizzler",
      desc: "Our signature sizzling biryani served on a hot iron plate — fragrant, spiced, and unforgettable",
      price: "₹299",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80",
      badge: "Signature",
    },
    {
      name: "Chicken Dum Biryani",
      desc: "Slow-cooked on dum with tender chicken, caramelised onions, mint, and aged basmati",
      price: "₹320",
      img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80",
      badge: "Popular",
    },
    {
      name: "Mutton Biryani",
      desc: "Fall-off-the-bone mutton layered with saffron rice, fried onions, and whole aromatic spices",
      price: "₹380",
      img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&q=80",
    },
    {
      name: "Prawn Biryani",
      desc: "Juicy tiger prawns tossed in coastal masala, layered with basmati and fresh coconut",
      price: "₹360",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80",
    },
  ],
  drinks: [
    {
      name: "Mango Lassi",
      desc: "Thick, chilled yoghurt blended with Alphonso mango pulp, cardamom, and a pinch of saffron",
      price: "₹80",
      img: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=80",
      badge: "House Special",
    },
    {
      name: "Fresh Lime Soda",
      desc: "Freshly squeezed lime with sparkling water — sweet, salted, or a mix of both",
      price: "₹60",
      img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80",
    },
    {
      name: "Masala Chai",
      desc: "Traditional spiced tea brewed with ginger, cardamom, cinnamon, and full-fat milk",
      price: "₹40",
      img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80",
    },
    {
      name: "Cold Coffee",
      desc: "Strong brewed espresso blended with chilled milk and ice cream — topped with whipped cream",
      price: "₹120",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80",
    },
  ],
};

const gallery = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80",
  "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=700&q=80",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=700&q=80",
  "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=700&q=80",
];

const reviews = [
  {
    name: "Rajesh Panda",
    role: "Food Blogger, Odisha Bites",
    quote:
      "City Kitchen Lounge is hands down the best place in Berhampur for a late-night feast. The biryani sizzler is absolutely mind-blowing!",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
  },
  {
    name: "Priya Mohanty",
    role: "Regular Guest",
    quote:
      "From the Chicken Pakoda to the Butter Chicken — every dish is packed with flavour. The ambiance is warm and the staff is incredibly friendly.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
  },
  {
    name: "Suresh Nayak",
    role: "Local Food Critic",
    quote:
      "The perfect spot near the Railway Station for a hearty meal any time of night. City Kitchen truly delivers on quality and value every single visit.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
  },
];

/* ─── Style tokens ───────────────────────────────────── */
const gold = "#C9A84C";
const darkBg = "#0D0B07";
const richDark = "#1A1209";
const cream = "#F5F0E8";
const warmGray = "#A89880";
const mutedGold = "rgba(201,168,76,0.15)";

function SectionLabel({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        marginBottom: 18,
      }}
    >
      <div style={{ height: 1, width: 48, background: gold }} />
      <span
        style={{
          color: gold,
          fontSize: 11,
          letterSpacing: 5,
          textTransform: "uppercase",
        }}
      >
        {text}
      </span>
      <div style={{ height: 1, width: 48, background: gold }} />
    </div>
  );
}

function SectionTitle({
  children,
  light,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      style={{
        fontFamily: "var(--font-playfair, Georgia, serif)",
        fontSize: "clamp(2rem, 4vw, 3.2rem)",
        fontWeight: 700,
        color: light ? cream : richDark,
        lineHeight: 1.15,
      }}
    >
      {children}
    </h2>
  );
}

/* ─── Main Page ──────────────────────────────────────── */
export default function Home() {
  const [activeMenu, setActiveMenu] = useState<MenuCat>("starters");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["About", "Menu", "Gallery", "Reviews", "Contact"];

  return (
    <div style={{ fontFamily: "var(--font-inter, Arial, sans-serif)" }}>

      {/* ══════════════════ NAVBAR ══════════════════ */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "all 0.4s ease",
          backgroundColor: scrolled ? "rgba(8,6,3,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid ${mutedGold}` : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 80,
          }}
        >
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: `2px solid ${gold}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 18 }}>🍽️</span>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-playfair, Georgia, serif)",
                  fontSize: 18,
                  fontWeight: 700,
                  color: cream,
                  letterSpacing: 2,
                  lineHeight: 1.1,
                }}
              >
                CITY KITCHEN
              </div>
              <div style={{ fontSize: 9, color: gold, letterSpacing: 4, textTransform: "uppercase" }}>
                Lounge · Berhampur
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {navLinks.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                style={{
                  color: "#C8B99A",
                  fontSize: 12,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = gold)}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#C8B99A")}
              >
                {l}
              </a>
            ))}
            <a
              href="tel:07653944070"
              style={{
                padding: "10px 22px",
                border: `1px solid ${gold}`,
                color: gold,
                borderRadius: 2,
                fontSize: 11,
                letterSpacing: 1,
                textDecoration: "none",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = gold;
                el.style.color = darkBg;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = "transparent";
                el.style.color = gold;
              }}
            >
              📞 076539 44070
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: gold,
              fontSize: 26,
              cursor: "pointer",
            }}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            style={{
              backgroundColor: "rgba(8,6,3,0.98)",
              padding: "16px 28px 28px",
              borderTop: `1px solid ${mutedGold}`,
            }}
          >
            {navLinks.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "block",
                  padding: "13px 0",
                  color: "#C8B99A",
                  fontSize: 13,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  textDecoration: "none",
                  borderBottom: `1px solid ${mutedGold}`,
                }}
              >
                {l}
              </a>
            ))}
            <a
              href="tel:07653944070"
              style={{
                display: "block",
                marginTop: 20,
                padding: "14px",
                textAlign: "center",
                border: `1px solid ${gold}`,
                color: gold,
                fontSize: 14,
                textDecoration: "none",
                borderRadius: 2,
              }}
            >
              📞 076539 44070
            </a>
          </div>
        )}
      </nav>

      {/* ══════════════════ HERO ══════════════════ */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          backgroundColor: "#0A0805",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Dark gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 65% 40%, #2C1810 0%, #140904 45%, #0A0805 75%)",
          }}
        />
        {/* Decorative rings */}
        {[340, 240, 140].map((size, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "16%",
              right: "7%",
              width: size,
              height: size,
              borderRadius: "50%",
              border: `1px solid rgba(201,168,76,${0.07 + i * 0.04})`,
              animation: "float 6s ease-in-out infinite",
              animationDelay: `${i * 0.9}s`,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "5%",
            width: 260,
            height: 260,
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.06)",
          }}
        />

        {/* Content */}
        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "100px 24px 60px",
            maxWidth: 960,
            width: "100%",
          }}
        >
          {/* Open badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 18px",
              backgroundColor: "rgba(34,197,94,0.12)",
              border: "1px solid rgba(34,197,94,0.3)",
              borderRadius: 20,
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#22c55e",
                animation: "scrollPulse 2s ease-in-out infinite",
              }}
            />
            <span style={{ color: "#4ade80", fontSize: 12, letterSpacing: 1 }}>
              Open Now · Closes 1:00 AM
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <div style={{ height: 1, width: 52, background: gold }} />
            <span style={{ color: gold, fontSize: 11, letterSpacing: 5, textTransform: "uppercase" }}>
              Berhampur · Odisha
            </span>
            <div style={{ height: 1, width: 52, background: gold }} />
          </div>

          <h1
            style={{
              fontFamily: "var(--font-playfair, Georgia, serif)",
              fontSize: "clamp(2.6rem, 7.5vw, 6rem)",
              fontWeight: 700,
              color: cream,
              lineHeight: 1.08,
              marginBottom: 24,
              textShadow: "0 4px 40px rgba(0,0,0,0.7)",
            }}
          >
            City Kitchen
            <br />
            <em style={{ color: gold }}>Lounge</em>
          </h1>

          <p
            style={{
              color: "#A89880",
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              lineHeight: 1.85,
              maxWidth: 560,
              margin: "0 auto 44px",
            }}
          >
            Where bold Indian flavours meet Indo-Chinese classics. Dine in the
            heart of Berhampur — open late, every night.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="#menu"
              style={{
                padding: "16px 44px",
                backgroundColor: gold,
                color: darkBg,
                fontSize: 12,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 700,
                textDecoration: "none",
                borderRadius: 2,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor = "#E8C76A")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor = gold)
              }
            >
              View Menu
            </a>
            <a
              href="tel:07653944070"
              style={{
                padding: "16px 44px",
                border: "1px solid rgba(201,168,76,0.5)",
                color: cream,
                fontSize: 12,
                letterSpacing: 3,
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = gold;
                el.style.color = gold;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(201,168,76,0.5)";
                el.style.color = cream;
              }}
            >
              Call to Reserve
            </a>
          </div>

          {/* Stats */}
          <div
            className="stats-row"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 56,
              marginTop: 68,
              paddingTop: 40,
              borderTop: `1px solid ${mutedGold}`,
            }}
          >
            {[
              ["₹200–400", "Per Person"],
              ["169+", "Happy Reviews"],
              ["Open till", "1:00 AM"],
              ["Indian &", "Chinese"],
            ].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "var(--font-playfair, Georgia, serif)",
                    fontSize: "1.6rem",
                    color: gold,
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#6B5D4F",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    marginTop: 6,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ color: "#5A4A3A", fontSize: 9, letterSpacing: 4, textTransform: "uppercase" }}>
            Scroll
          </span>
          <div
            style={{
              width: 1,
              height: 44,
              background: gold,
              animation: "scrollPulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>

      {/* ══════════════════ ABOUT ══════════════════ */}
      <section id="about" style={{ padding: "120px 28px", backgroundColor: "#FAF7F0" }}>
        <div
          className="two-col"
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          {/* Image */}
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: 4, overflow: "hidden", height: 520, position: "relative" }}>
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80"
                alt="City Kitchen Lounge interior"
                fill
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(10,8,5,0.35) 0%, transparent 55%)",
                }}
              />
            </div>
            {/* Price badge */}
            <div
              style={{
                position: "absolute",
                bottom: -28,
                right: -28,
                width: 148,
                height: 148,
                backgroundColor: gold,
                borderRadius: "50%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 20px 50px rgba(201,168,76,0.35)",
                zIndex: 2,
                textAlign: "center",
                padding: 12,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-playfair, Georgia, serif)",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: darkBg,
                  lineHeight: 1.2,
                }}
              >
                ₹200–400
              </span>
              <span style={{ fontSize: 9, color: "#2C1810", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>
                Per Person
              </span>
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionLabel text="Our Story" />
            <SectionTitle>
              Berhampur&apos;s Favourite
              <br />
              Kitchen &amp; Lounge
            </SectionTitle>
            <div style={{ marginTop: 28, marginBottom: 36 }}>
              <p style={{ color: "#5C4A35", lineHeight: 1.92, fontSize: "1rem", marginBottom: 18 }}>
                Nestled near Railway Station Road, Ram Nagar, City Kitchen Lounge
                was born from a passion for bold, honest cooking. We bring together
                the richness of Indian cuisine and the fiery excitement of
                Indo-Chinese flavours under one roof.
              </p>
              <p style={{ color: "#5C4A35", lineHeight: 1.92, fontSize: "1rem" }}>
                Whether you&apos;re catching a late-night bite after a long journey or
                celebrating with family, our kitchen stays warm till 1 AM — because
                great food shouldn&apos;t have a curfew.
              </p>
            </div>

            <div
              className="four-col"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
            >
              {[
                ["🍛", "Indian Cuisine", "Rich curries & tandoor specials"],
                ["🥢", "Indo-Chinese", "Wok-tossed favourites done right"],
                ["🍜", "Biryani Bar", "Signature sizzler biryanis"],
                ["🌙", "Open till 1 AM", "Late-night dining, every day"],
              ].map(([icon, title, desc]) => (
                <div
                  key={title}
                  style={{
                    padding: "18px 20px",
                    backgroundColor: "white",
                    borderRadius: 4,
                    borderLeft: `3px solid ${gold}`,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  }}
                >
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
                  <div style={{ fontWeight: 600, color: richDark, fontSize: 13, marginBottom: 4 }}>
                    {title}
                  </div>
                  <div style={{ color: "#8C7B6B", fontSize: 12 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ MENU ══════════════════ */}
      <section id="menu" style={{ padding: "120px 28px", backgroundColor: darkBg }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel text="What We Serve" />
            <SectionTitle light>Our Menu</SectionTitle>
          </div>

          {/* Tabs */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 4,
              marginBottom: 48,
              background: "rgba(255,255,255,0.04)",
              borderRadius: 4,
              padding: 6,
              maxWidth: 580,
              marginLeft: "auto",
              marginRight: "auto",
              flexWrap: "wrap",
            }}
          >
            {(["starters", "mains", "biryani", "drinks"] as MenuCat[]).map((cat) => {
              const labels = {
                starters: "Starters",
                mains: "Main Course",
                biryani: "Biryani",
                drinks: "Drinks",
              };
              const active = activeMenu === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveMenu(cat)}
                  style={{
                    padding: "12px 26px",
                    fontSize: 11,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    border: "none",
                    borderRadius: 2,
                    cursor: "pointer",
                    transition: "all 0.3s",
                    fontWeight: active ? 700 : 400,
                    backgroundColor: active ? gold : "transparent",
                    color: active ? darkBg : "#8C7B6B",
                  }}
                >
                  {labels[cat]}
                </button>
              );
            })}
          </div>

          {/* Dish grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
              gap: 24,
            }}
          >
            {menu[activeMenu].map((dish) => (
              <div
                key={dish.name}
                style={{
                  backgroundColor: "#181410",
                  borderRadius: 4,
                  overflow: "hidden",
                  border: `1px solid ${mutedGold}`,
                  transition: "all 0.35s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(201,168,76,0.45)";
                  el.style.transform = "translateY(-6px)";
                  el.style.boxShadow = "0 24px 48px rgba(0,0,0,0.5)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = mutedGold;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                  <Image
                    src={dish.img}
                    alt={dish.name}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.5s" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(24,20,16,0.6) 0%, transparent 60%)",
                    }}
                  />
                  {dish.badge && (
                    <span
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        padding: "4px 12px",
                        backgroundColor: gold,
                        color: darkBg,
                        fontSize: 9,
                        letterSpacing: 2,
                        textTransform: "uppercase",
                        fontWeight: 700,
                        borderRadius: 2,
                      }}
                    >
                      {dish.badge}
                    </span>
                  )}
                </div>
                <div style={{ padding: "20px 22px 24px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 10,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-playfair, Georgia, serif)",
                        color: cream,
                        fontSize: "1.05rem",
                        fontWeight: 600,
                      }}
                    >
                      {dish.name}
                    </h3>
                    <span
                      style={{
                        color: gold,
                        fontWeight: 700,
                        fontSize: "1rem",
                        whiteSpace: "nowrap",
                        marginLeft: 10,
                      }}
                    >
                      {dish.price}
                    </span>
                  </div>
                  <p style={{ color: "#7A6A5A", fontSize: 13, lineHeight: 1.72 }}>{dish.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 52 }}>
            <a
              href="tel:07653944070"
              style={{
                display: "inline-block",
                padding: "15px 48px",
                border: `1px solid ${gold}`,
                color: gold,
                fontSize: 12,
                letterSpacing: 3,
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = gold;
                el.style.color = darkBg;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = "transparent";
                el.style.color = gold;
              }}
            >
              📞 Call to Order: 076539 44070
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════ SIGNATURE DISH ══════════════════ */}
      <section
        style={{
          padding: "120px 28px",
          background: "linear-gradient(135deg, #1C1209 0%, #2C1810 50%, #1C1209 100%)",
        }}
      >
        <div
          className="two-col"
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <SectionLabel text="Must Try" />
            <h2
              style={{
                fontFamily: "var(--font-playfair, Georgia, serif)",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                color: cream,
                marginBottom: 8,
              }}
            >
              Our Signature Dish
            </h2>
            <h3
              style={{
                fontFamily: "var(--font-playfair, Georgia, serif)",
                fontSize: "1.3rem",
                fontStyle: "italic",
                color: gold,
                marginBottom: 28,
              }}
            >
              CityKitchen SPL Veg Biriyani Sizzler
            </h3>
            <p style={{ color: warmGray, lineHeight: 1.9, marginBottom: 22, fontSize: "1rem" }}>
              This isn&apos;t just biryani — it&apos;s an experience. Our house-special
              vegetarian biryani arrives at your table on a sizzling iron platter,
              fragrant with whole spices, layered with caramelised onions, fresh
              mint, and perfectly cooked basmati rice.
            </p>
            <p
              style={{
                color: "#7A6A5A",
                lineHeight: 1.9,
                marginBottom: 44,
                fontSize: "0.93rem",
                fontStyle: "italic",
                paddingLeft: 20,
                borderLeft: `2px solid ${mutedGold}`,
              }}
            >
              &ldquo;The sizzle, the aroma, the taste — it&apos;s everything you want from a
              great biryani and more. This dish alone is worth the visit.&rdquo;
              <br />
              <span style={{ color: gold, fontStyle: "normal", fontSize: "0.85rem" }}>
                — Rajesh Panda, Odisha Bites
              </span>
            </p>
            <div
              style={{
                display: "flex",
                gap: 48,
                paddingTop: 32,
                borderTop: `1px solid ${mutedGold}`,
              }}
            >
              {[
                ["₹299", "Per Plate"],
                ["Veg", "Sizzler"],
                ["Daily", "Available"],
              ].map(([val, label]) => (
                <div key={label}>
                  <div
                    style={{
                      fontFamily: "var(--font-playfair, Georgia, serif)",
                      color: gold,
                      fontSize: "1.2rem",
                      fontWeight: 600,
                    }}
                  >
                    {val}
                  </div>
                  <div style={{ color: "#5C4A35", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: 4, overflow: "hidden", height: 560, position: "relative" }}>
              <Image
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80"
                alt="CityKitchen Signature Biryani Sizzler"
                fill
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to right, rgba(28,18,9,0.25) 0%, transparent 60%)",
                }}
              />
            </div>
            {/* Location badge */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 16px",
                backgroundColor: "rgba(8,6,3,0.92)",
                backdropFilter: "blur(12px)",
                borderRadius: 4,
                border: `1px solid ${mutedGold}`,
              }}
            >
              <span style={{ fontSize: 20 }}>📍</span>
              <div>
                <div style={{ color: cream, fontSize: 12, fontWeight: 600 }}>
                  Near Railway Station Rd
                </div>
                <div style={{ color: gold, fontSize: 11 }}>
                  Ram Nagar, Brahmapur, Odisha 760005
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ GALLERY ══════════════════ */}
      <section id="gallery" style={{ padding: "120px 28px", backgroundColor: "#FAF7F0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel text="Visual Journey" />
            <SectionTitle>Gallery</SectionTitle>
          </div>

          <div
            className="three-col"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}
          >
            {gallery.map((src, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 4,
                  height: i === 0 || i === 3 ? 380 : 230,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const img = e.currentTarget.querySelector("img") as HTMLElement;
                  const ov = e.currentTarget.querySelector(".goverlay") as HTMLElement;
                  if (img) img.style.transform = "scale(1.08)";
                  if (ov) ov.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  const img = e.currentTarget.querySelector("img") as HTMLElement;
                  const ov = e.currentTarget.querySelector(".goverlay") as HTMLElement;
                  if (img) img.style.transform = "scale(1)";
                  if (ov) ov.style.opacity = "0";
                }}
              >
                <Image
                  src={src}
                  alt={`Gallery image ${i + 1}`}
                  fill
                  style={{ objectFit: "cover", transition: "transform 0.55s ease" }}
                />
                <div
                  className="goverlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(10,8,5,0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                    transition: "opacity 0.35s",
                  }}
                >
                  <span style={{ color: gold, fontSize: 32 }}>✦</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ REVIEWS ══════════════════ */}
      <section id="reviews" style={{ padding: "120px 28px", backgroundColor: darkBg }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel text="Guest Reviews" />
            <SectionTitle light>What Our Guests Say</SectionTitle>
            <p style={{ color: "#5C4A35", marginTop: 10, fontSize: 13 }}>
              169+ reviews · Reported ₹200–400 per person
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 28,
            }}
          >
            {reviews.map((r) => (
              <div
                key={r.name}
                style={{
                  padding: "38px 36px",
                  backgroundColor: "#181410",
                  borderRadius: 4,
                  border: `1px solid ${mutedGold}`,
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(201,168,76,0.4)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = mutedGold)
                }
              >
                <div
                  style={{
                    fontSize: 52,
                    color: gold,
                    opacity: 0.25,
                    lineHeight: 1,
                    fontFamily: "Georgia, serif",
                    marginBottom: 16,
                  }}
                >
                  &ldquo;
                </div>
                <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i} style={{ color: gold, fontSize: 13 }}>★</span>
                    ))}
                </div>
                <p
                  style={{
                    color: warmGray,
                    lineHeight: 1.82,
                    fontSize: "0.95rem",
                    fontStyle: "italic",
                    marginBottom: 28,
                  }}
                >
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    paddingTop: 20,
                    borderTop: `1px solid ${mutedGold}`,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 46,
                      height: 46,
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: "2px solid rgba(201,168,76,0.3)",
                      flexShrink: 0,
                    }}
                  >
                    <Image src={r.avatar} alt={r.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ color: cream, fontWeight: 600, fontSize: 13 }}>{r.name}</div>
                    <div style={{ color: gold, fontSize: 11, marginTop: 2 }}>{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ RESERVATION / CONTACT ══════════════════ */}
      <section
        id="contact"
        style={{
          padding: "120px 28px",
          background: "linear-gradient(135deg, #FAF7F0 0%, #F0E8D8 100%)",
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionLabel text="Book Your Table" />
            <SectionTitle>Reserve a Table</SectionTitle>
            <p style={{ color: "#7A6A5A", marginTop: 14 }}>
              Call us directly at{" "}
              <a
                href="tel:07653944070"
                style={{ color: gold, fontWeight: 600, textDecoration: "none" }}
              >
                076539 44070
              </a>{" "}
              or fill the form below and we&apos;ll call you back.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Reservation request sent! We will call you back shortly.");
            }}
            style={{
              backgroundColor: "white",
              padding: "48px 52px",
              borderRadius: 4,
              boxShadow: "0 24px 64px rgba(0,0,0,0.1)",
            }}
          >
            {/* Name */}
            <div style={{ marginBottom: 22 }}>
              <label
                style={{
                  display: "block",
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "#5C4A35",
                  marginBottom: 8,
                  fontWeight: 600,
                }}
              >
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: "1px solid #E5D9C8",
                  borderRadius: 2,
                  fontSize: 15,
                  color: richDark,
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => ((e.target as HTMLElement).style.borderColor = gold)}
                onBlur={(e) => ((e.target as HTMLElement).style.borderColor = "#E5D9C8")}
              />
            </div>

            {/* Phone + Email */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 22,
                marginBottom: 22,
              }}
            >
              {[
                ["Phone", "phone", "tel", "Your mobile number"],
                ["Email", "email", "email", "your@email.com (optional)"],
              ].map(([label, field, type, ph]) => (
                <div key={field}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 10,
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      color: "#5C4A35",
                      marginBottom: 8,
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    placeholder={ph}
                    value={form[field as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "1px solid #E5D9C8",
                      borderRadius: 2,
                      fontSize: 15,
                      color: richDark,
                      outline: "none",
                      boxSizing: "border-box",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => ((e.target as HTMLElement).style.borderColor = gold)}
                    onBlur={(e) => ((e.target as HTMLElement).style.borderColor = "#E5D9C8")}
                  />
                </div>
              ))}
            </div>

            {/* Date + Time + Guests */}
            <div
              className="form-three-col"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 22,
                marginBottom: 22,
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#5C4A35",
                    marginBottom: 8,
                    fontWeight: 600,
                  }}
                >
                  Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid #E5D9C8",
                    borderRadius: 2,
                    fontSize: 15,
                    color: richDark,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#5C4A35",
                    marginBottom: 8,
                    fontWeight: 600,
                  }}
                >
                  Time
                </label>
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid #E5D9C8",
                    borderRadius: 2,
                    fontSize: 15,
                    color: richDark,
                    outline: "none",
                    boxSizing: "border-box",
                    backgroundColor: "white",
                  }}
                >
                  <option value="">Select time</option>
                  {[
                    "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM",
                    "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
                    "10:00 PM", "11:00 PM", "12:00 AM",
                  ].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#5C4A35",
                    marginBottom: 8,
                    fontWeight: 600,
                  }}
                >
                  Guests
                </label>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid #E5D9C8",
                    borderRadius: 2,
                    fontSize: 15,
                    color: richDark,
                    outline: "none",
                    boxSizing: "border-box",
                    backgroundColor: "white",
                  }}
                >
                  {["1", "2", "3", "4", "5", "6", "7", "8+"].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === "1" ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notes */}
            <div style={{ marginBottom: 32 }}>
              <label
                style={{
                  display: "block",
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "#5C4A35",
                  marginBottom: 8,
                  fontWeight: 600,
                }}
              >
                Special Requests
              </label>
              <textarea
                placeholder="Dietary requirements, special occasions, preferred seating…"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={4}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: "1px solid #E5D9C8",
                  borderRadius: 2,
                  fontSize: 15,
                  color: richDark,
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => ((e.target as HTMLElement).style.borderColor = gold)}
                onBlur={(e) => ((e.target as HTMLElement).style.borderColor = "#E5D9C8")}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: 18,
                backgroundColor: richDark,
                color: gold,
                fontSize: 12,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 700,
                border: "none",
                borderRadius: 2,
                cursor: "pointer",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = gold;
                el.style.color = darkBg;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.backgroundColor = richDark;
                el.style.color = gold;
              }}
            >
              Request Reservation
            </button>
          </form>
        </div>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer
        style={{
          backgroundColor: "#060403",
          padding: "80px 28px 40px",
          borderTop: `1px solid ${mutedGold}`,
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            className="footer-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: 48,
              marginBottom: 60,
            }}
          >
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: `1px solid ${gold}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                  }}
                >
                  🍽️
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-playfair, Georgia, serif)",
                      fontSize: 16,
                      fontWeight: 700,
                      color: cream,
                      letterSpacing: 2,
                    }}
                  >
                    CITY KITCHEN LOUNGE
                  </div>
                  <div style={{ fontSize: 9, color: gold, letterSpacing: 3 }}>
                    Berhampur · Odisha
                  </div>
                </div>
              </div>
              <p
                style={{
                  color: "#4A3828",
                  lineHeight: 1.8,
                  fontSize: 13,
                  maxWidth: 260,
                  marginBottom: 24,
                }}
              >
                Bold Indian flavours and Indo-Chinese classics served with
                warmth — open late every night in the heart of Berhampur.
              </p>
              {/* Google Maps link */}
              <a
                href="https://maps.google.com/?q=Near+Railway+Station+Rd+Ram+Nagar+Brahmapur+Odisha+760005"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  border: `1px solid ${mutedGold}`,
                  borderRadius: 2,
                  color: gold,
                  fontSize: 11,
                  letterSpacing: 1,
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = gold)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = mutedGold)
                }
              >
                📍 Get Directions
              </a>
            </div>

            {/* Hours */}
            <div>
              <h4
                style={{
                  color: gold,
                  fontSize: 10,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 20,
                  fontWeight: 600,
                }}
              >
                Hours
              </h4>
              {[
                ["Mon – Sun", "Open Daily"],
                ["Morning", "11:00 AM"],
                ["Closes", "1:00 AM"],
                ["Walk-ins", "Welcome"],
              ].map(([day, time]) => (
                <div key={day} style={{ marginBottom: 14 }}>
                  <div style={{ color: cream, fontSize: 13 }}>{day}</div>
                  <div style={{ color: "#4A3828", fontSize: 12, marginTop: 2 }}>{time}</div>
                </div>
              ))}
            </div>

            {/* Menu Links */}
            <div>
              <h4
                style={{
                  color: gold,
                  fontSize: 10,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 20,
                  fontWeight: 600,
                }}
              >
                Our Menu
              </h4>
              {[
                "Starters & Soups",
                "Indian Curries",
                "Indo-Chinese",
                "Biryani Special",
                "Breads & Rice",
                "Drinks & Lassi",
              ].map((link) => (
                <a
                  key={link}
                  href="#menu"
                  style={{
                    display: "block",
                    color: "#4A3828",
                    fontSize: 13,
                    marginBottom: 11,
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = gold)}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#4A3828")}
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <h4
                style={{
                  color: gold,
                  fontSize: 10,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 20,
                  fontWeight: 600,
                }}
              >
                Contact
              </h4>
              {[
                ["📍", "Near Railway Station Rd, Ram Nagar, Brahmapur, Odisha 760005"],
                ["📞", "076539 44070"],
                ["🕐", "Open Daily · 11 AM – 1 AM"],
                ["📌", "7QXW+2M Brahmapur, Odisha"],
              ].map(([icon, text]) => (
                <div
                  key={text}
                  style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "flex-start" }}
                >
                  <span style={{ fontSize: 13, marginTop: 1, flexShrink: 0 }}>{icon}</span>
                  <span
                    style={{ color: "#4A3828", fontSize: 13, lineHeight: 1.65 }}
                  >
                    {text}
                  </span>
                </div>
              ))}
              <a
                href="tel:07653944070"
                style={{
                  display: "block",
                  marginTop: 16,
                  padding: "12px",
                  textAlign: "center",
                  backgroundColor: gold,
                  color: darkBg,
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: "none",
                  borderRadius: 2,
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor = "#E8C76A")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor = gold)
                }
              >
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            style={{
              paddingTop: 28,
              borderTop: `1px solid ${mutedGold}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div style={{ color: "#2E2318", fontSize: 12 }}>
              © 2024 City Kitchen Lounge, Berhampur. All rights reserved.
            </div>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms of Service"].map((l) => (
                <a
                  key={l}
                  href="#"
                  style={{
                    color: "#2E2318",
                    fontSize: 12,
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = gold)}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#2E2318")}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
