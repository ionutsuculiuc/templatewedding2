"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";
import FlipCountdown from "@/components/FlipCountdown";

// ==================== DATA ====================
const storyImages = [
  "https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
];

const scheduleEvents = [
  { time: "14:00", event: "Ceremonia Magica", description: "Juramantul Neintrerupt", image: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
  { time: "15:30", event: "Portretele Magice", description: "Sedinta foto fermecata", image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
  { time: "17:00", event: "Sosirea Vrajitorilor", description: "Bun venit la Hogwarts", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
  { time: "17:30", event: "Festinul Cel Mare", description: "Ca in Sala Mare", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
  { time: "19:00", event: "Primul Dans Fermecat", description: "Wingardium Leviosa", image: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
  { time: "19:30", event: "Petrecere & Vraji", description: "Expecto Patronum!", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
  { time: "23:00", event: "Tortul Vrajit", description: "Dulciuri de la Honeydukes", image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1513438205128-16af16098a1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1534361960057-19889db9621e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
];

const milestones = [
  { year: "2019", title: "Prima Vrajitorie", place: "Iunie 2019 - Bucuresti", Icon: LightningBolt },
  { year: "2023", title: "Cererea Magica", place: "Decembrie 2023 - Paris", Icon: SnitchIcon },
  { year: "2026", title: "Uniunea Magica", place: "Iulie 2026 - Bran", Icon: DeathlyHallows },
];

const infoCards = [
  { title: "Dress Code", text: "Elegant / Tinuta de Vrajitor", sub: "Robele sunt binevenite!", Icon: WandIcon },
  { title: "Cadouri", text: "Prezenta voastra e cel mai", sub: "pretios artefact magic", Icon: SnitchIcon },
  { title: "Cazare", text: "Hotel & Spa & Castle - 10% discount", sub: "Cod: MAGIC2026", Icon: CastleIcon },
];

// ==================== ICONS ====================
function LightningBolt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2L4.5 12.5H11L10 22L19.5 11.5H13L13 2Z" />
    </svg>
  );
}

function DeathlyHallows({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="12,2 2,22 22,22" />
      <circle cx="12" cy="15" r="5" />
      <line x1="12" y1="2" x2="12" y2="22" />
    </svg>
  );
}

function WandIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <line x1="3" y1="21" x2="15" y2="9" />
      <line x1="15" y1="9" x2="17" y2="7" strokeWidth="2.5" />
      <circle cx="19" cy="5" r="1" fill="currentColor" stroke="none" />
      <circle cx="21" cy="3" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="17" cy="3" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="21" cy="7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SnitchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M8 12C6.5 10 4 9.5 2.5 10.5C4 8.5 6 8 7.5 9C6.5 7 6 4.5 7 3C7 5.5 8 7.5 9.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M16 12C17.5 10 20 9.5 21.5 10.5C20 8.5 18 8 16.5 9C17.5 7 18 4.5 17 3C17 5.5 16 7.5 14.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function OwlIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22C8 22 5 18 5 14V10C5 6 8 3 12 3C16 3 19 6 19 10V14C19 18 16 22 12 22Z" />
      <circle cx="9" cy="10" r="2.5" />
      <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10" r="2.5" />
      <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
      <path d="M12 12.5L11 15L12 14L13 15L12 12.5Z" fill="currentColor" stroke="none" />
      <path d="M5 8L3 4" strokeLinecap="round" />
      <path d="M19 8L21 4" strokeLinecap="round" />
    </svg>
  );
}

function PotionIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2H14M9 6V2H15V6L19 16C19.5 17 19.5 18.5 18.5 19.5C17.5 20.5 16 21 14 21H10C8 21 6.5 20.5 5.5 19.5C4.5 18.5 4.5 17 5 16L9 6Z" />
      <path d="M7 15C8 14 10 14.5 12 14C14 13.5 16 14 17 15" />
      <circle cx="10" cy="17" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="13" cy="16" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="18.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CastleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="2" y="8" width="3" height="14" />
      <rect x="19" y="8" width="3" height="14" />
      <polygon points="2,8 3.5,4 5,8" />
      <polygon points="19,8 20.5,4 22,8" />
      <rect x="7" y="12" width="10" height="10" />
      <rect x="10" y="6" width="4" height="16" />
      <polygon points="10,6 12,1 14,6" />
      <rect x="10.5" y="17" width="3" height="5" rx="1.5" fill="#0f0e17" />
      <rect x="8" y="14" width="1.5" height="2" rx="0.5" fill="#0f0e17" />
      <rect x="14.5" y="14" width="1.5" height="2" rx="0.5" fill="#0f0e17" />
      <rect x="2" y="6.5" width="1" height="1.5" />
      <rect x="4" y="6.5" width="1" height="1.5" />
      <rect x="19" y="6.5" width="1" height="1.5" />
      <rect x="21" y="6.5" width="1" height="1.5" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L14.09 8.26L20.18 8.64L15.54 12.74L17.09 19.02L12 15.77L6.91 19.02L8.46 12.74L3.82 8.64L9.91 8.26L12 2Z" />
    </svg>
  );
}

// ==================== HELPERS ====================
const starData = Array.from({ length: 20 }, (_, i) => ({
  left: ((i * 37 + 13) % 100),
  top: ((i * 53 + 7) % 100),
  size: 2 + (i % 4),
  duration: 2 + (i % 5),
  delay: (i * 0.7) % 3,
}));

function FloatingStars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {starData.map((star, i) => (
        <motion.div
          key={i}
          className="star-particle"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        />
      ))}
    </div>
  );
}

