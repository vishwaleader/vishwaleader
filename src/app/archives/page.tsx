"use client";

import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { pdfDownloadsList, magazineCoversList, createSlug } from "./data";

export default function ArchivesPage() {

    return (
        <div className="min-h-screen bg-white font-sans pb-32">

            {/* Hero Section */}
            <div className="bg-brandBlue relative overflow-hidden min-h-screen flex flex-col items-center justify-between -mt-16 md:-mt-20 pt-28 md:pt-36 pb-8 mb-16 text-white">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10 my-auto">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight font-display">
                        The Document Archives
                    </h1>
                    <p className="text-blue-100 text-base md:text-xl max-w-2xl mx-auto leading-relaxed font-normal">
                        Access our complete repository of official circulars, academic abstracts, and a rich history of Vishwa Leader print magazines dating back over a decade. All documents are securely hosted and verified.
                    </p>
                </div>
                <div className="relative z-10 pt-4 flex flex-col items-center gap-2 text-blue-200 text-xs font-bold uppercase tracking-widest animate-bounce">
                  <span>Scroll Down to Explore Archives</span>
                  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                  </svg>
                </div>
            </div>

            {/* The Library (Shelves) */}
            <main className="max-w-7xl mx-auto px-6 py-16 space-y-20">
                {/* London 2026 Photo Slides Banner */}
                <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-amber-950 shadow-sm">
                    <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0 text-xl border border-amber-500/30">
                            <i className="fa-solid fa-file-powerpoint"></i>
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center justify-center sm:justify-start gap-2">
                                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-200/80 text-emerald-900 px-2.5 py-0.5 rounded">
                                    Available Now
                                </span>
                                <span className="text-xs font-bold text-amber-900">London 2026 Event Archives</span>
                            </div>
                            <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
                                Download the official PowerPoint slides (99 slides) highlighting the key moments of the London event.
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
                
                {/* Shelf 1: PDFs */}
                <section className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-3 gap-4">
                        <div className="flex items-center gap-3">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-slate-400" />
                                    Official Circulars & Conference Documents
                                </h2>
                                <p className="text-sm text-slate-500 pl-7">Verified PDF Downloads & Academic Forms</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full border border-slate-200">{pdfDownloadsList.length} Resources Available</span>
                    </div>

                    <div className="relative pb-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 pt-8 px-4 place-items-center max-w-5xl mx-auto">
                            {pdfDownloadsList.map((pdf, idx) => (
                                <Link href={`/archives/${createSlug(pdf.title)}`} key={idx} className="flex flex-col items-center text-center space-y-4 group cursor-pointer">
                                    <div className="relative w-[220px] h-[310px] active:scale-95 transition-transform duration-150">
                                        <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-brandDark to-slate-900 border border-slate-700/50 rounded-r-lg shadow-lg flex flex-col justify-between p-5 overflow-hidden">
                                            <div className="absolute top-0 left-0 w-4 h-full bg-black/30 border-r border-white/5 z-20"></div>
                                            <div className="self-end bg-brandBlue/90 backdrop-blur-sm border border-brandBlue/35 text-[9px] font-black text-white uppercase px-2 py-1 rounded tracking-widest z-10">PDF</div>
                                            <div className="pl-4 flex-grow flex items-center justify-center pt-2">
                                                <h4 className="font-display font-extrabold text-white text-sm leading-tight line-clamp-4 select-none">{pdf.title}</h4>
                                            </div>
                                            <div className="pl-4 border-t border-slate-800/80 pt-3 flex items-center justify-between text-[9px] font-mono text-slate-500 uppercase tracking-widest z-10">
                                                <span>VL DOC</span>
                                                <span>{pdf.size}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-[240px] space-y-2 mt-4 text-center">
                                        <h4 className="text-sm font-bold text-slate-800 leading-snug line-clamp-2 group-hover:text-brandBlue transition-colors font-display">{pdf.title}</h4>
                                        <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wide">{pdf.size} | PDF</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <div className="h-3 w-full bg-slate-100 border-t border-slate-200 rounded-lg mt-4 shadow-inner">
                        </div>
                    </div>
                </section>

                {/* Shelf 2: Magazines */}
                <section className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-3 gap-4">
                        <div className="flex items-center gap-4">
                            <img src="/assets/images/vishwaleader-logo-hd.png" alt="Legacy Vishwa Leader Logo" className="h-10 w-auto object-contain" style={{ maxWidth: '140px' }} />
                            <div>
                                <h2 className="text-xl font-semibold text-slate-900 flex items-center gap-2">Legacy Archive</h2>
                                <p className="text-sm text-slate-500">Our Historical Print Publications</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full border border-slate-200">{magazineCoversList.length} Issues Archived</span>
                    </div>

                    <div className="relative pb-10">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-8 gap-y-12 pt-6 px-4">
                            {magazineCoversList.map((cover, idx) => (
                                <Link href={`/archives/${createSlug(cover.title)}`} key={idx} className="flex flex-col items-center text-center space-y-4 group cursor-pointer">
                                    <div className="relative w-[110px] h-[160px] sm:w-[130px] sm:h-[190px] active:scale-95 transition-transform duration-150">
                                        <div className="relative w-full h-full bg-slate-900 border border-slate-800/80 rounded-md shadow-lg overflow-hidden">
                                            <img src={encodeURI(`/magazine-covers/${cover.src}`)} alt={cover.title} className="w-full h-full object-cover" loading="lazy" />
                                            <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-r from-black/45 to-transparent z-10"></div>
                                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-10"></div>
                                        </div>
                                    </div>
                                    <div className="w-[120px] sm:w-[140px] space-y-1">
                                        <h4 className="text-xs font-bold text-slate-800 leading-tight line-clamp-2 group-hover:text-brandBlue transition-colors font-display">{cover.title}</h4>
                                        <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider">{cover.date} | Issue</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <div className="h-3 w-full bg-slate-100 border-t border-slate-200 rounded-lg mt-4 shadow-inner">
                        </div>
                    </div>
                </section>
            </main>

        </div>
    );
}
