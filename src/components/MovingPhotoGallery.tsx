"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera, ArrowRight, Sparkles } from "lucide-react";

export interface EventPhoto {
  src: string;
  title: string;
  location: string;
  year: string;
  event: string;
}

const eventPhotos: EventPhoto[] = [
  {
    src: "/gallery/1st Vishwa Leader Dr. B. R. Ambedkar International Awards 2025 London/04785de9-eadc-4524-bcc1-2778f2265154.jpg",
    title: "Dr. Ambedkar International Awards Ceremony",
    location: "King's College London",
    year: "London 2026",
    event: "International Awards Gala",
  },
  {
    src: "/gallery/1st Vishwa Leader Dr. B. R. Ambedkar International Awards 2025 London/2206872b-e766-448c-b528-19490e447c41.jpg",
    title: "Academic Conference & Scholar Dialogues",
    location: "SOAS University of London",
    year: "London 2026",
    event: "SOAS Brunei Gallery Forum",
  },
  {
    src: "/gallery/1st Vishwa Leader Dr. B. R. Ambedkar International Awards 2025 London/0d5c5d1b-50d9-4934-b9ea-5a9d6a7d4676.jpg",
    title: "Global Diaspora Delegation Assembly",
    location: "London, UK",
    year: "London 2026",
    event: "International Business Summit",
  },
  {
    src: "/gallery/1st Vishwa Leader Dr. B. R. Ambedkar International Awards 2025 London/36fdc8e9-0bc0-4e03-8e3e-27b5c689fba5.jpg",
    title: "Presentation of Honors & Commendations",
    location: "Greenwood Theatre, London",
    year: "London 2026",
    event: "Awards Presentation",
  },
  {
    src: "/gallery/1st Vishwa Leader Dr. B. R. Ambedkar International Awards 2025 London/4bd1fa24-3c1d-4b46-b085-5e42a2cdfcfd.jpg",
    title: "Constitutional Advocacy & Keynote Discourse",
    location: "London Forums",
    year: "London 2026",
    event: "Global Discourse Session",
  },
  {
    src: "/gallery/1st Vishwa Leader Dr. B. R. Ambedkar International Awards 2025 London/f8695ec3-f822-4c5f-b0b8-41aa0fe87457.jpg",
    title: "International Guests & Conveners Meet",
    location: "London, UK",
    year: "London 2026",
    event: "Networking Banquet",
  },
  {
    src: "/gallery/London 2013/DSC_0028.jpg",
    title: "Heritage Tour & Landmark Commemoration",
    location: "London, UK",
    year: "Legacy Archive",
    event: "Historical Delegation",
  },
  {
    src: "/gallery/London 2013/DSC_0039.jpg",
    title: "Dr. B. R. Ambedkar Memorial Walk",
    location: "London, UK",
    year: "Legacy Archive",
    event: "Cultural Heritage Walk",
  },
  {
    src: "/gallery/London 2013/DSC_0106.jpg",
    title: "Scholars & Community Representatives",
    location: "London, UK",
    year: "Legacy Archive",
    event: "Community Leadership Assembly",
  },
  {
    src: "/gallery/IMG_20260609_114315.jpg",
    title: "Civil Rights Delegation & Global Representation",
    location: "Dharamshala",
    year: "Advocacy Summit",
    event: "International Diplomacy Meet",
  },
  {
    src: "/gallery/FB_IMG_1782913118126.jpg",
    title: "Empowerment & Leadership Forum",
    location: "Global Forums",
    year: "Leadership",
    event: "Vishwa Leader Convention",
  },
  {
    src: "/gallery/IMG-20260605-WA0032.jpg",
    title: "Commemorative Souvenir & Publication Release",
    location: "Mumbai / London",
    year: "Souvenir Edition",
    event: "Publication Milestone",
  },
];

