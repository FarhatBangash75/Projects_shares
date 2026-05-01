import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const SLIDES = [
  {
    id: 1,
    image: null,
    bg: "linear-gradient(135deg,#fff7ed 0%,#ffedd5 100%)",
    badge: "New Arrivals",
    title: "Premium Footwear Collection",
    subtitle: "Handcrafted Peshawari Chappals",
    desc: "Traditional craftsmanship meets modern comfort",
    note: "Free Shipping on Orders Over Rs 5,000",
    phone: "0336-4494752",
    email: "info@karankhan.com.pk",
    accent: "#ea580c",
    dark: false,
  },
  {
    id: 2,
    image: null,
    bg: "linear-gradient(135deg,#fef3c7 0%,#fde68a 100%)",
    badge: "Special Offer",
    title: "Elegant Shawls & Mufflers",
    subtitle: "Handwoven woolen collections",
    desc: "Warmth & tradition combined",
    note: "Up to 30% OFF",
    phone: "0336-4494752",
    email: "info@karankhan.com.pk",
    accent: "#d97706",
    dark: false,
  },
  {
    id: 3,
    image: null,
    bg: "linear-gradient(135deg,#ecfccb 0%,#bef264 100%)",
    badge: "Best Sellers",
    title: "Leather Wallets & Accessories",
    subtitle: "Genuine leather, crafted to last",
    desc: "Classic designs for everyday elegance",
    note: "Premium Quality Guaranteed",
    phone: "0336-4494752",
    email: "info@karankhan.com.pk",
    accent: "#65a30d",
    dark: false,
  },
  {
    id: 4,
    image: null,
    bg: "linear-gradient(135deg,#f0fdfa 0%,#99f6e4 100%)",
    badge: "New Season",
    title: "Traditional Waistcoats",
    subtitle: "Elegant Kurtas & Waistcoats",
    desc: "Perfect for weddings & formal occasions",
    note: "Shop the Latest Collection",
    phone: "0336-4494752",
    email: "info@karankhan.com.pk",
    accent: "#0d9488",
    dark: false,
  },
];

const AUTO_INTERVAL = 5000;
const SWIPE_THRESHOLD = 50;

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animDir, setAnimDir] = useState("right");
  const [animating, setAnimating] = useState(false);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const isSwiping = useRef(false);

  const goTo = useCallback((idx, dir = "right") => {
    if (animating) return;
    setAnimDir(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 350);
  }, [animating]);

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length, "right");
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length, "left");
  }, [current, goTo]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTO_INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
    setPaused(true);
  };

  const onTouchMove = (e) => {
    if (touchStartX.current === null) return;
    const dx = Math.abs(e.touches[0].clientX - touchStartX.current);
    const dy = Math.abs(e.touches[0].clientY - touchStartY.current);

    if (dx > dy && dx > 10) {
      isSwiping.current = true;
      e.preventDefault();
    }
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;

    if (isSwiping.current && Math.abs(dx) >= SWIPE_THRESHOLD) {
      if (dx < 0) next();
      else prev();
    }

    touchStartX.current = null;
    touchStartY.current = null;
    isSwiping.current = false;

    setTimeout(() => setPaused(false), 800);
  };

  const slide = SLIDES[current];
  const bgStyle = slide.image
    ? { backgroundImage: `url(${slide.image})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { background: slide.bg };

  return (
    <div
      className="relative w-full select-none overflow-hidden mt-20 md:mt-24"
      style={{ minHeight: "450px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          ...bgStyle,
          opacity: animating ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      />

      {slide.image && <div className="absolute inset-0 bg-black/40" />}

      {/* Content */}
      <div
        className="relative z-10 flex items-center h-full min-h-[450px] px-6 md:px-16 lg:px-24"
        style={{
          opacity: animating ? 0 : 1,
          transform: animating
            ? `translateX(${animDir === "right" ? "-30px" : "30px"})`
            : "translateX(0)",
          transition: "all 0.4s ease",
        }}
      >
        <div className="max-w-[650px]">
          <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            {slide.badge}
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mt-4 text-gray-900">
            {slide.title}
          </h1>

          <p className="text-lg md:text-xl font-medium mt-2 text-gray-700">
            {slide.subtitle}
          </p>

          <p className="text-sm md:text-base mt-2 text-gray-600">
            {slide.desc}
          </p>

          <div className="mt-5">
            <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg text-sm font-semibold">
              {slide.note}
            </span>
          </div>

          <div className="flex gap-3 mt-6">
            <Link
              to="/shop"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Shop Now
            </Link>

            <Link
              to="/about"
              className="bg-white border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 w-10 h-10 rounded-full items-center justify-center"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 w-10 h-10 rounded-full items-center justify-center"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-6 bg-orange-500" : "w-2 bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}