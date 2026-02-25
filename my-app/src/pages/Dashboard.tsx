import React, { useEffect, useRef, useState } from "react";
import ShoesBG1 from "../assets/shoe1.png";
import ShoesBG2 from "../assets/shoe2.png";
import ShoesBG3 from "../assets/shoe3.png";
import Navbar from "../pages/Navbar";
import Footer from "./Footer";

// Shoes related amenities data
const amenities = [
  {
    name: "Running Shoes",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
  },
  {
    name: "Sports Sneakers",
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop",
  },
  {
    name: "Basketball Shoes",
    img: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=300&fit=crop",
  },
  {
    name: "Casual Wear",
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop",
  },
  {
    name: "Gym Trainers",
    img: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=300&fit=crop",
  },
  {
    name: "Hiking Boots",
    img: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400&h=300&fit=crop",
  },
  {
    name: "Slip-On Loafers",
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=300&fit=crop",
  },
  {
    name: "Formal Shoes",
    img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=300&fit=crop",
  },
];

// Shoe Brands data
const brands = [
  { name: "Nike", color: "#111" },
  { name: "Adidas", color: "#000" },
  { name: "Puma", color: "#e60000" },
  { name: "Reebok", color: "#cc0000" },
  { name: "Crocs", color: "#4caf50" },
  { name: "FILA", color: "#1a1aff" },
  { name: "Skechers", color: "#e91e8c" },
  { name: "New Balance", color: "#cf102d" },
  { name: "Converse", color: "#111" },
  { name: "Vans", color: "#cc0000" },
  { name: "Asics", color: "#003da5" },
  { name: "Under Armour", color: "#e91e8c" },
];

// Duplicate brands for seamless infinite loop
const duplicatedBrands = [...brands, ...brands];

// Hero images
const heroImages = [ShoesBG1, ShoesBG2, ShoesBG3];

const Dashboard: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const visibleCount = 6;

 function handleLogout(): void {
  console.log("Logout clicked");
}

  // Auto play for brands carousel
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= brands.length) return 0;
        return prev + 1;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Auto play for hero carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? brands.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= brands.length ? 0 : prev + 1));
  };

  const itemWidth = 100 / visibleCount;

  return (
    <div className="w-full bg-white">
      {/* ===================== HERO SECTION ===================== */}
      <div className="relative w-full h-screen overflow-hidden">
        <Navbar />

        {/* Carousel Images */}
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute top-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ${
              index === heroIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          >
            <div className="absolute inset-0  bg-opacity-30"></div>
          </div>
        ))}

        <div className="relative flex flex-col items-start justify-center w-full h-full px-16 max-w-lg z-20">
          <h1
            className="text-6xl font-black uppercase leading-tight mb-4 drop-shadow-md"
            style={{ color: "#fff", fontFamily: "'Arial Black', sans-serif" }}
          >
            Step Into The <br /> Future
          </h1>

          <p className="text-base font-medium mb-8 text-white">
            Manage your performance, track your miles, <br />
            and outrun the competition.
          </p>

          <button
            className="px-6 py-3 text-white font-bold text-sm rounded hover:opacity-90 transition"
            style={{ backgroundColor: "#5cb85c" }}
            onClick={handleLogout}
          >
            Explore Stats
          </button>
        </div>

        {/* Wave cut at bottom */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
          <svg
            viewBox="0 0 1440 200"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full"
            style={{ height: "160px", display: "block" }}
          >
            <path
              d="M0,61 C200,80 400,180 720,190 C1040,180 1240,80 1440,61 L1440,200 L0,200 Z"
              fill="rgba(255,255,255,0.15)"
            />
            <path
              d="M0,41 C250,70 450,170 720,185 C990,170 1190,70 1440,41 L1440,200 L0,200 Z"
              fill="rgba(255,255,255,0.35)"
            />
            <path
              d="M0,21 C300,60 480,160 720,180 C960,160 1140,60 1440,21 L1440,200 L0,200 Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* ===================== SHOE COLLECTION SECTION ===================== */}
      <div className="w-full bg-gray-50 py-24 px-12">
        <h1 className="text-black font-extrabold text-6xl uppercase text-center pb-12">
          Shoe Collection Zone
        </h1>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {amenities.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3 group cursor-pointer"
                >
                  <div className="w-full overflow-hidden rounded-3xl shadow-lg bg-white">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-base font-bold text-gray-800 text-center">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/3 flex flex-col gap-6 items-center text-center">
            <h2 className="text-5xl font-black text-gray-900 leading-tight">
              20+ Premium <br /> Shoe Categories
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed font-semibold">
              Our shoe collection is thoughtfully curated beyond just style.
              With 100% comfort and performance across every pair, your stride
              and your style never stop.
            </p>
            <button
              className="w-fit px-10 py-5 text-white font-bold text-lg rounded-2xl transition-opacity duration-200 hover:opacity-90"
              style={{ backgroundColor: "#5cb85c" }}
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>

      {/* ===================== SHOP BY BRANDS SECTION ===================== */}
      <div className="w-full bg-gray-50 py-12 px-8">
        <div className="flex items-center justify-between max-w-7xl mx-auto mb-8">
          <h2 className="text-2xl font-black uppercase text-gray-800 tracking-widest mx-auto">
            Shop By Brands
          </h2>
          <div className="flex gap-2 absolute right-12">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full text-white font-bold flex items-center justify-center transition hover:opacity-80"
              style={{ backgroundColor: "#5cb85c" }}
            >
              ‹
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full text-white font-bold flex items-center justify-center transition hover:opacity-80"
              style={{ backgroundColor: "#5cb85c" }}
            >
              ›
            </button>
          </div>
        </div>

        <div
          className="max-w-7xl mx-auto overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            className="flex"
            style={{
              transform: `translateX(-${currentIndex * itemWidth}%)`,
              transition: "transform 0.6s ease-in-out",
              width: `${(duplicatedBrands.length / visibleCount) * 100}%`,
            }}
          >
            {duplicatedBrands.map((brand, index) => (
              <div
                key={index}
                className="flex items-center justify-center"
                style={{ width: `${100 / duplicatedBrands.length}%`, padding: "0 12px" }}
              >
                <div
                  className="w-32 h-32 rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 hover:shadow-xl"
                  style={{ border: "2px solid #f9f9f9" }}
                >
                  <span
                    className="text-lg font-black text-center px-2 leading-tight"
                    style={{ color: brand.color, fontFamily: "'Arial Black', sans-serif" }}
                  >
                    {brand.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {brands.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                backgroundColor: currentIndex % brands.length === i ? "#e91e8c" : "#ccc",
                transform: currentIndex % brands.length === i ? "scale(1.4)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export { Dashboard };