export default function MovingPhotoGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [dragMoved, setDragMoved] = useState(false);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === "Escape") {
        setSelectedPhotoIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedPhotoIndex((prev) => (prev !== null ? (prev - 1 + eventPhotos.length) % eventPhotos.length : null));
      } else if (e.key === "ArrowRight") {
        setSelectedPhotoIndex((prev) => (prev !== null ? (prev + 1) % eventPhotos.length : null));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIndex]);

  // Mouse Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setDragMoved(false);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 5) setDragMoved(true);
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handlePhotoClick = (index: number) => {
    if (!dragMoved) {
      setSelectedPhotoIndex(index % eventPhotos.length);
    }
  };

  return (
    <section id="journey-gallery" className="py-20 md:py-24 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden select-none">
      {/* Background radial highlights */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-brandBlue/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3 max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Moments &amp; Memories
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
              A JOURNEY BEYOND BORDERS
            </h2>
            <p className="text-slate-300 text-base md:text-lg font-medium leading-relaxed">
              Moments. Milestones. Memories. A global vision in action.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="shrink-0"
          >
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 bg-brandBlue hover:bg-brandBlue/90 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-brandBlue/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>VIEW ALL MOMENTS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Shortlist Notice Callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-center gap-3.5 text-slate-300"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
            <Camera className="w-5 h-5" />
          </div>
          <p className="text-xs sm:text-sm text-center sm:text-left leading-relaxed">
            <strong className="text-amber-300 font-bold">Shortlist in Progress:</strong> The London 2026 photographs are currently being shortlisted. We will share the selected photographs shortly for uploading to the website.
          </p>
        </motion.div>
      </div>

      {/* Continuously Moving & Interactive Carousel */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Edge gradient masks */}
        <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none"></div>

        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing w-full flex select-none"
        >
          <div className="animate-ticker-train flex w-max gap-5 hover:[animation-play-state:paused] py-2 px-4">
            {[...eventPhotos, ...eventPhotos].map((photo, i) => (
              <div
                key={i}
                onClick={() => handlePhotoClick(i)}
                className="flex-shrink-0 w-[260px] sm:w-[320px] md:w-[360px] aspect-[16/10] relative group rounded-2xl overflow-hidden shadow-xl bg-slate-950 border border-slate-800 hover:border-amber-400/80 transition-all cursor-pointer transform hover:-translate-y-1 duration-300"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  loading="lazy"
                />
                
                {/* Overlay with info */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity flex flex-col justify-between p-4">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-brandBlue/80 backdrop-blur-sm border border-brandBlue/40 text-white px-2.5 py-0.5 rounded-full">
                      {photo.year}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-wider block">
                      {photo.location}
                    </span>
                    <h4 className="text-white text-sm font-bold font-display leading-snug line-clamp-1 mt-0.5">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-medium line-clamp-1">
                      {photo.event}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-4 flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5 text-[11px]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Drag or swipe to explore • Click to expand photo
        </span>
        <Link href="/gallery" className="text-amber-400 hover:text-amber-300 font-bold transition-colors flex items-center gap-1">
          Explore Spotlight Catalog &rarr;
        </Link>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-slate-950/60">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-black uppercase tracking-wider">
                    {eventPhotos[selectedPhotoIndex].year}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    {eventPhotos[selectedPhotoIndex].location}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedPhotoIndex(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Image Preview */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={eventPhotos[selectedPhotoIndex].src}
                  alt={eventPhotos[selectedPhotoIndex].title}
                  className="w-full h-full object-contain"
                />

                {/* Left/Right controls */}
                <button
                  onClick={() => setSelectedPhotoIndex((selectedPhotoIndex - 1 + eventPhotos.length) % eventPhotos.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setSelectedPhotoIndex((selectedPhotoIndex + 1) % eventPhotos.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption & Footer */}
              <div className="p-5 sm:p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-white text-base sm:text-lg font-bold font-display">
                    {eventPhotos[selectedPhotoIndex].title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {eventPhotos[selectedPhotoIndex].event}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/gallery"
                    onClick={() => setSelectedPhotoIndex(null)}
                    className="inline-flex items-center gap-2 bg-brandBlue hover:bg-brandBlue/90 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>View All Moments</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
