import React, { useState, useRef, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { GiGearHammer } from "react-icons/gi";
import { motion, useMotionValue } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { FaMotorcycle } from "react-icons/fa";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./App.css";
import "./vintage.css"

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

const categories = [
  {
    key: "adventure",
    title: "Adventure",
    models: [
      { id: "himalayan-450", name: "Himalayan 450", img: "/himalayan.png", desc: "Explorer-ready, off-road soul." },
      { id: "scram-440", name: "Scram 440", img: "/scram.png", desc: "Urban + trail, nimble & rugged." },
      { id: "bear-650", name: "Bear 650", img: "/bear.png", desc: "Upcoming — heavyweight adventurer." },
    ],
  },
  {
    key: "cruiser",
    title: "Cruiser",
    models: [
      { id: "meteor-350", name: "Meteor 350", img: "/meteor.png", desc: "Comfortable cruising, refined." },
      { id: "super-meteor-650", name: "Super Meteor 650", img: "/super meteor 650.png", desc: "Bigger touring cruiser." },
    ],
  },
  {
    key: "heritage",
    title: "Heritage",
    models: [
      { id: "classic-350", name: "Classic 350", img: "/classic 350.png", desc: "Timeless design, modern heart." },
      { id: "bullet-350", name: "Bullet 350", img: "/bullet 350.png", desc: "Raw, roaring lineage." },
      { id: "classic-650", name: "Classic 650", img: "/classic 650.png", desc: "Bigger classic with character." },
    ],
  },
  {
    key: "pure-sport",
    title: "Pure Sport",
    models: [
      { id: "continental-gt-650", name: "Continental GT 650", img: "/continental gt.png", desc: "Cafe-racer spirit, sharp handling." },
    ],
  },
  {
    key: "roadster",
    title: "Roadster",
    models: [
      { id: "hunter-350", name: "Hunter 350", img: "/hunter.png", desc: "Lightweight roadster, eager to ride." },
      { id: "interceptor-650", name: "Interceptor 650", img: "/interceptor.png", desc: "Twin heart, road devourer." },
      { id: "shotgun-650", name: "Shotgun 650", img: "/shotgun.png", desc: "Aggressive roadster stance." },
      { id: "guerrilla-450", name: "Guerrilla 450", img: "/guerilla.png", desc: "Compact, punchy, spirited." },
    ],
  },
];

const allModels = categories.flatMap((c) => c.models);

function GearNavbar({ onOpen, onLinkClick, refs }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
      } else {
        // Scrolling up or at top
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-4 left-1/2 -translate-x-1/2 w-11/12 max-w-6xl z-50 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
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
            onClick={() => onLinkClick(refs.chroniclesRef)}
          >
            Chronicles
          </li>
          <li
            className="hover:text-brass transition cursor-pointer"
            onClick={() => onLinkClick(refs.contactRef)}
          >
            Workshop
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
    { label: "Chronicles", ref: refs.chroniclesRef, icon: <FaMotorcycle /> },
    { label: "Workshop", ref: refs.contactRef, icon: <FaMotorcycle /> },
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
      className="frosted p-4 rounded-2xl vintage-border shadow-md tilt cursor-pointer transition-colors duration-300"
    >
      <div className="p-1 rounded-lg bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617]">
        <div className="overflow-hidden rounded-lg bg-black/8">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={item.img}
              alt={item.name}
              className="w-full object-cover h-48 sepia-img flicker rounded-lg vintage-corner-effect vintage-border"
            />
        </div>
      </div>
      <h4 className="mt-3 font-vintage text-xl">{item.name}</h4>
      <p className="text-sm font-mono mt-2">{item.desc}</p>
      {/* action buttons removed as requested */}
    </motion.article>
  );
}