// Reusable animated section wrapper
function MagicReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// Section title with magical scale-in
function MagicTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.h2
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.7, filter: "blur(10px)" }}
      animate={isInView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.h2>
  );
}

// Golden line divider with scale animation
function MagicLine() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="h-px bg-gradient-to-r from-transparent via-[#d4a843] to-transparent mx-auto mb-8 md:mb-12"
      initial={{ width: 0 }}
      animate={isInView ? { width: "4rem" } : { width: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
    />
  );
}

// Section divider component with animation
function MagicalDivider({ icon, bgClass = "bg-[#1a1a2e]" }: { icon: React.ReactNode; bgClass?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="relative z-30 h-0">
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4a843]/60 to-transparent -translate-y-1/2"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <div className={`p-2 md:p-3 rounded-full ${bgClass} border border-[#d4a843]/50 shadow-lg shadow-[#d4a843]/10`}>
          {icon}
        </div>
      </motion.div>
    </div>
  );
}

// ==================== MAIN COMPONENT ====================
export default function WeddingPage() {
  const [showNavbar, setShowNavbar] = useState(false);
  const [currentStoryImage, setCurrentStoryImage] = useState(0);
  const [currentScheduleEvent, setCurrentScheduleEvent] = useState(0);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "yes",
    guests: "1",
    house: "",
    message: "",
  });

  const weddingDate = new Date("2026-07-15T14:00:00");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRsvpSubmitted(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStoryImage((prev) => (prev + 1) % storyImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScheduleEvent((prev) => (prev + 1) % scheduleEvents.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0e17]">
      {/* ===== NAVBAR ===== */}
      <AnimatePresence>
        {showNavbar && (
          <motion.nav
            className="fixed top-0 left-0 right-0 z-50"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="bg-[#0f0e17]/95 backdrop-blur-md shadow-lg shadow-[#d4a843]/5 border-b border-[#d4a843]/20">
              <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4">
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="h-px w-6 md:w-8 bg-gradient-to-r from-transparent to-[#d4a843]" />
                    <DeathlyHallows className="w-4 h-4 md:w-5 md:h-5 text-[#d4a843]/60" />
                    <h1 className="hp-title text-xl md:text-2xl text-[#d4a843] tracking-wide">
                      Maria & Andrei
                    </h1>
                    <DeathlyHallows className="w-4 h-4 md:w-5 md:h-5 text-[#d4a843]/60" />
                    <div className="h-px w-6 md:w-8 bg-gradient-to-l from-transparent to-[#d4a843]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-[#0f0e17]/70 via-[#0f0e17]/50 to-[#0f0e17]/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />

        <FloatingStars />

        <div className="relative z-10 text-center px-4 md:px-6 py-16 md:py-20">
          <motion.p
            className="font-cinzel text-[#d4a843]/80 tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-sm mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Dorim sa va invitam la magia dintre
          </motion.p>

          <motion.h1
            className="text-6xl md:text-9xl text-[#d4a843] mb-2 drop-shadow-lg text-glow-gold"
            style={{ fontFamily: "'Harry P', 'Cinzel Decorative', serif" }}
            initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Maria
          </motion.h1>

          <motion.div
            className="flex items-center justify-center gap-3 md:gap-4 my-3 md:my-4"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-[#d4a843]" />
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <SnitchIcon className="w-7 h-7 md:w-9 md:h-9 text-[#d4a843]" />
            </motion.div>
            <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-[#d4a843]" />
          </motion.div>

          <motion.h1
            className="text-6xl md:text-9xl text-[#d4a843] mb-6 drop-shadow-lg text-glow-gold"
            style={{ fontFamily: "'Harry P', 'Cinzel Decorative', serif" }}
            initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Andrei
          </motion.h1>

          <motion.p
            className="font-cinzel text-2xl md:text-3xl text-[#f0d78c]/90 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            15 Iulie 2026
          </motion.p>
          <motion.p
            className="text-lg text-[#e8dcc8]/60 mt-2 font-serif-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            Castelul Bran, Romania
          </motion.p>

          <motion.div
            className="mt-10 md:mt-16 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
          >
            <FlipCountdown to={weddingDate} />
          </motion.div>

          <motion.a
            href="#rsvp"
            className="inline-flex items-center gap-2 mt-8 md:mt-12 px-6 md:px-8 py-3 bg-[#d4a843] text-[#0f0e17] rounded-full hover:bg-[#f0d78c] transition-all duration-300 shadow-lg shadow-[#d4a843]/30 font-cinzel text-sm md:text-base font-semibold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.0 }}
            whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(212,168,67,0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            <OwlIcon className="w-5 h-5" />
            Trimite Bufnita
          </motion.a>
        </div>
      </section>

      {/* Divider */}
      <MagicalDivider bgClass="bg-[#0f0e17]/80 backdrop-blur-md" icon={<LightningBolt className="w-5 h-5 md:w-6 md:h-6 text-[#d4a843]" />} />

      {/* ===== POVESTEA NOASTRA MAGICA ===== */}
      <section className="relative py-16 md:py-24 pb-24 md:pb-32 px-4 md:px-6 overflow-hidden">
        {storyImages.map((image, index) => (
          <AnimatePresence key={index}>
            {index === currentStoryImage && (
              <motion.div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${image}')` }}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
              />
            )}
          </AnimatePresence>
        ))}
        <div
          className="absolute inset-0 bg-[#0f0e17]/75"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 96" preserveAspectRatio="none">
            <path d="M0,96 L0,48 Q720,0 1440,48 L1440,96 Z" fill="#1a1a2e" />
          </svg>
        </div>

        <FloatingStars />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <MagicTitle className="hp-title text-3xl md:text-5xl text-[#d4a843] mb-4 text-glow-gold">
            Povestea Noastra Magica
          </MagicTitle>
          <MagicLine />

          <MagicReveal delay={0.2}>
            <p className="text-lg text-[#e8dcc8]/90 leading-relaxed mb-8 font-serif-body">
              Ca intr-o poveste scrisa de soarta, caile noastre s-au intalnit
              intr-o seara fermecata. Din acea clipa, magia a luat nastere intre
              noi. Dupa 5 ani de aventuri vrajite, momente de neuitat si iubire
              nesfarsita, suntem gata sa rostim cel mai puternic descantec.
            </p>
          </MagicReveal>

          <MagicReveal delay={0.4}>
            <p className="text-lg text-[#e8dcc8]/90 leading-relaxed font-serif-body italic">
              &ldquo;Va invitam sa fiti martorii momentului in care vom spune
              Da pentru totdeauna.&rdquo;
            </p>
          </MagicReveal>

          {/* Timeline */}
          <div className="mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8">
            {milestones.map((m, i) => (
              <MagicReveal key={m.year} delay={0.5 + i * 0.2} className="text-center">
                <motion.div
                  className="relative w-24 h-20 md:w-36 md:h-28 mx-auto mb-2 md:mb-4 flex items-center justify-center"
                  whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(212,168,67,0.3)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="absolute inset-0 rounded-lg border border-[#d4a843]/30 bg-[#d4a843]/5 backdrop-blur-sm" />
                  <div className="relative z-10 flex flex-col items-center">
                    <m.Icon className="w-4 h-4 md:w-5 md:h-5 text-[#d4a843] mb-1" />
                    <span className="text-lg md:text-2xl text-[#d4a843] font-cinzel font-bold">{m.year}</span>
                  </div>
                </motion.div>
                <h3 className="font-cinzel font-medium text-[#f0d78c] text-sm md:text-base">{m.title}</h3>
                <p className="text-sm text-[#e8dcc8]/60 mt-2 font-serif-body">{m.place}</p>
              </MagicReveal>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-12">
            {storyImages.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentStoryImage(index)}
                className={`h-2 rounded-full transition-colors duration-300 ${
                  index === currentStoryImage ? "bg-[#d4a843]" : "bg-[#d4a843]/30"
                }`}
                animate={{ width: index === currentStoryImage ? 24 : 8 }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== DETALII EVENIMENT ===== */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-[#1a1a2e]">
        <div className="max-w-6xl mx-auto">
          <MagicTitle className="hp-title text-3xl md:text-5xl text-[#d4a843] mb-4 text-center text-glow-gold">
            Detalii Eveniment
          </MagicTitle>
          <MagicLine />

          <div className="grid md:grid-cols-2 gap-6 md:gap-12">
            {[
              { title: "Ceremonia Magica", sub: "Juramantul Neintrerupt", time: "14:00", place: "Biserica Sfantul Gheorghe", addr: "Strada Victoriei nr. 25, Sector 1", city: "Bucuresti", Icon: WandIcon, mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8444388398076!2d26.0970!3d44.4396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI2JzIyLjYiTiAyNsKwMDUnNDkuMiJF!5e0!3m2!1sen!2sro!4v1620000000000!5m2!1sen!2sro" },
              { title: "Festinul Cel Mare", sub: "Ca in Sala Mare de la Hogwarts", time: "17:00", place: "Castelul Bran", addr: "Strada General Traian Mosoiu nr. 24", city: "Bran, Brasov", Icon: CastleIcon, mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2805.5!2d25.3671!3d45.5152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b349dca2b1c4f1%3A0x2e5b3b1e5b5c5b5c!2sBran%20Castle!5e0!3m2!1sen!2sro!4v1620000000000!5m2!1sen!2sro" },
            ].map((card, i) => (
              <MagicReveal key={card.title} delay={i * 0.25}>
                <motion.div
                  className="bg-[#0f0e17]/80 rounded-2xl shadow-lg shadow-[#d4a843]/5 overflow-hidden border border-[#d4a843]/15"
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(212,168,67,0.15)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="p-5 md:p-8 text-center">
                    <motion.div
                      className="w-16 h-16 bg-[#d4a843]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#d4a843]/30"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <card.Icon className="w-8 h-8 text-[#d4a843]" />
                    </motion.div>
                    <h3 className="font-cinzel text-xl md:text-2xl text-[#f0d78c] mb-1">{card.title}</h3>
                    <p className="text-[#d4a843]/60 text-sm italic mb-4 font-serif-body">{card.sub}</p>
                    <p className="text-[#d4a843] font-cinzel font-medium mb-4">{card.time}</p>
                    <p className="text-[#e8dcc8]/80 mb-2 font-serif-body">{card.place}</p>
                    <p className="text-[#e8dcc8]/50 text-sm font-serif-body">{card.addr}</p>
                    <p className="text-[#e8dcc8]/50 text-sm font-serif-body">{card.city}</p>
                  </div>
                  <div className="h-48 w-full">
                    <iframe src={card.mapUrl} width="100%" height="100%" style={{ border: 0, filter: "hue-rotate(30deg) saturate(0.7) brightness(0.8)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Locatie ${card.title}`} />
                  </div>
                </motion.div>
              </MagicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <MagicalDivider bgClass="bg-[#1a1a2e]" icon={<PotionIcon className="w-5 h-5 md:w-6 md:h-6 text-[#d4a843]" />} />

      {/* ===== ORA MAGIEI ===== */}
      <section className="relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        {scheduleEvents.map((item, index) => (
          <AnimatePresence key={index}>
            {index === currentScheduleEvent && (
              <motion.div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${item.image}')` }}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
              />
            )}
          </AnimatePresence>
        ))}
        <div className="absolute inset-0 bg-[#0f0e17]/80" />
        <FloatingStars />

        <div className="relative z-10 max-w-4xl mx-auto">
          <MagicTitle className="hp-title text-3xl md:text-5xl text-[#d4a843] mb-4 text-center text-glow-gold">
            Ora Magiei
          </MagicTitle>
          <MagicLine />

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#d4a843]/20 md:-translate-x-1/2" />

            <div className="space-y-8 md:space-y-12">
              {scheduleEvents.map((item, index) => {
                const isActive = index === currentScheduleEvent;
                return (
                  <motion.div
                    key={index}
                    className="relative"
                    animate={{
                      scale: isActive ? 1.05 : 1,
                      opacity: isActive ? 1 : 0.5,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    {/* Mobile */}
                    <div className="md:hidden flex items-start gap-4 pl-10">
                      <motion.button
                        onClick={() => setCurrentScheduleEvent(index)}
                        className={`absolute left-4 -translate-x-1/2 rounded-full z-10 cursor-pointer ${isActive ? "bg-[#d4a843] ring-4 ring-[#d4a843]/30" : "bg-[#d4a843]/40 mt-1"}`}
                        animate={{ width: isActive ? 20 : 12, height: isActive ? 20 : 12 }}
                        whileTap={{ scale: 1.3 }}
                      />
                      <div className="flex-1">
                        <span className={`font-cinzel font-medium ${isActive ? "text-[#d4a843] text-xl" : "text-[#d4a843]/60 text-lg"}`}>
                          {item.time}
                        </span>
                        <motion.div
                          className={`rounded-lg p-3 mt-2 ${isActive ? "bg-[#d4a843]/10 backdrop-blur-sm border border-[#d4a843]/30" : "bg-[#d4a843]/5"}`}
                          layout
                        >
                          <p className={`font-cinzel text-sm ${isActive ? "text-[#f0d78c] font-medium" : "text-[#e8dcc8]/60"}`}>
                            {item.event}
                          </p>
                          <AnimatePresence>
                            {isActive && (
                              <motion.p
                                className="text-xs text-[#d4a843]/60 mt-1 italic font-serif-body"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                              >
                                {item.description}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    </div>

                    {/* Desktop */}
                    <div className="hidden md:flex items-center">
                      <motion.button
                        onClick={() => setCurrentScheduleEvent(index)}
                        className={`absolute left-1/2 -translate-x-1/2 rounded-full z-10 cursor-pointer ${isActive ? "bg-[#d4a843] ring-4 ring-[#d4a843]/30" : "bg-[#d4a843]/40"}`}
                        animate={{ width: isActive ? 24 : 16, height: isActive ? 24 : 16 }}
                        whileHover={{ scale: 1.3 }}
                        whileTap={{ scale: 0.9 }}
                      />
                      {index % 2 === 0 ? (
                        <>
                          <div className="w-1/2 pr-8 text-right">
                            <span className={`font-cinzel font-medium text-lg ${isActive ? "text-[#d4a843] text-2xl" : "text-[#d4a843]/60"}`}>{item.time}</span>
                          </div>
                          <div className="w-1/2 pl-8">
                            <motion.div className={`rounded-lg p-4 ${isActive ? "bg-[#d4a843]/10 backdrop-blur-sm border border-[#d4a843]/30" : "bg-[#d4a843]/5"}`} layout>
                              <p className={`font-cinzel ${isActive ? "text-[#f0d78c] font-medium" : "text-[#e8dcc8]/60"}`}>{item.event}</p>
                              <AnimatePresence>
                                {isActive && <motion.p className="text-sm text-[#d4a843]/60 mt-1 italic font-serif-body" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{item.description}</motion.p>}
                              </AnimatePresence>
                            </motion.div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-1/2 pr-8 text-right">
                            <motion.div className={`rounded-lg p-4 ${isActive ? "bg-[#d4a843]/10 backdrop-blur-sm border border-[#d4a843]/30" : "bg-[#d4a843]/5"}`} layout>
                              <p className={`font-cinzel ${isActive ? "text-[#f0d78c] font-medium" : "text-[#e8dcc8]/60"}`}>{item.event}</p>
                              <AnimatePresence>
                                {isActive && <motion.p className="text-sm text-[#d4a843]/60 mt-1 italic font-serif-body" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{item.description}</motion.p>}
                              </AnimatePresence>
                            </motion.div>
                          </div>
                          <div className="w-1/2 pl-8">
                            <span className={`font-cinzel font-medium text-lg ${isActive ? "text-[#d4a843] text-2xl" : "text-[#d4a843]/60"}`}>{item.time}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <MagicalDivider bgClass="bg-[#1a1a2e]" icon={<SnitchIcon className="w-5 h-5 md:w-6 md:h-6 text-[#d4a843]" />} />

      {/* ===== GALERIE ===== */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-[#1a1a2e]">
        <div className="max-w-6xl mx-auto">
          <MagicTitle className="hp-title text-3xl md:text-5xl text-[#d4a843] mb-4 text-center text-glow-gold">
            Amintiri Magice
          </MagicTitle>
          <MagicLine />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
            {galleryImages.map((image, index) => (
              <MagicReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="aspect-square rounded-lg overflow-hidden shadow-md border border-[#d4a843]/10 cursor-pointer"
                  whileHover={{ scale: 1.05, borderColor: "rgba(212,168,67,0.4)", boxShadow: "0 10px 30px rgba(212,168,67,0.2)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${image}')` }}
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>
              </MagicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <MagicalDivider bgClass="bg-[#1a1a2e]" icon={<OwlIcon className="w-5 h-5 md:w-6 md:h-6 text-[#d4a843]" />} />

      {/* ===== RSVP ===== */}
      <section id="rsvp" className="relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" }} />
        <div className="absolute inset-0 bg-[#0f0e17]/80" />
        <FloatingStars />

        <div className="relative z-10 max-w-xl mx-auto">
          <MagicTitle className="hp-title text-3xl md:text-5xl text-[#d4a843] mb-4 text-center text-glow-gold">
            Trimite Bufnita
          </MagicTitle>
          <MagicLine />
          <MagicReveal>
            <p className="text-center text-[#e8dcc8]/80 mb-8 md:mb-12 text-sm md:text-base font-serif-body">
              Va rugam sa ne trimiteti bufnita pana la data de 1 Iulie 2026
            </p>
          </MagicReveal>

          <AnimatePresence mode="wait">
            {rsvpSubmitted ? (
              <motion.div
                key="success"
                className="text-center py-12 bg-[#0f0e17]/90 backdrop-blur-sm rounded-2xl shadow-lg border border-[#d4a843]/30"
                initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.6, type: "spring" }}
              >
                <motion.div
                  className="w-16 h-16 bg-[#d4a843]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#d4a843]/30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, delay: 0.3 }}
                >
                  <SnitchIcon className="w-8 h-8 text-[#d4a843]" />
                </motion.div>
                <h3 className="font-cinzel text-xl text-[#f0d78c] mb-2">Bufnita a fost trimisa!</h3>
                <p className="text-[#e8dcc8]/70 font-serif-body">Multumim! Abia asteptam sa traim impreuna aceasta magie.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-5 md:space-y-6 bg-[#0f0e17]/90 backdrop-blur-sm rounded-2xl p-5 md:p-8 shadow-lg border border-[#d4a843]/20"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-center pb-4 border-b border-[#d4a843]/10">
                  <p className="font-cinzel text-[#d4a843]/70 text-sm uppercase tracking-widest">Scrisoare de Confirmare</p>
                </div>

                {[
                  { label: "Nume complet *", type: "text", field: "name" as const, placeholder: "Albus Dumbledore" },
                  { label: "Email *", type: "email", field: "email" as const, placeholder: "owl@hogwarts.ro" },
                ].map((input, i) => (
                  <motion.div key={input.field} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}>
                    <label className="block text-sm text-[#d4a843]/80 mb-2 font-cinzel">{input.label}</label>
                    <input
                      type={input.type}
                      required
                      value={formData[input.field]}
                      onChange={(e) => setFormData({ ...formData, [input.field]: e.target.value })}
                      className="w-full px-4 py-3 bg-[#1a1a2e]/80 border border-[#d4a843]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4a843]/40 focus:border-[#d4a843]/40 text-[#e8dcc8] placeholder:text-[#e8dcc8]/30 font-serif-body"
                      placeholder={input.placeholder}
                    />
                  </motion.div>
                ))}

                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
                  <label className="block text-sm text-[#d4a843]/80 mb-2 font-cinzel">Vei participa? *</label>
                  <select value={formData.attending} onChange={(e) => setFormData({ ...formData, attending: e.target.value })} className="w-full px-4 py-3 bg-[#1a1a2e]/80 border border-[#d4a843]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4a843]/40 focus:border-[#d4a843]/40 text-[#e8dcc8] font-serif-body">
                    <option value="yes">Da, voi fi prezent! (Accepto!)</option>
                    <option value="no">Din pacate, nu pot participa</option>
                  </select>
                </motion.div>

                <AnimatePresence>
                  {formData.attending === "yes" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }} className="space-y-5 md:space-y-6">
                      <div>
                        <label className="block text-sm text-[#d4a843]/80 mb-2 font-cinzel">Numar de vrajitori</label>
                        <select value={formData.guests} onChange={(e) => setFormData({ ...formData, guests: e.target.value })} className="w-full px-4 py-3 bg-[#1a1a2e]/80 border border-[#d4a843]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4a843]/40 text-[#e8dcc8] font-serif-body">
                          <option value="1">1 vrajitor</option>
                          <option value="2">2 vrajitori</option>
                          <option value="3">3 vrajitori</option>
                          <option value="4">4 vrajitori</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-[#d4a843]/80 mb-2 font-cinzel">Casa ta de la Hogwarts</label>
                        <select value={formData.house} onChange={(e) => setFormData({ ...formData, house: e.target.value })} className="w-full px-4 py-3 bg-[#1a1a2e]/80 border border-[#d4a843]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4a843]/40 text-[#e8dcc8] font-serif-body">
                          <option value="">Alege casa...</option>
                          <option value="gryffindor">Gryffindor - Curaj si Indrazneala</option>
                          <option value="slytherin">Slytherin - Ambitie si Viclenie</option>
                          <option value="ravenclaw">Ravenclaw - Intelepciune si Creativitate</option>
                          <option value="hufflepuff">Hufflepuff - Loialitate si Rabdare</option>
                        </select>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.5 }}>
                  <label className="block text-sm text-[#d4a843]/80 mb-2 font-cinzel">Mesaj pentru miri (optional)</label>
                  <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={4} className="w-full px-4 py-3 bg-[#1a1a2e]/80 border border-[#d4a843]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4a843]/40 text-[#e8dcc8] placeholder:text-[#e8dcc8]/30 resize-none font-serif-body" placeholder="Urari si descantece de fericire..." />
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-[#d4a843] text-[#0f0e17] rounded-lg font-cinzel font-semibold shadow-lg shadow-[#d4a843]/20 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(212,168,67,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                >
                  <OwlIcon className="w-5 h-5" />
                  Trimite Bufnita
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Divider */}
      <MagicalDivider bgClass="bg-[#1a1a2e]" icon={<StarIcon className="w-5 h-5 md:w-6 md:h-6 text-[#d4a843]" />} />

      {/* ===== INFO ===== */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-[#1a1a2e]">
        <div className="max-w-4xl mx-auto">
          <MagicTitle className="hp-title text-3xl md:text-5xl text-[#d4a843] mb-4 text-center text-glow-gold">
            Informatii pentru Vrajitori
          </MagicTitle>
          <MagicLine />

          <div className="grid md:grid-cols-3 gap-4 md:gap-8">
            {infoCards.map((card, i) => (
              <MagicReveal key={card.title} delay={i * 0.15}>
                <motion.div
                  className="bg-[#0f0e17]/80 rounded-2xl p-4 md:p-6 text-center border border-[#d4a843]/15"
                  whileHover={{ y: -8, borderColor: "rgba(212,168,67,0.4)", boxShadow: "0 15px 30px rgba(212,168,67,0.15)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="w-12 h-12 bg-[#d4a843]/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#d4a843]/30"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <card.Icon className="w-6 h-6 text-[#d4a843]" />
                  </motion.div>
                  <h3 className="font-cinzel font-medium text-[#f0d78c] mb-2">{card.title}</h3>
                  <p className="text-sm text-[#e8dcc8]/70 font-serif-body">
                    {card.text}<br />
                    <span className="text-[#d4a843]/60 italic">{card.sub}</span>
                  </p>
                </motion.div>
              </MagicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <MagicalDivider bgClass="bg-[#0f0e17]" icon={<DeathlyHallows className="w-5 h-5 md:w-6 md:h-6 text-[#d4a843]" />} />

      {/* ===== FOOTER ===== */}
      <footer className="py-12 md:py-16 px-4 md:px-6 bg-[#0f0e17] text-center">
        <MagicReveal>
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <DeathlyHallows className="w-10 h-10 md:w-12 md:h-12 text-[#d4a843]/40 mx-auto mb-6" />
          </motion.div>
        </MagicReveal>

        <MagicReveal delay={0.1}>
          <h2 className="hp-title text-2xl md:text-4xl text-[#d4a843] mb-4 text-glow-gold">Maria & Andrei</h2>
        </MagicReveal>
        <MagicReveal delay={0.2}>
          <p className="text-[#e8dcc8]/40 mb-2 font-cinzel">15 Iulie 2026</p>
        </MagicReveal>
        <MagicReveal delay={0.3}>
          <p className="font-serif-body text-[#d4a843]/50 italic text-lg mt-6 mb-8">&ldquo;Mischief Managed&rdquo;</p>
        </MagicReveal>

        <MagicReveal delay={0.4}>
          <div className="flex justify-center gap-6 mb-8">
            {[
              "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
              "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z",
            ].map((path, i) => (
              <motion.a key={i} href="#" className="text-[#d4a843]/40 hover:text-[#d4a843]" whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d={path} /></svg>
              </motion.a>
            ))}
          </div>
        </MagicReveal>

        <MagicReveal delay={0.5}>
          <p className="text-sm text-[#e8dcc8]/30 font-serif-body">Cu drag si magie, Maria & Andrei</p>
        </MagicReveal>

        <MagicReveal delay={0.6}>
          <div className="mt-8 pt-8 border-t border-[#d4a843]/10">
            <p className="text-xs text-[#d4a843]/30 font-cinzel tracking-widest">#MariaAndAndreiMagicalWedding</p>
          </div>
        </MagicReveal>
      </footer>
    </div>
  );
}
