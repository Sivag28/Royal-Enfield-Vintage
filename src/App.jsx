import React, { useState, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { GiGearHammer } from "react-icons/gi";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { FaMotorcycle } from "react-icons/fa";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";


const riders = [
  { id: 1, img: "/rider1.jpg", caption: "Highway Legend" },
  { id: 2, img: "/rider2.jpg", caption: "Cafe Racer Soul" },
  { id: 3, img: "/rider3.jpg", caption: "Dust & Glory" },
  { id: 4, img: "/rider4.jpg", caption: "The Lone Wanderer" },
  { id: 5, img: "/rider5.jpg", caption: "Timeless Rider" },
  { id: 6, img: "/rider6.jpg", caption: "Desert Stormer" },
  { id: 7, img: "/rider7.jpg", caption: "Retro Rebel" },
  { id: 8, img: "/rider8.jpg", caption: "Night Rider" },
];

const models = [
  { id: 1, name: "Classic 350", img: "/classic350.jpg", desc: "Timeless design, modern heart." },
  { id: 2, name: "Bullet 350", img: "/bullet350.jpg", desc: "Raw, roaring lineage." },
  { id: 3, name: "Meteor 350", img: "/meteor350.jpg", desc: "Comfort meets character." },
];

function GearNavbar({ onOpen, onLinkClick, refs }) {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-11/12 max-w-6xl z-50">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="frosted rounded-3xl px-6 py-3 flex items-center justify-between shadow-lg border-brass/30 backdrop-blur-lg"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.2 }}
            className="p-2 rounded-full border border-brass/40 transition-transform"
          >
            <GiGearHammer className="w-6 h-6 text-brass" />
          </motion.div>
          <div className="text-xl font-vintage tracking-wide">Royal Enfield</div>
        </div>
        <ul className="hidden md:flex gap-6 font-mono text-sm">
          <li
            className="hover:text-brass transition cursor-pointer"
            onClick={() => onLinkClick(refs.homeRef)}
          >
            Home
          </li>
          <li
            className="hover:text-brass transition cursor-pointer"
            onClick={() => onLinkClick(refs.modelsRef)}
          >
            Models
          </li>
          <li
            className="hover:text-brass transition cursor-pointer"
            onClick={() => onLinkClick(refs.historyRef)}
          >
            History
          </li>

          <li
            className="hover:text-brass transition cursor-pointer"
            onClick={() => onLinkClick(refs.galleryRef)}
          >
            Gallery
          </li>
          <li
            className="hover:text-brass transition cursor-pointer"
            onClick={() => onLinkClick(refs.contactRef)}
          >
            Contact
          </li>
        </ul>
        <div>
          <button onClick={onOpen} aria-label="open menu">
            <FiMenu className="w-6 h-6 text-brass" />
          </button>
        </div>
      </motion.nav>
    </header>
  );
}