function WildWestCarousel({ modelsList = allModels, onActiveChange, singleView = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    onActiveChange && onActiveChange(activeIndex);
  }, [activeIndex, onActiveChange]);

  return (
    <div className="my-8">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        loop={!singleView}
        onSwiper={(s) => setSwiperInstance(s)}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {modelsList.map((m, i) => {
          const isActive = i === activeIndex;
          return (
            <SwiperSlide key={m.id}>
              <motion.div
                className={singleView ? `relative flex flex-col items-center gap-6 p-6 rounded-[28px] bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#CD853F] ${isActive ? 'ring-12 ring-yellow-400/60 shadow-[0_40px_120px_rgba(255,204,0,0.28)]' : 'shadow-md'}` : "grid md:grid-cols-2 gap-4 md:gap-6 items-center"}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className={singleView ? `relative p-1 rounded-lg bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617] w-full transition-all duration-300 hover:p-[3px] hover:bg-gradient-to-r hover:from-yellow-400 hover:via-yellow-300 hover:to-yellow-500 ${isActive ? 'ring-4 ring-yellow-400/40 shadow-[0_0_30px_rgba(255,215,0,0.12)]' : ''}` : `p-1 rounded-lg bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617] w-full hover:ring-2 hover:ring-yellow-300/50 transition-all duration-300 ${isActive ? 'ring-2 ring-yellow-300/30' : ''}`}>
                  <div className="overflow-hidden rounded-lg bg-black/8">
                    <motion.img
                      src={m.img}
                      alt={m.name}
                      className={singleView ? `w-full h-48 md:h-[520px] lg:h-[600px] object-contain rounded-lg sepia-img vintage-corner-effect transition-all duration-600 ${isActive ? 'scale-102 shadow-2xl' : ''}` : `w-full h-72 sm:h-80 lg:h-96 object-cover rounded-lg sepia-img vintage-corner-effect transition-all duration-500 ${isActive ? 'scale-105 shadow-2xl' : ''}`}
                      animate={{
                        scale: isActive ? (singleView ? 1.02 : 1.05) : 1,
                        boxShadow: isActive
                          ? "0 0 30px rgba(255, 200, 50, 0.28)"
                          : "0 0 0px transparent",
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
                <div className={singleView ? "w-full max-w-3xl text-center" : ""}>
                  <h3 className="text-2xl sm:text-3xl font-vintage">{m.name}</h3>
                  <motion.p className="mt-2 sm:mt-3 font-mono" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    {m.desc}
                  </motion.p>
                  {/* action buttons removed */}
                </div>
              </motion.div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Thumbnails */}
      <div className="mt-4 flex gap-3 overflow-x-auto py-2">
        {modelsList.map((m, i) => (
          <button
            key={m.id}
            onClick={() => swiperInstance?.slideToLoop(i)}
            className={`flex-none rounded-md overflow-hidden ${i === activeIndex ? 'border-2 border-yellow-400 shadow-[0_0_18px_rgba(255,215,0,0.22)]' : 'border border-brass/30'}`}
            style={{ width: 110 }}
          >
            <div className={`p-1 rounded-md bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617] w-[108px] ${i === activeIndex ? 'ring-2 ring-yellow-400/60' : ''}`}>
              <div className="overflow-hidden rounded-md bg-black/8 w-[108px] h-20">
                <img src={m.img} alt={m.name} className="w-full h-20 object-cover sepia-img vintage-corner-effect" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Single-view controls and indicator */}
      {singleView && (
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex items-center gap-4">
            <button onClick={() => swiperInstance?.slidePrev()} className="px-3 py-2 rounded-full border border-brass font-mono">Prev</button>
            <div className="text-sm text-brass/90 font-mono">{modelsList[activeIndex]?.name}</div>
            <button onClick={() => swiperInstance?.slideNext()} className="px-3 py-2 rounded-full border border-brass font-mono">Next</button>
          </div>
        </div>
      )}

      {/* parent updated via effect */}
    </div>
  );
}


function CategoryTabs({ selected, setSelected }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {categories.map((c) => (
        <motion.button
          key={c.key}
          onClick={() => setSelected(c.key)}
          whileHover={{ scale: 1.05 }}
          className={`px-4 py-2 rounded-full border font-mono transition-colors duration-200 ${
            selected === c.key ? "bg-brass text-black border-brass" : "text-brass/80 border-brass/30"
          }`}
        >
          {c.title}
        </motion.button>
      ))}
    </div>
  );
}


function FeaturedSpotlight({ model }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useTransform(x, (v) => v / 30);
  const rotateX = useTransform(y, (v) => -v / 30);

  if (!model) return null;

  return (
    <section className="my-8">
      <motion.div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - rect.left - rect.width / 2);
          y.set(e.clientY - rect.top - rect.height / 2);
        }}
        style={{ rotateY, rotateX }}
        className="frosted p-6 rounded-3xl border border-brass/20 shadow-2xl overflow-hidden relative"
      >
        <div className="md:flex items-center gap-6">
          <div className="p-1 rounded-lg bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617] md:w-1/2 w-full">
            <div className="overflow-hidden rounded-lg bg-black/8">
              <motion.img
                src={model.img}
                alt={model.name}
                className="w-full h-72 object-cover rounded-lg sepia-img hero-glow"
                style={{ rotateY, rotateX }}
                transition={{ type: "spring", stiffness: 150, damping: 18 }}
              />
            </div>
          </div>

          <div className="mt-4 md:mt-0 md:flex-1">
            <h3 className="text-3xl font-vintage">{model.name}</h3>
            <p className="mt-3 font-mono text-brass/90">{model.desc}</p>
            {/* action buttons removed as requested */}

            <div className="mt-6 text-sm font-mono text-brass/70">
              <span className="inline-block mr-3">Vintage feel: sepia, film grain, and soft glow</span>
            </div>
          </div>
        </div>

        {/* decorative film grain */}
        <div className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-20 bg-gradient-to-b from-transparent via-black/5 to-black/20" />
      </motion.div>
    </section>
  );
}


function DynamicVintageHero({ onDiscoverModels, onExploreGallery }) {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Ride the Legend — Royal Enfield";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center sepia-img hero-bg" />
      <div className="absolute inset-0 bg-black/50" />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-brass rounded-full"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            opacity: 0
          }}
          animate={{
            y: [null, -20, null],
            opacity: [0, 1, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4
          }}
        />
      ))}

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <img src="/logo-wheel.png" alt="logo" className="w-24 h-24 mx-auto animate-spin-slow" />
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-vintage text-white mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {displayText}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl font-mono text-brass mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          Step into a sepia-drenched ride. Timeless metal, timeless soul.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.button
            onClick={onDiscoverModels}
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-brass text-black font-mono text-lg shadow-lg cursor-pointer"
          >
            Discover Models
          </motion.button>
          <motion.button
            onClick={onExploreGallery}
            whileHover={{ scale: 1.1, borderColor: "#FFD700", boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border-2 border-brass text-brass font-mono text-lg cursor-pointer"
          >
            Explore Gallery
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// Epic Royal Enfield Journey Timeline
function HistoryTimeline() {
  const milestones = [
    {
      year: "1901",
      title: "The Birth of Legend",
      body: "Royal Enfield emerges from the fires of Redditch, England - a brand forged in the heart of the industrial revolution.",
      icon: "🏭",
      color: "from-amber-700 to-yellow-600",
      bike: "🚲"
    },
    {
      year: "1948",
      title: "The Bullet Era Begins",
      body: "The iconic Bullet 350cc motorcycle roars to life, becoming the longest continuously produced motorcycle in history.",
      icon: "💥",
      color: "from-orange-800 to-amber-700",
      bike: "🏍️"
    },
    {
      year: "1965",
      title: "Conquering New Horizons",
      body: "Royal Enfield expands globally, carrying the torch of British engineering to riders across continents.",
      icon: "🌍",
      color: "from-stone-600 to-amber-800",
      bike: "🗺️"
    },
    {
      year: "2020",
      title: "Modern Classic Revival",
      body: "The Classic 350 returns with retro soul and modern heart, bridging timeless design with contemporary performance.",
      icon: "⚡",
      color: "from-yellow-700 to-orange-600",
      bike: "🚀"
    },
  ];
  

  return (
    <section className="py-20 relative overflow-hidden vintage-timeline-section">
      {/* Vintage Film Grain Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brass/5 to-transparent opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-amber-900/10 via-transparent to-sepia/10" />
      <div className="absolute inset-0 sepia-film-overlay opacity-20" />

      {/* Vintage Color Grading */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/5 via-transparent to-brown-900/10" />
      <div className="absolute inset-0 vintage-color-filter" />

      {/* Floating Motorcycle Silhouettes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-10"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 2) * 40}%`,
          }}
          animate={{
            x: [0, 20, 0],
            y: [0, -10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          🏍️
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-vintage mb-4 bg-gradient-to-r from-brass via-yellow-400 to-brass bg-clip-text text-transparent">
            The Royal Enfield Odyssey
          </h2>
          <p className="text-xl font-mono text-brass/80 max-w-2xl mx-auto">
            A century of engineering excellence, from Redditch workshops to global highways
          </p>
        </motion.div>

        {/* Timeline Road */}
        <div className="relative">
          {/* Road Surface */}
          <div className="absolute left-1/2 -translate-x-1/2 w-4 h-full bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 rounded-lg shadow-2xl">
            {/* Road Markings */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-400/20 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-yellow-400/60 animate-pulse" />
          </div>

          {/* Right Side Decorative Elements */}
          <div className="absolute right-8 top-0 h-full w-80 pointer-events-none">
            {/* Vintage Road Signs */}
            {milestones.map((milestone, i) => (
              <motion.div
                key={`sign-${i}`}
                className="absolute"
                style={{ top: `${15 + i * 22}%` }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: i * 0.3 }}
              >
                <div className="bg-gradient-to-br from-red-600 to-red-800 p-3 rounded-lg shadow-lg border-2 border-yellow-400 transform rotate-6">
                  <div className="text-white font-vintage text-xs text-center">
                    <div className="text-yellow-300 text-lg">📍</div>
                    {milestone.year}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Achievement Badges */}
            <motion.div
              className="absolute top-10 right-0"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="bg-gradient-to-br from-amber-600 to-yellow-700 p-4 rounded-full shadow-2xl border-4 border-white">
                <div className="text-black font-vintage text-sm text-center">
                  <div className="text-2xl">🏆</div>
                  <div>Century</div>
                  <div>Old</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-1/3 right-4"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <div className="bg-gradient-to-br from-stone-700 to-amber-800 p-4 rounded-full shadow-2xl border-4 border-white">
                <div className="text-white font-vintage text-sm text-center">
                  <div className="text-2xl">🌍</div>
                  <div>Global</div>
                  <div>Reach</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-1/3 right-0"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className="bg-gradient-to-br from-orange-800 to-amber-900 p-4 rounded-full shadow-2xl border-4 border-white">
                <div className="text-white font-vintage text-sm text-center">
                  <div className="text-2xl">⚡</div>
                  <div>Modern</div>
                  <div>Legacy</div>
                </div>
              </div>
            </motion.div>

            {/* Vintage Speedometer */}
            <motion.div
              className="absolute bottom-10 right-8"
              initial={{ opacity: 0, rotate: -180 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 2 }}
            >
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-800 to-black rounded-full border-4 border-brass shadow-2xl">
                  <div className="absolute inset-2 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-yellow-400 font-vintage text-xs">120+</div>
                      <div className="text-white font-mono text-xs">Years</div>
                    </div>
                  </div>
                  {/* Speedometer markings */}
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-400 rounded-full"></div>
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-400 rounded-full"></div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-400 rounded-full"></div>
                  <div className="absolute top-1/2 left-2 -translate-y-1/2 w-1 h-1 bg-yellow-400 rounded-full"></div>
                  <div className="absolute top-1/2 right-2 -translate-y-1/2 w-1 h-1 bg-yellow-400 rounded-full"></div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-0.5 bg-red-500 origin-left transform rotate-45"></div>
              </div>
            </motion.div>

            {/* Floating Legacy Elements */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`legacy-${i}`}
                className="absolute text-2xl"
                style={{
                  right: `${10 + (i % 3) * 20}%`,
                  top: `${20 + i * 10}%`,
                }}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, 0],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              >
                {['🏭', '⚙️', '🔧', '🛠️', '🚀', '🌟', '💎', '🎯'][i]}
              </motion.div>
            ))}
          </div>

          {/* Journey Markers */}
          {milestones.map((milestone, i) => (
            <motion.div
              key={i}
              className={`relative mb-24 ${i % 2 === 0 ? 'pl-1/2 ml-auto' : 'pr-1/2'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? 100 : -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              {/* Milestone Card */}
              <motion.div
                className={`relative max-w-lg ${i % 2 === 0 ? 'text-left' : 'text-right'}`}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Vintage Stamp Effect */}
                <div className={`absolute -top-4 ${i % 2 === 0 ? '-left-4' : '-right-4'} w-16 h-16 bg-gradient-to-br ${milestone.color} rounded-full shadow-lg border-4 border-white flex items-center justify-center text-2xl transform rotate-12`}>
                  {milestone.icon}
                </div>

                {/* Card Content */}
                <div className="bg-gradient-to-br from-white/10 to-brass/10 backdrop-blur-lg p-8 rounded-3xl vintage-border shadow-2xl relative overflow-hidden vintage-card">
                  {/* Decorative Corner */}
                  <div className={`absolute top-0 ${i % 2 === 0 ? 'left-0' : 'right-0'} w-20 h-20 bg-gradient-to-br ${milestone.color} opacity-20 transform rotate-45 -translate-y-10 ${i % 2 === 0 ? '-translate-x-10' : 'translate-x-10'}`} />

                  {/* Year Badge */}
                  <motion.div
                    className={`inline-block px-4 py-2 bg-gradient-to-r ${milestone.color} text-white font-vintage text-xl rounded-full mb-4 shadow-lg`}
                    animate={{ rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    {milestone.year}
                  </motion.div>

                  <h3 className="text-2xl font-vintage text-brass mb-3">{milestone.title}</h3>
                  <p className="font-mono text-brass/90 leading-relaxed">{milestone.body}</p>

                  {/* Animated Motorcycle */}
                  <motion.div
                    className={`absolute bottom-4 ${i % 2 === 0 ? 'right-4' : 'left-4'} text-3xl`}
                    animate={{
                      x: [0, 10, 0],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.5,
                    }}
                  >
                    {milestone.bike}
                  </motion.div>
                </div>
              </motion.div>

              {/* Road Junction Point */}
              <div className={`absolute top-1/2 ${i % 2 === 0 ? '-left-8' : '-right-8'} w-8 h-8 bg-gradient-to-br ${milestone.color} rounded-full border-4 border-white shadow-lg transform -translate-y-1/2`}>
                <div className="w-full h-full bg-white/20 rounded-full animate-ping" />
              </div>
            </motion.div>
          ))}

        </div>

        {/* Journey Footer */}
        <motion.div
          className="text-center mt-16 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="inline-block p-6 bg-gradient-to-r from-brass/20 via-yellow-400/20 to-brass/20 rounded-2xl border border-brass/30 shadow-lg">
            <p className="font-vintage text-2xl text-brass mb-2">The Journey Continues...</p>
            <p className="font-mono text-brass/80">Every mile written in metal, every story etched in time</p>
          </div>
        </motion.div>

        {/* Road Dust Particles */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-900/20 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}

// ---------------------- EPIC ADVENTURES SECTION ----------------------
function EpicAdventures() {
  const adventures = [
    {
      id: 1,
      title: "Himalayan Odyssey",
      location: "Ladakh, India",
      description: "Conquer the world's highest motorable roads through breathtaking mountain passes and pristine landscapes.",
      distance: "2,500+ km",
      elevation: "5,300m",
      duration: "14 days",
      difficulty: "Extreme",
      image: "/backroyal.jpg", // Using existing image
      highlights: ["Khardung La Pass", "Pangong Lake", "Nubra Valley"],
      icon: "🏔️",
      color: "from-blue-900 to-indigo-800"
    },
    {
      id: 2,
      title: "Coastal Explorer",
      location: "Goa & Karnataka Coast",
      description: "Ride along pristine beaches, through coconut groves, and discover hidden coastal gems.",
      distance: "1,800 km",
      elevation: "Sea Level",
      duration: "10 days",
      difficulty: "Moderate",
      image: "/hero-bike.jpg", // Using existing image
      highlights: ["Goa Beaches", "Western Ghats", "Backwater Routes"],
      icon: "🌊",
      color: "from-cyan-600 to-teal-700"
    },
    {
      id: 3,
      title: "Desert Safari",
      location: "Rajasthan Desert",
      description: "Experience the golden sands, ancient forts, and vibrant culture of the Thar Desert.",
      distance: "1,200 km",
      elevation: "150m",
      duration: "8 days",
      difficulty: "Challenging",
      image: "/super meteor 650.png", // Using existing image
      highlights: ["Jaisalmer Fort", "Sam Sand Dunes", "Blue City"],
      icon: "🏜️",
      color: "from-yellow-700 to-amber-800"
    }
  ];

  const [selectedAdventure, setSelectedAdventure] = useState(0);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-800 to-stone-900" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Floating Adventure Icons */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        >
          {['🏔️', '🌊', '🏜️', '🗻', '🏕️', '🌄', '🛤️', '🌅', '🏞️', '🗺️', '🧭', '🎒'][i]}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-vintage mb-4 bg-gradient-to-r from-brass via-yellow-400 to-brass bg-clip-text text-transparent">
            Epic Adventures Await
          </h2>
          <p className="text-xl font-mono text-brass/80 max-w-3xl mx-auto">
            Discover legendary routes that have shaped Royal Enfield's legacy and created unforgettable stories
          </p>
        </motion.div>

        {/* Adventure Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {adventures.map((adventure, i) => (
            <motion.div
              key={adventure.id}
              className={`relative cursor-pointer group ${selectedAdventure === i ? 'ring-4 ring-yellow-400' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedAdventure(i)}
            >
              {/* Card Background */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-lg border border-brass/20 shadow-2xl">
                {/* Image Overlay */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                  <img
                    src={adventure.image}
                    alt={adventure.title}
                    className="w-full h-full object-cover sepia-img group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <div className="text-3xl">{adventure.icon}</div>
                  </div>
                  <div className="absolute top-4 right-4 z-20">
                    <div className={`px-3 py-1 rounded-full text-xs font-mono text-white bg-gradient-to-r ${adventure.color}`}>
                      {adventure.difficulty}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-vintage text-brass mb-2">{adventure.title}</h3>
                  <p className="text-brass/70 font-mono mb-4">{adventure.location}</p>
                  <p className="text-sm text-brass/80 leading-relaxed mb-4">{adventure.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-yellow-400 font-vintage text-lg">{adventure.distance}</div>
                      <div className="text-xs text-brass/60 font-mono">Distance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-yellow-400 font-vintage text-lg">{adventure.elevation}</div>
                      <div className="text-xs text-brass/60 font-mono">Elevation</div>
                    </div>
                    <div className="text-center">
                      <div className="text-yellow-400 font-vintage text-lg">{adventure.duration}</div>
                      <div className="text-xs text-brass/60 font-mono">Duration</div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {adventure.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-brass/10 text-brass/80 text-xs font-mono rounded-full border border-brass/20"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-400/20 to-brass/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed View */}
        <motion.div
          key={selectedAdventure}
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-gradient-to-r from-gray-800/30 via-brass/5 to-gray-800/30 backdrop-blur-lg rounded-3xl border border-brass/20 p-8 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Image */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={adventures[selectedAdventure].image}
                    alt={adventures[selectedAdventure].title}
                    className="w-full h-96 object-cover sepia-img"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-4xl">
                    {adventures[selectedAdventure].icon}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div>
                <h3 className="text-3xl font-vintage text-brass mb-4">
                  {adventures[selectedAdventure].title}
                </h3>
                <p className="text-brass/70 font-mono mb-2">
                  📍 {adventures[selectedAdventure].location}
                </p>
                <p className="text-brass/80 leading-relaxed mb-6">
                  {adventures[selectedAdventure].description}
                </p>

                {/* Route Stats */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="bg-gradient-to-br from-brass/10 to-yellow-400/10 p-4 rounded-xl border border-brass/20">
                    <div className="text-2xl text-yellow-400 font-vintage mb-1">
                      {adventures[selectedAdventure].distance}
                    </div>
                    <div className="text-sm text-brass/70 font-mono">Total Distance</div>
                  </div>
                  <div className="bg-gradient-to-br from-brass/10 to-yellow-400/10 p-4 rounded-xl border border-brass/20">
                    <div className="text-2xl text-yellow-400 font-vintage mb-1">
                      {adventures[selectedAdventure].duration}
                    </div>
                    <div className="text-sm text-brass/70 font-mono">Duration</div>
                  </div>
                </div>

                {/* Call to Action */}
                <motion.button
                  className="w-full px-8 py-4 bg-gradient-to-r from-brass to-yellow-400 text-black font-vintage text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255, 215, 0, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Plan Your Adventure
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Adventure Quote */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="inline-block p-8 bg-gradient-to-r from-brass/10 via-yellow-400/10 to-brass/10 rounded-2xl border border-brass/30 shadow-lg backdrop-blur-lg">
            <p className="font-vintage text-2xl text-brass mb-2">"The road is not just a path, it's a story waiting to be written."</p>
            <p className="font-mono text-brass/70">— Royal Enfield Adventurers</p>
          </div>
        </motion.div>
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
      <div className="py-16 relative overflow-hidden">
        <h2 className="text-3xl font-vintage text-center mb-12 neon-flicker">
          Riders' Wall of Fame
        </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {riders.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            animate={{
              y: [0, -10, 0], // floating up & down
            }}
            transition={{
              duration: 0.8,
              delay: i * 0.15,
              ease: "easeOut",
              repeat: Infinity,
              repeatType: "loop",
              repeatDelay: 5.2,
            }}
            whileHover={{
              scale: 1.08,
              rotate: (Math.random() - 0.5) * 12,
              boxShadow: "0 0 20px rgba(255, 215, 0, 0.6)",
            }}
            className="relative p-3 bg-white/10 backdrop-blur-md border border-[#8B4513] rounded-xl shadow-xl hover:shadow-2xl transition"
          >
            <div className="p-1 rounded-lg bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617]">
              <div className="overflow-hidden rounded-lg bg-black/8">
                <img
                  src={r.img}
                  alt={r.caption}
                  className="rounded-lg sepia-img w-full h-40 object-cover"
                />
              </div>
            </div>
            <p className="text-center mt-2 text-sm font-mono text-brown/90">
              {r.caption}
            </p>
            <span className="absolute top-2 right-2 text-brass rotate-12 text-xs">
              ★
            </span>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}

// ---------------------- RIDER CHRONICLES SECTION ----------------------
function VintageRiderChronicles() {
  const chronicles = [
    {
      id: 1,
      title: "The Himalayan Calling",
      author: "Rajesh Kumar",
      date: "March 15, 2024",
      excerpt: "At 18,000 feet above sea level, with the wind howling and the engine roaring, I realized this wasn't just a ride—it was a spiritual journey...",
      image: "/ride2.jpg",
      category: "Adventure",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Midnight Thunder",
      author: "Priya Sharma",
      date: "February 28, 2024",
      excerpt: "The Bullet's heartbeat synchronized with mine as we carved through the misty mountain roads at dawn. Every twist revealed a new story...",
      image: "/ride4.jpg",
      category: "Journey",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Desert Whispers",
      author: "Ahmed Hassan",
      date: "January 22, 2024",
      excerpt: "In the vast Thar Desert, where time stands still, the Classic 350 became my companion in solitude. The sand dunes whispered ancient secrets...",
      image: "/ride3.jpg",
      category: "Exploration",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Urban Legends",
      author: "Maya Singh",
      date: "December 10, 2023",
      excerpt: "City streets transformed into my personal racetrack. The Continental GT taught me that adventure isn't about distance, but about attitude...",
      image: "/ride1.jpg",
      category: "Urban",
      readTime: "3 min read"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Vintage Newspaper Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/20 via-transparent to-brown-900/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-sepia/5 via-transparent to-amber-900/5" />

      {/* Floating Newspaper Clippings */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-10"
          style={{
            left: `${15 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            rotate: [0, 5, -5, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 6 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        >
          📰
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Vintage Newspaper Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block p-6 bg-gradient-to-r from-yellow-100/80 via-amber-50/80 to-yellow-100/80 backdrop-blur-sm border-4 border-amber-800/30 shadow-2xl transform rotate-1">
            <h2 className="text-4xl font-vintage text-amber-900 mb-2 tracking-wider">
              Rider Chronicles
            </h2>
            <p className="text-lg font-mono text-amber-800/80 italic">
              "Stories etched in metal, memories forged in motion"
            </p>
            <div className="mt-4 text-xs font-mono text-amber-700/60">
              Vol. CXX • Est. 1901 • The Official Gazette of the Road
            </div>
          </div>
        </motion.div>

        {/* Chronicles Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {chronicles.map((chronicle, i) => (
            <motion.div
              key={chronicle.id}
              className="relative group"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              whileHover={{ y: -5 }}
            >
              {/* Newspaper Card */}
              <div className="bg-gradient-to-br from-yellow-50/90 via-amber-50/90 to-yellow-100/90 backdrop-blur-lg vintage-border shadow-xl transform rotate-1 group-hover:rotate-0 transition-transform duration-300 overflow-hidden">
                {/* Header Strip */}
                <div className="bg-gradient-to-r from-amber-800 to-yellow-800 p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-yellow-100 font-vintage text-sm">{chronicle.category}</span>
                    <span className="text-yellow-200 font-mono text-xs">{chronicle.readTime}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Image */}
                  <div className="relative mb-4 overflow-hidden rounded-lg">
                    <img
                      src={chronicle.image}
                      alt={chronicle.title}
                      className="w-full h-48 object-cover sepia-img group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <div className="absolute top-2 right-2 bg-amber-800/80 text-yellow-100 px-2 py-1 rounded text-xs font-mono">
                      {chronicle.date}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-vintage text-amber-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {chronicle.title}
                  </h3>

                  {/* Author */}
                  <p className="text-sm font-mono text-amber-700/70 mb-3 italic">
                    By {chronicle.author}
                  </p>

                  {/* Excerpt */}
                  <p className="text-amber-800/80 leading-relaxed mb-4 font-mono text-sm">
                    {chronicle.excerpt}
                  </p>

                </div>

                {/* Decorative Border */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600" />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600" />
              </div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-2 -right-2 text-2xl opacity-60"
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
              >
                ✂️
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          
        </motion.div>

        {/* Vintage Footer Quote */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="inline-block p-4 bg-amber-900/10 backdrop-blur-sm border border-amber-800/20 rounded-lg">
            <p className="font-vintage text-lg text-amber-800 italic">
              "The road writes the story, the rider tells the tale"
            </p>
            <p className="font-mono text-sm text-amber-700/60 mt-2">
              — Royal Enfield Gazette
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


function VintageWorkshop() {
  // Workshop-specific bike models with different images
  const workshopBikes = [
    { id: "classic-350-ws", name: "Classic 350", img: "/classic350.png", desc: "Timeless design, modern heart." },
    { id: "bullet-350-ws", name: "Bullet 350", img: "/bullet350.png", desc: "Raw, roaring lineage." },
    { id: "classic-650", name: "Classic 650", img: "/calssic650.png", desc: "Bigger classic with character." },
    { id: "meteor-350-ws", name: "Meteor 350", img: "/meterors.png", desc: "Comfortable cruising, refined." },
    { id: "super-meteor-650", name: "Super Meteor 650", img: "/supermeterors.png", desc: "Bigger touring cruiser." },
    { id: "interceptor-650-ws", name: "Interceptor 650", img: "/interceptors.png", desc: "Twin heart, road devourer." },
    { id: "continental-gt-ws", name: "Continental GT 650", img: "/continental.png", desc: "Cafe-racer spirit, sharp handling." },
    { id: "himalayan-450-ws", name: "Himalayan 450", img: "/himalayans.png", desc: "Explorer-ready, off-road soul." },
    { id: "scram-440-ws", name: "Scram 440", img: "/scrams.png", desc: "Urban + trail, nimble & rugged." },
    { id: "bear-650", name: "Bear 650", img: "/bears.png", desc: "Upcoming — heavyweight adventurer." },
    { id: "hunter-350-ws", name: "Hunter 350", img: "/hunters.png", desc: "Lightweight roadster, eager to ride." },
    { id: "shotgun-650", name: "Shotgun 650", img: "/shotguns.png", desc: "Aggressive roadster stance." },
      { id: "guerrilla-450", name: "Guerrilla 450", img: "/guerillas.png", desc: "Compact, punchy, spirited." },
  ];

  const [selectedColor, setSelectedColor] = useState('classic');
  const [selectedBike, setSelectedBike] = useState(workshopBikes[0]);
  const [isPainting, setIsPainting] = useState(false);
  const [isEraser, setIsEraser] = useState(false);

  const colors = [
    { id: 'classic', name: 'Classic Black', color: "#1a1a1a" },
    { id: 'brass', name: 'Vintage Brass', color: "#B87333" },
    { id: 'red', name: 'Cherry Red', color: "#DC143C" },
    { id: 'green', name: 'Forest Green', color: "#228B22" },
    { id: 'blue', name: 'Royal Blue', color: "#4169E1" },
    { id: 'purple', name: 'Purple', color: "#6b2f5dff" },
    { id: 'silver', name: 'Chrome Silver', color: "#C0C0C0" },
    { id: 'orange', name: 'Burnt Orange', color: "#FF4500" },
    { id: 'violet', name: 'Violet', color: "#543672ff" },
    { id: 'gold', name: 'Golden Glow', color: "#FFD700" },
    { id: 'turquoise', name: 'Vintage Turquoise', color: "#40E0D0" },
    { id: 'brown', name: 'Rich Brown', color: "#800020" },
    { id: 'navy', name: 'Deep Navy', color: "#000080" },
    { id: 'copper', name: 'Antique Copper', color: "#C87533" },
    { id: 'teal', name: 'Classic Teal', color: "#008080" },
    { id: 'sage', name: 'Sage Green', color: "#9CAF88" }
  ];

  const dragX = useMotionValue(typeof window !== 'undefined' && window.innerWidth < 768 ? 50 : 154);
  const dragY = useMotionValue(typeof window !== 'undefined' && window.innerWidth < 768 ? 100 : 112);
  const workshopRef = useRef(null);
  const bikePreviewRef = useRef(null);
  const canvasRef = useRef(null);

  // Initialize canvas when component mounts or bike changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      // Set canvas size to match container
      const container = canvas.parentElement;
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [selectedBike]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const getDragConstraints = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      // On mobile, constrain to bike preview area only
      if (bikePreviewRef?.current) {
        const rect = bikePreviewRef.current.getBoundingClientRect();
        const workshopRect = workshopRef.current?.getBoundingClientRect();
        if (workshopRect) {
          return {
            left: rect.left - workshopRect.left,
            right: rect.right - workshopRect.left - 80, // 80px for circle size
            top: rect.top - workshopRect.top,
            bottom: rect.bottom - workshopRect.top - 80
          };
        }
      }
      // Fallback for mobile - position within typical bike preview area
      return { left: 20, right: 350, top: 80, bottom: 400 };
    } else {
      // Desktop: allow dragging anywhere in workshop section
      if (workshopRef?.current) {
        const rect = workshopRef.current.getBoundingClientRect();
        return {
          left: 0,
          right: rect.width - 64,
          top: 0,
          bottom: rect.height - 64
        };
      }
      return { left: 0, right: 256, top: 0, bottom: 176 };
    }
  };

  return (
    <section ref={workshopRef} className="py-16 relative overflow-hidden border-8 border-amber-800 rounded-3xl mx-4 md:mx-8 lg:mx-16 shadow-2xl bg-black/20">
      {/* CRT Screen Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1810] via-[#3d2518] to-[#1a0f0a] rounded-3xl" />
      <div className="absolute inset-2 bg-black/50 rounded-2xl" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-brass/30 rounded-full animate-spin-slow" />
        <div className="absolute top-20 right-20 w-24 h-24 border-4 border-brass/20 rounded-full animate-spin-reverse" />
        <div className="absolute bottom-20 left-1/4 w-20 h-20 border-4 border-brass/25 rounded-full animate-spin-slow" />
      </div>

      {/* Floating Tools */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            opacity: 0
          }}
          animate={{
            y: [null, -30, null],
            rotate: [0, 360],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        >
          {['🔧', '⚒️', '🛠️', '🔨', '📏', '⚙️', '🪛', '🔩'][i]}
        </motion.div>
      ))}



      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-4xl font-vintage text-center mb-6 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Vintage Workshop – Craft Your Legacy
        </motion.h2>

        <motion.p
          className="text-xl font-mono text-center mb-12 text-brass"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Choose your bike. Pick a color. Paint it yourself...
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bike Selection Grid */}
          <motion.div
            className="relative space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="frosted p-6 rounded-3xl border border-brass/20 shadow-2xl">
              <h3 className="text-xl font-vintage text-brass mb-4 text-center">Choose Your Bike</h3>
              <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {workshopBikes.map((bike) => (
                  <motion.button
                    key={bike.id}
                    onClick={() => setSelectedBike(bike)}
                    className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                      selectedBike.id === bike.id
                        ? 'border-yellow-400 bg-yellow-400/10 shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                        : 'border-brass/30 hover:border-brass/60'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="p-1 rounded-lg bg-gradient-to-r from-[#6b3d1d] via-[#caa76a] to-[#3b2617] mb-2">
                      <div className="overflow-hidden rounded-md bg-black/8">
                        <img
                          src={bike.img}
                          alt={bike.name}
                          className="w-full h-16 object-cover sepia-img vintage-corner-effect rounded-md"
                        />
                      </div>
                    </div>
                    <span className="text-xs font-mono text-brass block text-center leading-tight">{bike.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="frosted p-6 rounded-3xl border border-brass/20 shadow-2xl">
              <h3 className="text-xl font-vintage text-brass mb-4 text-center">Choose Your Color</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                {colors.map((color) => (
                  <motion.button
                    key={color.id}
                    onClick={() => setSelectedColor(color.id)}
                    className={`p-3 md:p-4 rounded-xl border-2 font-mono text-white text-xs md:text-sm transition-all duration-300 ${
                      selectedColor === color.id
                        ? 'border-yellow-400 bg-yellow-400/10 shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                        : 'border-brass/30 hover:border-brass/60'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className="w-6 h-6 md:w-8 md:h-8 rounded-full mx-auto mb-1 md:mb-2 border-2 border-white/20"
                      style={{ backgroundColor: color.color }}
                    />
                    <span className="block text-center leading-tight">{color.name}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bike Preview */}
          <motion.div
            ref={bikePreviewRef}
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="frosted p-8 rounded-3xl border border-brass/20 shadow-2xl">
              <div className="relative">
<div className="vintage-vignette">
  <img
    src={selectedBike.img}
    alt="Custom Bike"
    className="w-full h-80 object-contain vintage-img"
  />
</div>
                {/* Painting Canvas Overlay */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full cursor-crosshair rounded-lg"
                  style={{ mixBlendMode: 'multiply', opacity: 0.8 }}
                  onMouseDown={(e) => {
                    setIsPainting(true);
                    const canvas = canvasRef.current;
                    const ctx = canvas.getContext('2d');
                    const rect = canvas.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    ctx.beginPath();
                    ctx.arc(x, y, isEraser ? 15 : 10, 0, Math.PI * 2);
                    if (isEraser) {
                      ctx.globalCompositeOperation = 'destination-out';
                      ctx.fill();
                      ctx.globalCompositeOperation = 'source-over';
                    } else {
                      ctx.fillStyle = colors.find(c => c.id === selectedColor)?.color || '#1a1a1a';
                      ctx.fill();
                    }
                  }}
                  onMouseMove={(e) => {
                    if (!isPainting) return;
                    const canvas = canvasRef.current;
                    const ctx = canvas.getContext('2d');
                    const rect = canvas.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    ctx.beginPath();
                    ctx.arc(x, y, isEraser ? 12 : 8, 0, Math.PI * 2);
                    if (isEraser) {
                      ctx.globalCompositeOperation = 'destination-out';
                      ctx.fill();
                      ctx.globalCompositeOperation = 'source-over';
                    } else {
                      ctx.fillStyle = colors.find(c => c.id === selectedColor)?.color || '#1a1a1a';
                      ctx.fill();
                    }
                  }}
                  onMouseUp={() => setIsPainting(false)}
                  onMouseLeave={() => setIsPainting(false)}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    setIsPainting(true);
                    const canvas = canvasRef.current;
                    const ctx = canvas.getContext('2d');
                    const rect = canvas.getBoundingClientRect();
                    const touch = e.touches[0];
                    const x = touch.clientX - rect.left;
                    const y = touch.clientY - rect.top;
                    ctx.beginPath();
                    ctx.arc(x, y, isEraser ? 15 : 10, 0, Math.PI * 2);
                    if (isEraser) {
                      ctx.globalCompositeOperation = 'destination-out';
                      ctx.fill();
                      ctx.globalCompositeOperation = 'source-over';
                    } else {
                      ctx.fillStyle = colors.find(c => c.id === selectedColor)?.color || '#1a1a1a';
                      ctx.fill();
                    }
                  }}
                  onTouchMove={(e) => {
                    e.preventDefault();
                    if (!isPainting) return;
                    const canvas = canvasRef.current;
                    const ctx = canvas.getContext('2d');
                    const rect = canvas.getBoundingClientRect();
                    const touch = e.touches[0];
                    const x = touch.clientX - rect.left;
                    const y = touch.clientY - rect.top;
                    ctx.beginPath();
                    ctx.arc(x, y, isEraser ? 12 : 8, 0, Math.PI * 2);
                    if (isEraser) {
                      ctx.globalCompositeOperation = 'destination-out';
                      ctx.fill();
                      ctx.globalCompositeOperation = 'source-over';
                    } else {
                      ctx.fillStyle = colors.find(c => c.id === selectedColor)?.color || '#1a1a1a';
                      ctx.fill();
                    }
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    setIsPainting(false);
                  }}
                />
              </div>

              <div className="mt-6 text-center">
                <h3 className="text-xl font-vintage text-brass mb-2">{selectedBike.name}</h3>
                <p className="text-sm font-mono text-brass/80 mb-2">{selectedBike.desc}</p>
                <p className="text-sm font-mono text-brass/80 mb-4">
                  Color: {colors.find(c => c.id === selectedColor)?.name} |
                  Click and drag on the bike to paint
                </p>
                <div className="flex justify-center gap-4 mb-4">
                  <motion.button
                    onClick={() => setIsEraser(!isEraser)}
                    className={`px-4 py-2 rounded-full font-mono text-sm transition-all duration-300 ${
                      isEraser
                        ? 'bg-red-600 text-white border-2 border-red-400'
                        : 'bg-brass/20 text-brass border-2 border-brass/30 hover:bg-brass/30'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isEraser ? 'Eraser ON' : 'Eraser OFF'}
                  </motion.button>
                  <motion.button
                    onClick={clearCanvas}
                    className="px-4 py-2 rounded-full bg-red-600/20 text-red-400 border-2 border-red-400/30 hover:bg-red-600/30 font-mono text-sm transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear Painting
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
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

  const [selectedCategory, setSelectedCategory] = useState(categories[0].key);

  const homeRef = useRef(null);
  const modelsRef = useRef(null);
  const historyRef = useRef(null);
  const galleryRef = useRef(null);
  const chroniclesRef = useRef(null);
  const contactRef = useRef(null);

  const showcaseModels = categories.find((c) => c.key === selectedCategory)?.models || allModels;
  const [showcaseIndex, setShowcaseIndex] = useState(0);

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
  refs={{ homeRef, modelsRef, historyRef, galleryRef, chroniclesRef, contactRef }}
/>

<VintageSidebar
  open={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
  onLinkClick={scrollToSection}
  refs={{ homeRef, modelsRef, historyRef, galleryRef, chroniclesRef, contactRef }}
/>
      <main className="pt-28">
        <section ref={homeRef}>
          <DynamicVintageHero
            onDiscoverModels={() => scrollToSection(modelsRef)}
            onExploreGallery={() => scrollToSection(galleryRef)}
          />
        </section>

        <section ref={modelsRef} className="max-w-6xl mx-auto py-8 px-4">
          <h2 className="text-2xl font-vintage mb-4">Models</h2>
          <CategoryTabs selected={selectedCategory} setSelected={setSelectedCategory} />
          <div className="grid md:grid-cols-3 gap-6">
            {categories.find((c) => c.key === selectedCategory)?.models.map((m) => (
              <RetroCard key={m.id} item={m} />
            ))}
          </div>
        </section>

        <section ref={historyRef} className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-vintage mb-4">Showcase</h2>

          <motion.div className="overflow-hidden text-sm font-mono text-brass/70 py-2 mb-6">
            <motion.div
              className="inline-block whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              {allModels.map((m) => `${m.name}  •  `).join("")}
              {allModels.map((m) => `${m.name}  •  `).join("")}
            </motion.div>
          </motion.div>

          <div className="mb-12">
            <WildWestCarousel modelsList={allModels} singleView={true} onActiveChange={setShowcaseIndex} />
          </div>

          <HistoryTimeline />
        </section>

        {/* Add the gallery here */}
<section ref={galleryRef} className="max-w-6xl mx-auto px-4">
  <VintageRidersGallery />
</section>

<section ref={chroniclesRef} className="max-w-6xl mx-auto px-4">
  <VintageRiderChronicles />
</section>

        <section ref={contactRef}>
          <VintageWorkshop />
        </section>

        <FooterTales />
      </main>
    </div>
  );
}
