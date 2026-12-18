"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Preloader from "@/components/Preloader";
import { 
  X, ChevronLeft, ChevronRight, Maximize, Play, Pause 
} from "lucide-react";
import galleryDataRaw from "./gallery_data.json";
import { motion } from "framer-motion";

interface GalleryItem {
  src: string;
  title: string;
  desc: string;
  category: string;
  tags: string[];
  isPopular: boolean;
  isFeatured: boolean;
  date: string;
}

const galleryItems: GalleryItem[] = galleryDataRaw as GalleryItem[];
const categories = ["All", ...Array.from(new Set(galleryItems.map((item) => item.category)))];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(48);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);
  const displayedItems = filteredItems.slice(0, visibleCount);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500); // Quick animation simulation
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null));
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  if (loading) return <Preloader />;

  return (
    <>
      <div className="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col justify-between">

        {/* Hero Section */}
        <div className="bg-brandBlue relative overflow-hidden min-h-screen flex flex-col items-center justify-between -mt-16 md:-mt-20 pt-28 md:pt-36 pb-8 mb-16 text-white shrink-0">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
            <div className="max-w-4xl mx-auto px-6 text-center relative z-10 my-auto">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight font-display">
                    Media Catalog
                </h1>
                <p className="text-blue-100 text-base md:text-xl max-w-2xl mx-auto leading-relaxed font-normal">
                    A responsive, high-performance visual catalog displaying all {galleryItems.length} archival items.
                </p>
            </div>
            <div className="relative z-10 pt-4 flex flex-col items-center gap-2 text-blue-200 text-xs font-bold uppercase tracking-widest animate-bounce">
              <span>Scroll Down to Explore Gallery</span>
              <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
        </div>

        {/* Gallery Image Grid */}
        <main className="flex-grow w-full pb-32 pt-16">
          <section className="max-w-7xl mx-auto px-6">
            {/* London 2026 Photo Slides Banner */}
            <div className="mb-12 bg-amber-50 border border-amber-200/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-amber-950 shadow-sm">
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0 text-xl border border-amber-500/30">
                        <i className="fa-solid fa-file-powerpoint"></i>
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                            <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-200/80 text-emerald-900 px-2.5 py-0.5 rounded">
                                Available Now
                            </span>
                            <span className="text-xs font-bold text-amber-900">London 2026 Key Moments</span>
                        </div>
                        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
                            Download the official PPT slides (99 slides) highlighting the key moments of the London event.
                        </p>
                    </div>
                </div>
                <a
                    href="/downloads/london-2026-photo-slides.pptx"
                    download="London-Event-Key-Moments-Photo-Slides.pptx"
                    className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shadow-sm"
                >
                    <i className="fa-solid fa-download"></i> Download PPTX
                </a>
            </div>

            {/* Category Filter Tabs */}
            <div className="mb-8 flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const count = cat === "All" ? galleryItems.length : galleryItems.filter((i) => i.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisibleCount(48);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                      active
                        ? "bg-brandBlue text-white border-brandBlue shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {displayedItems.map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx % 10 * 0.05 }}
                  key={item.src}
                  onClick={() => {
                    setLightboxIndex(idx);
                  }}
                  className="group flex flex-col bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-md transition-all cursor-pointer overflow-hidden"
                >
                  <div className="relative aspect-video bg-slate-100 overflow-hidden shrink-0">
                    <img 
                      src={item.src} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm border border-slate-200 text-[10px] font-mono font-medium text-slate-600 px-2 py-0.5 rounded-md shadow-sm">
                      {item.date.split('-')[0]}
                    </div>
                  </div>
                  
                  {/* Clean Bottom Info */}
                  <div className="p-4 flex flex-col flex-grow items-center justify-center">
                    <span className="text-[14px] font-medium text-slate-800 text-center">{item.category}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {visibleCount < filteredItems.length && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 48)}
                  className="px-6 py-3 rounded-xl bg-brandBlue hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
                >
                  Load More Photos ({filteredItems.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </section>
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500 bg-white">
          <p>© 2026 <span translate="no" className="notranslate">Vishwa Leader</span> Techmedia Private Limited. All Rights Reserved.</p>
        </footer>
      </div>

      {/* Simple Fullscreen Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[999999] bg-black flex items-center justify-center">
          <button 
            onClick={() => {
              setLightboxIndex(null);
            }}
            className="absolute top-4 right-4 text-white hover:text-gray-300 text-3xl focus:outline-none p-2 bg-black/30 hover:bg-black/50 rounded-full z-10 transition-colors" 
            aria-label="Close"
          >
            <X className="size-8" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null));
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 focus:outline-none p-3 bg-black/40 hover:bg-black/60 rounded-full transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-8" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 focus:outline-none p-3 bg-black/40 hover:bg-black/60 rounded-full transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="size-8" />
          </button>
          <img 
            src={filteredItems[lightboxIndex].src} 
            alt={filteredItems[lightboxIndex].title || "Fullscreen"} 
            className="max-w-full max-h-full object-contain" 
          />
        </div>,
        document.body
      )}
    </>
  );
}