function VintageSidebar({ open, onClose, onLinkClick, refs }) {
  const [active, setActive] = useState(null);

  const links = [
    { label: "Showroom", ref: refs.homeRef, icon: <FaMotorcycle /> },
    { label: "Models", ref: refs.modelsRef, icon: <GiGearHammer /> },
    { label: "History", ref: refs.historyRef, icon: <FiX /> },
    { label: "Gallery", ref: refs.galleryRef, icon: <FiX /> },
    { label: "Contact", ref: refs.contactRef, icon: <FaMotorcycle /> },
  ];

  const handleClick = (link, index) => {
    setActive(index);
    onLinkClick(link.ref);
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Overlay */}
      {open && (
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}

      {/* Sidebar panel */}
      <motion.div
        initial={{ x: -400, opacity: 0 }}
        animate={{ x: open ? 0 : -400, opacity: open ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 25 }}
        className="absolute left-0 top-0 h-full w-80 p-8 rounded-r-3xl shadow-2xl bg-gradient-to-b from-[#111] to-[#1a1a1a] border-l-4 border-brass/60 backdrop-blur-lg overflow-hidden pointer-events-auto"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-vintage text-3xl text-brass tracking-wide neon-flicker">
            Garage Drawer
          </h3>
          <button
            onClick={onClose}
            className="text-3xl text-brass hover:text-yellow-400 transition-all duration-300 animate-pulse"
          >
            <FiX />
          </button>
        </div>

        {/* Links */}
        <nav className="flex flex-col gap-6 relative z-10">
          {links.map((link, i) => (
            <motion.div
              key={i}
              onClick={() => handleClick(link, i)}
              className="flex items-center gap-4 cursor-pointer"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ x: 5 }}
            >
              {/* Icon */}
              <motion.div
                className={`p-2 rounded-full border border-brass/50 text-brass flex items-center justify-center shadow-sm`}
                whileHover={{
                  scale: 1.2,
                  rotate: 15,
                  boxShadow: "0 0 15px #FFD700",
                }}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                {link.icon}
              </motion.div>

              {/* Link text */}
              <motion.span
                className={`font-mono text-lg relative cursor-pointer ${
                  active === i ? "text-yellow-400 font-bold scale-105" : "text-brass"
                } neon-flicker`}
                animate={{ opacity: [1, 0.85, 1, 0.9, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-yellow-400 opacity-50 rounded animate-flicker"></span>
              </motion.span>
            </motion.div>
          ))}
        </nav>

        {/* Footer neon glow bar */}
        <div className="absolute bottom-8 left-0 w-full h-1 bg-gradient-to-r from-yellow-400/60 via-brass/40 to-yellow-400/60 rounded animate-glow"></div>

        {/* Background floating neon particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(10)].map((_, idx) => (
            <motion.div
              key={idx}
              className="w-2 h-2 bg-yellow-400 rounded-full absolute"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -5, 0],
                x: [0, 5, 0],
                opacity: [0.7, 0.2, 0.7],
              }}
              transition={{
                repeat: Infinity,
                duration: 4 + Math.random() * 3,
                delay: idx * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}


function RetroCard({ item }) {
  return (
    <motion.article
      whileHover={{
        scale: 1.05,
        rotate: 1,
        borderColor: "#FFD700",      // Yellow border
        boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)" // Yellow glow
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="frosted p-4 rounded-2xl border border-brass/20 shadow-md tilt cursor-pointer transition-colors duration-300"
    >
      <div className="overflow-hidden rounded-lg">
        <motion.img
          whileHover={{ scale: 1.1 }}
          src={item.img}
          alt={item.name}
          className="w-full object-cover h-48 sepia-img flicker rounded-lg"
        />
      </div>
      <h4 className="mt-3 font-vintage text-xl">{item.name}</h4>
      <p className="text-sm font-mono mt-2">{item.desc}</p>
      <div className="mt-4 flex gap-3">
        {["Explore", "Specs"].map((b, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.1 }}
            className="px-4 py-2 border rounded-full text-sm font-mono hover:shadow-[0_0_10px_#f0c36d] transition-colors duration-300"
          >
            {b}
          </motion.button>
        ))}
      </div>
    </motion.article>
  );
}


function WildWestCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="my-8">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
        }}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {models.map((m, i) => {
          const isActive = i === activeIndex;
          return (
            <SwiperSlide key={m.id}>
              <motion.div
                className="grid md:grid-cols-2 gap-4 md:gap-6 items-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <motion.img
                  src={m.img}
                  alt="slide"
                  className="w-full h-60 sm:h-80 object-cover rounded-lg sepia-img transition-all duration-500"
                  animate={{
                    scale: isActive ? 1.05 : 1,
                    boxShadow: isActive
                      ? "0 0 20px #FFD700"
                      : "0 0 0px transparent",
                  }}
                  transition={{ duration: 0.5 }}
                />
                <div>
                  <h3 className="text-2xl sm:text-3xl font-vintage">{m.name}</h3>
                  <p className="mt-2 sm:mt-3 font-mono">{m.desc}</p>
                  <div className="mt-4 flex gap-3 flex-wrap">
                    {["Ride", "Details"].map((b, i) => (
                      <motion.button
                        key={i}
                        whileHover={{
                          scale: 1.1,
                          color: "#FFD700",
                          borderColor: "#FFD700",
                          boxShadow: "0 0 10px #FFD700",
                        }}
                        className="px-4 py-2 border border-brass rounded-full text-brass font-mono transition-all duration-300"
                      >
                        {b}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}


function ParallaxHero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tx = useTransform(x, (v) => v / 30);
  const ty = useTransform(y, (v) => v / 30);

  return (
    <motion.section
      className="min-h-[70vh] flex items-center"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        x.set(e.clientX - cx);
        y.set(e.clientY - cy);
      }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <motion.div
  style={{ x: tx, y: ty }}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="frosted p-8 rounded-3xl border border brown hover:shadow-[0_0_15px_#f0c36d] transition-shadow duration-300"

>
  <img src="/logo-wheel.png" alt="logo" className="w-28 h-28 inline-block animate-spin-slow" />
  <h1 className="text-4xl font-vintage mt-4">The Vintage Webverse — Royal Enfield</h1>
  <p className="mt-3 font-mono">Step into a sepia-drenched ride. Timeless metal, timeless soul.</p>
  <div className="mt-6">
    <motion.button whileHover={{ scale: 1.1 }} className="px-5 py-3 rounded-full border">
      Discover Models
    </motion.button>
  </div>
</motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="hidden md:block">
   <motion.div
  initial={{ opacity: 0, x: -50 }}                    // Start slightly left
  whileInView={{ opacity: 1, x: "calc(50vw - 288px)" }} // Move until navbar ends
  transition={{ duration: 1.2, ease: "easeOut" }}
  className="hidden md:block relative"
>
  <img
    src="/hero-bike.jpg"
    alt="hero"
    className="rounded-2xl sepia-img hero-glow"
  />
</motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

// Creative Timeline
function HistoryTimeline() {
  const entries = [
    { year: "1901", title: "Founding", body: "Royal Enfield was born with a legacy." },
    { year: "1948", title: "The Bullet", body: "Introduction of the iconic Bullet and their models." },
    { year: "1965", title: "Global Expansion", body: "Royal Enfield bikes reach new markets." },
    { year: "2020", title: "Classic Revival", body: "Modern Classic 350 launched with retro vibes." },
  ];

  return (
    <section className="py-12 relative">
      <h2 className="text-3xl font-vintage text-center mb-12">History Timeline</h2>
      <div className="max-w-5xl mx-auto relative">
        <div className="absolute left-1/2 -translate-x-1/2 w-1 bg-brass h-full"></div>
        {entries.map((e, i) => (
          <motion.div
            key={i}
            className={`flex items-center w-full mb-12 ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-brass/20 p-6 rounded-2xl shadow-lg relative max-w-sm">
              <div className="absolute -left-3 top-6 w-6 h-6 bg-brass rounded-full border border-white"></div>
              <h4 className="font-vintage text-xl">{e.title}</h4>
              <p className="text-sm font-mono mt-2">{e.body}</p>
              <span className="absolute -top-6 right-4 text-brass font-vintage text-lg">{e.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
// ---------------------- UNIQUE GALLERY ----------------------
function VintageRidersGallery() {
  return (
    <section
      id="gallery"
      className="py-16 relative overflow-hidden"
    >
      <h2 className="text-3xl font-vintage text-center mb-12 neon-flicker">
        Riders’ Wall of Fame
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {riders.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: i * 0.15,
              ease: "easeOut",
            }}
            animate={{
              y: [0, -10, 0], // floating up & down
            }}
            transition={{
              repeat: Infinity,
              duration: 6,
              ease: "easeInOut",
              delay: i * 0.3, // stagger drift for cinematic feel
            }}
            whileHover={{
              scale: 1.08,
              rotate: (Math.random() - 0.5) * 12,
              boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)",
            }}
            className="relative p-3 bg-white/10 backdrop-blur-md border border-[#8B4513] rounded-xl shadow-xl hover:shadow-2xl transition"
          >
            <img
              src={r.img}
              alt={r.caption}
              className="rounded-lg sepia-img w-full h-40 object-cover"
            />
            <p className="text-center mt-2 text-sm font-mono text-brown/90">
              {r.caption}
            </p>
            <span className="absolute top-2 right-2 text-brass rotate-12 text-xs">
              ★
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}



function ContactVintage() {
  return (
    <section className="py-12">
      <motion.div
        className="max-w-3xl mx-auto frosted p-6 rounded-xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl font-vintage mb-4">Contact</h3>
        <form className="grid gap-4">
          <label className="font-mono">Name</label>
          <input className="p-3 rounded-md border" />
          <label className="font-mono">Email</label>
          <input className="p-3 rounded-md border" />
          <label className="font-mono">Message</label>
          <textarea className="p-3 rounded-md border" rows={5}></textarea>
          <motion.button whileHover={{ scale: 1.1 }} className="px-4 py-2 rounded-full border">
            Send
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}

function FooterTales() {
  return (
    <footer className="py-8 text-center font-mono text-sm">
      <p className="typewriter">&copy; 2024 Royal Enfield Vintage. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const homeRef = useRef(null);
  const modelsRef = useRef(null);
  const historyRef = useRef(null);
  const galleryRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setSidebarOpen(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="grain" />
      <GearNavbar
  onOpen={() => setSidebarOpen(true)}
  onLinkClick={scrollToSection}
  refs={{ homeRef, modelsRef, historyRef, galleryRef, contactRef }}
/>

<VintageSidebar
  open={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
  onLinkClick={scrollToSection}
  refs={{ homeRef, modelsRef, historyRef, galleryRef, contactRef }}
/>
      <main className="pt-28">
        <section ref={homeRef}>
          <ParallaxHero />
        </section>

        <section ref={modelsRef} className="max-w-6xl mx-auto py-8 px-4">
          <h2 className="text-2xl font-vintage mb-4">Models</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {models.map((m) => <RetroCard key={m.id} item={m} />)}
          </div>
        </section>

        <section ref={historyRef} className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-vintage mb-4">Showcase</h2>
          <WildWestCarousel />
          <HistoryTimeline />
        </section>

        {/* Add the gallery here */}
<section ref={galleryRef} className="max-w-6xl mx-auto px-4">
  <VintageRidersGallery />
</section>

        <section ref={contactRef}>
          <ContactVintage />
        </section>

        <FooterTales />
      </main>
    </div>
  );
}
