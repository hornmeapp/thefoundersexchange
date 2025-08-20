import React, { useState, useEffect } from "react";
import {
  Mail,
  ArrowRight,
  Sparkles,
  Users,
  Calendar,
  MessageSquare,
} from "lucide-react";
import logoWebp from "@assets/The Founders Exchange Logo White.webp";
import heroVideo from "@assets/hero.mp4";

const colors = {
  bg: "#000000",
  surface: "#0a0a0a",
  border: "#181818",
  text: "#ffffff",
  subtext: "#888888",
  accent: "#ffffff",
};

export default function FoundersExchangeMobile() {
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const target = new Date("2025-11-21T00:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft({ days, hours, minutes });
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 60000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  const glowOpacity = Math.max(0, 1 - scrollY / 600);

  return (
    <div 
      className="min-h-screen w-full antialiased" 
      style={{ 
        background: colors.bg, 
        color: colors.text,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
      }}
    >
      <MobileDecorations opacity={glowOpacity} />

      {/* Mobile-First Navigation */}
      <header 
        className="fixed top-0 z-50 w-full border-b backdrop-blur-xl" 
        style={{ 
          borderColor: colors.border,
          background: "rgba(0,0,0,0.9)",
        }}
      >
        <div className="px-4 py-3 sm:px-6 sm:py-4">
          {/* Mobile Navigation */}
          <div className="flex items-center justify-center">
            <a href="#top" className="flex items-center gap-2 sm:gap-3">
              <span className="text-base sm:text-lg font-semibold tracking-tight">
                The Founders Exchange
              </span>
            </a>
          </div>

          {/* Mobile Countdown */}
          <div className="mt-2 flex items-center justify-center">
            <MobileCountdown timeLeft={timeLeft} />
          </div>
        </div>
      </header>

      {/* Mobile-First Hero */}
      <section 
        id="top" 
        className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 sm:pt-24"
      >
        {/* Mobile-optimized background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-30 sm:opacity-40"
            src={heroVideo}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
        </div>

        <div className="relative z-10 w-full px-4 text-center sm:px-6">
          <div className="mx-auto max-w-lg sm:max-w-2xl lg:max-w-4xl">

            {/* Mobile Badge */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-sm font-medium tracking-wide backdrop-blur-sm"
                   style={{ 
                     borderColor: colors.border,
                     background: "rgba(255,255,255,0.05)",
                   }}>
                <Sparkles size={12} className="text-white sm:w-4 sm:h-4" />
                <span style={{ color: colors.subtext }}>LAUNCHING SOON</span>
              </div>
            </div>

            {/* Center Logo */}
            <div className="mb-6 sm:mb-8 flex justify-center">
              <img 
                src={logoWebp} 
                alt="The Founders Exchange Logo" 
                className="h-24 sm:h-48 lg:h-60 w-auto transition-transform duration-300 hover:scale-105" 
              />
            </div>

            {/* Description */}
            <div className="mb-6 sm:mb-8">
              <p className="text-base leading-relaxed sm:text-lg lg:text-xl" 
                 style={{ color: colors.subtext }}>
                A community for ambitious builders. Events, deep‑dive talks, 
                and curated introductions.
              </p>
            </div>

            {/* Mobile-Optimized Form */}
            <div className="mb-6 sm:mb-8">
              <MobileNotifyForm />
            </div>

            {/* Mobile Feature List */}
            <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-6">
              {[
                { icon: Users, text: "London events" },
                { icon: MessageSquare, text: "Zero spam" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center gap-2 text-sm sm:justify-start"
                  style={{ color: colors.subtext }}
                >
                  <item.icon size={16} className="opacity-60" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sponsor Carousel */}
      <SponsorCarousel />

      {/* Mobile Footer */}
      <footer 
        className="border-t" 
        style={{ borderColor: colors.border }}
      >
        <div className="px-4 py-8 text-center sm:px-6 sm:py-12">
          <div className="space-y-4 sm:space-y-6">
            <div className="text-sm" style={{ color: colors.subtext }}>
              © {new Date().getFullYear()} The Founders Exchange
            </div>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-center sm:gap-8">
              {["Privacy", "Contact", "X / LinkedIn"].map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="py-2 transition-colors duration-300 active:text-white sm:py-0 sm:hover:text-white"
                  style={{ color: colors.subtext }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MobileDecorations({ opacity }: { opacity: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <div style={{ opacity }} className="absolute inset-0">
        <div 
          className="absolute left-1/2 top-[-10%] h-[60vh] w-[80vw] -translate-x-1/2 rounded-full blur-3xl" 
          style={{ 
            background: "radial-gradient(50% 60% at 50% 50%, rgba(255,255,255,0.06), transparent 70%)" 
          }} 
        />
      </div>
      
      <svg className="absolute inset-0 h-full w-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="mobile-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mobile-grid)" />
      </svg>
    </div>
  );
}

function MobileCountdown({ timeLeft }: { timeLeft: { days: number; hours: number; minutes: number } }) {
  return (
    <div className="flex items-center gap-1 text-xs sm:text-sm font-mono">
      <span style={{ color: colors.subtext }}>Event in</span>
      <span className="font-semibold text-white">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
      </span>
    </div>
  );
}

function MobileNotifyForm() {
  const [email, setEmail] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setEmail("");
        setShowSuccess(true);
        // Hide success message after 4 seconds
        setTimeout(() => setShowSuccess(false), 4000);
      } else {
        alert(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error('Subscription error:', error);
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-sm mx-auto space-y-3 sm:space-y-0 sm:flex sm:max-w-md sm:gap-2">
      <div className="relative flex-1">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@startup.com"
          required
          className="w-full h-12 px-4 pl-11 text-base bg-transparent border rounded-lg outline-none transition-all duration-300 focus:border-white/30 focus:bg-white/5"
          style={{ 
            borderColor: colors.border,
            color: colors.text 
          }}
          data-testid="input-email"
        />
        <Mail 
          className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" 
          size={18} 
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`group w-full sm:w-auto h-12 px-6 font-medium text-white border rounded-lg transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 ${
          isSubmitting ? 'bg-white/5 cursor-not-allowed' : 'bg-white/10 sm:hover:bg-white/20'
        }`}
        style={{ borderColor: colors.border }}
        data-testid="button-submit"
      >
        {isSubmitting ? 'Subscribing...' : 'Notify me'}
        <ArrowRight 
          className={`transition-transform duration-300 ${isHovered && !isSubmitting ? 'translate-x-1' : ''}`} 
          size={16} 
        />
      </button>
      
      {/* Success Message */}
      {showSuccess && (
        <div 
          className="absolute top-full left-0 right-0 mt-3 p-4 rounded-lg border animate-in fade-in slide-in-from-top-2 duration-500 bg-white/5 backdrop-blur-sm"
          style={{ borderColor: 'rgba(34, 197, 94, 0.3)' }}
        >
          <div className="flex items-center gap-3 text-sm">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
              <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="font-medium text-green-400">You're all set!</div>
              <div className="text-green-400/80 text-xs mt-1">We'll notify you when The Founders Exchange launches.</div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

function SponsorCarousel() {
  const sponsors = [
    "Deckless", "CameThru", "CareerGuard", "Websitesfast", "Index Ventures",
    "Accel", "Balderton", "Forward Partners", "LocalGlobe", "Notion Capital",
    "Entrepreneur First", "Octopus Ventures", "Connect Ventures"
  ];

  // Duplicate for seamless loop
  const duplicatedSponsors = [...sponsors, ...sponsors];

  return (
    <>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .sponsor-scroll {
          animation: scroll 30s linear infinite;
        }

        .sponsor-scroll:hover {
          animation-play-state: paused;
        }

        @media (max-width: 640px) {
          .sponsor-scroll {
            animation-duration: 20s;
          }
        }
      `}</style>

      <section className="py-12 sm:py-16 border-t" style={{ borderColor: colors.border }}>
        <div className="px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-sm font-medium tracking-wide uppercase" style={{ color: colors.subtext }}>
              Our Community Partners
            </h3>
          </div>

          <div className="relative overflow-hidden">
            <div className="flex sponsor-scroll">
              {duplicatedSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-4 sm:mx-6"
                >
                  <div 
                    className="px-4 py-2 sm:px-6 sm:py-3 rounded-lg border transition-all duration-300 hover:border-white/20 hover:bg-white/5"
                    style={{ 
                      borderColor: colors.border,
                      background: "rgba(255,255,255,0.02)"
                    }}
                  >
                    <span 
                      className="text-xs sm:text-sm font-medium whitespace-nowrap"
                      style={{ color: colors.subtext }}
                    >
                      {sponsor}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Gradient overlays for fade effect */}
            <div 
              className="absolute inset-y-0 left-0 w-8 sm:w-12 pointer-events-none"
              style={{ 
                background: "linear-gradient(to right, #000000, transparent)" 
              }}
            />
            <div 
              className="absolute inset-y-0 right-0 w-8 sm:w-12 pointer-events-none"
              style={{ 
                background: "linear-gradient(to left, #000000, transparent)" 
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}