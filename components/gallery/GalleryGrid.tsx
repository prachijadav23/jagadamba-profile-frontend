"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Film,
  Camera,
  Search,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  galleryCategories,
  galleryItems,
  showcaseCategoryCards,
  galleryVideoCards,
  fullPlantFilmCard,
  GalleryCategory,
  ShowcaseCategoryCard,
} from "@/data/gallery";
import { videosList } from "@/data/videos";
import { VideoPlayerModal } from "@/components/video/VideoPlayerModal";
import { WorkingVideoCard } from "@/components/gallery/WorkingVideoCard";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "az" | "count">("latest");
  const [activeNavTab, setActiveNavTab] = useState<"photos" | "videos" | "film">("photos");

  // Lightbox modal state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Video player modal state
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState("full-combined-tour");

  // All Videos modal state
  const [allVideosModalOpen, setAllVideosModalOpen] = useState(false);

  // Refs for smooth scrolling to sections
  const photosRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);

  const handleTabClick = (tab: "photos" | "videos" | "film") => {
    setActiveNavTab(tab);
    if (tab === "photos" && photosRef.current) {
      photosRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (tab === "videos" && videosRef.current) {
      videosRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (tab === "film" && filmRef.current) {
      filmRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenVideo = (id: string) => {
    setSelectedVideoId(id);
    setVideoModalOpen(true);
  };

  // Filtered showcase cards (for "All" tab when not searching)
  const filteredShowcaseCards = useMemo(() => {
    let list = [...showcaseCategoryCards];
    if (sortBy === "az") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "count") {
      list.sort((a, b) => b.count - a.count);
    }
    return list;
  }, [sortBy]);

  // Filtered individual photo items (when category selected or searching)
  const filteredPhotos = useMemo(() => {
    let list = galleryItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory ||
        (activeCategory === "Cutting Process" &&
          (item.category === "Cutting Process" || item.category === "Machinery")) ||
        (activeCategory === "Products" && item.category === "Products") ||
        (activeCategory === "Team & Events" && item.category === "Team & Events") ||
        (activeCategory === "Quality & Inspection" && item.category === "Quality & Inspection") ||
        (activeCategory === "Logistics & Dispatch" && item.category === "Logistics & Dispatch") ||
        (activeCategory === "Plant & Infrastructure" && item.category === "Plant & Infrastructure");

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "az") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const openLightboxByItemId = (itemId: string) => {
    const idx = galleryItems.findIndex((item) => item.id === itemId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const stepLightbox = (dir: 1 | -1) => {
    if (lightboxIndex === null) return;
    const next = (lightboxIndex + dir + galleryItems.length) % galleryItems.length;
    setLightboxIndex(next);
  };

  return (
    <div className="flex flex-col w-full bg-white">
      {/* ══════════════════════════════════════════════════════════════════
          1. HERO SECTION: A Glimpse Into Our World (Dark Industrial)
          ══════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full bg-[#0A222D] text-white overflow-hidden pt-[calc(var(--nav-height)+36px)] sm:pt-[calc(var(--nav-height)+52px)] pb-10 sm:pb-14 border-b border-white/10">
        {/* Background facility image with dark gradient */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <Image
            src="/images/facility.jpg"
            alt="Jagdamba Profile Facility"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A222D] via-[#0A222D]/90 to-[#0A222D]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A222D] via-transparent to-black/50" />
        </div>

        {/* Ambient ember particle accents */}
        <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
          <span className="absolute left-[10%] bottom-10 w-1.5 h-1.5 rounded-full bg-[#FD6200] animate-ember-1" />
          <span className="absolute left-[40%] bottom-6 w-2 h-2 rounded-full bg-orange-400 animate-ember-2" />
          <span className="absolute left-[75%] bottom-12 w-1.5 h-1.5 rounded-full bg-[#FD6200] animate-ember-3" />
        </div>

        <Container className="relative z-10">
          {/* Top Row: Title on Left, 3 Stat Cards on Right */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 sm:pb-10">
            {/* Left Column: Eyebrow + Headline + Subtitle */}
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#FD6200]">
                  Gallery
                </span>
                <span className="h-0.5 w-8 bg-[#FD6200] inline-block" />
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black uppercase tracking-tight text-white leading-[1.08] mb-4">
                A Glimpse Into{" "}
                <span className="text-[#FD6200]">Our World</span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
                Explore our facilities, machinery, products, processes and the people
                behind our precision and quality.
              </p>
            </div>

            {/* Right Column: 3 Frosted Stat Cards */}
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap">
              {/* Stat 1: 500+ Photos */}
              <div className="flex-1 min-w-[130px] rounded-xl bg-black/45 border border-white/10 backdrop-blur-md p-3.5 sm:p-4 flex items-center gap-3 shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-[#FD6200]/20 border border-[#FD6200]/30 text-[#FD6200] flex items-center justify-center shrink-0">
                  <Camera size={20} />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-white leading-tight">
                    500+
                  </div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Photos
                  </div>
                </div>
              </div>

              {/* Stat 2: 50+ Videos */}
              <div className="flex-1 min-w-[130px] rounded-xl bg-black/45 border border-white/10 backdrop-blur-md p-3.5 sm:p-4 flex items-center gap-3 shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-[#FD6200]/20 border border-[#FD6200]/30 text-[#FD6200] flex items-center justify-center shrink-0">
                  <Play size={18} fill="currentColor" className="ml-0.5" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-white leading-tight">
                    50+
                  </div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Videos
                  </div>
                </div>
              </div>

              {/* Stat 3: 10+ Full Plant Films */}
              <div className="flex-1 min-w-[130px] rounded-xl bg-black/45 border border-white/10 backdrop-blur-md p-3.5 sm:p-4 flex items-center gap-3 shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-[#FD6200]/20 border border-[#FD6200]/30 text-[#FD6200] flex items-center justify-center shrink-0">
                  <Film size={20} />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-white leading-tight">
                    10+
                  </div>
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Full Plant Films
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tabs: 3 Main Selector Tabs */}
          <div className="pt-4 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Tab 1: Photos */}
              <button
                type="button"
                onClick={() => handleTabClick("photos")}
                className={cn(
                  "flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-300 border cursor-pointer",
                  activeNavTab === "photos"
                    ? "bg-[#0F303F] border-[#FD6200] text-white shadow-md shadow-[#FD6200]/15"
                    : "bg-[#061720]/80 border-white/10 text-slate-300 hover:bg-[#0F303F]/60 hover:text-white"
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    activeNavTab === "photos"
                      ? "bg-[#FD6200] text-white"
                      : "bg-white/10 text-slate-300"
                  )}
                >
                  <Camera size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Photos</div>
                  <div className="text-[11px] text-slate-400">Our facilities, products &amp; more</div>
                </div>
              </button>

              {/* Tab 2: Videos */}
              <button
                type="button"
                onClick={() => handleTabClick("videos")}
                className={cn(
                  "flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-300 border cursor-pointer",
                  activeNavTab === "videos"
                    ? "bg-[#0F303F] border-[#FD6200] text-white shadow-md shadow-[#FD6200]/15"
                    : "bg-[#061720]/80 border-white/10 text-slate-300 hover:bg-[#0F303F]/60 hover:text-white"
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    activeNavTab === "videos"
                      ? "bg-[#FD6200] text-white"
                      : "bg-white/10 text-slate-300"
                  )}
                >
                  <Play size={18} fill="currentColor" className="ml-0.5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Videos</div>
                  <div className="text-[11px] text-slate-400">Processes &amp; operations</div>
                </div>
              </button>

              {/* Tab 3: Full Plant Film */}
              <button
                type="button"
                onClick={() => handleTabClick("film")}
                className={cn(
                  "flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-300 border cursor-pointer",
                  activeNavTab === "film"
                    ? "bg-[#0F303F] border-[#FD6200] text-white shadow-md shadow-[#FD6200]/15"
                    : "bg-[#061720]/80 border-white/10 text-slate-300 hover:bg-[#0F303F]/60 hover:text-white"
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    activeNavTab === "film"
                      ? "bg-[#FD6200] text-white"
                      : "bg-white/10 text-slate-300"
                  )}
                >
                  <Film size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Full Plant Film</div>
                  <div className="text-[11px] text-slate-400">Complete plant tour</div>
                </div>
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          MAIN GALLERY CONTENT AREA (Inside Container)
          ══════════════════════════════════════════════════════════════════ */}
      <Container className="py-12 sm:py-16 flex flex-col gap-14 sm:gap-20">
        {/* ══════════════════════════════════════════════════════════════════
            2. PHOTOS SECTION: Filters + Search + Sort + Grid
            ══════════════════════════════════════════════════════════════════ */}
        <section ref={photosRef} id="section-photos" className="flex flex-col gap-6">
          {/* Section Header: Title on Left, Search & Sort on Right */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            {/* Left Title */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-6 bg-[#FD6200] rounded-full inline-block" />
                <h2 className="text-2xl sm:text-3xl font-black text-[#0A222D]">Photos</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
                Explore high-quality images of our plant, machinery, products, quality checks and more.
              </p>
            </div>

            {/* Right Controls: Search bar + Sort Dropdown */}
            <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
              {/* Search Input */}
              <div className="relative flex-1 sm:w-64">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search photos..."
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:border-[#FD6200] focus:ring-1 focus:ring-[#FD6200] transition-all shadow-xs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-lg px-2.5 py-2 shadow-xs shrink-0">
                <span className="text-slate-400 font-medium">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "latest" | "az" | "count")}
                  className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer text-xs"
                >
                  <option value="latest">Latest</option>
                  <option value="az">Title A-Z</option>
                  <option value="count">Count</option>
                </select>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {galleryCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                  }}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-[#FD6200] text-white shadow-sm shadow-[#FD6200]/30"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid Display:
              Condition A: If "All" is active and no search query, show the 10 Showcase Album Cards matching the screenshot!
              Condition B: If a specific category or search query is active, show the matching detailed photo items! */}
          {activeCategory === "All" && !searchQuery ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4.5">
              {filteredShowcaseCards.map((card) => (
                <div
                  key={card.id}
                  onClick={() => {
                    setActiveCategory(card.category);
                  }}
                  className="group relative aspect-[16/11] sm:aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200 hover:border-[#FD6200]/80"
                >
                  {/* Photo */}
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                  {/* Bottom Overlay Label: Camera Icon + Title (count) */}
                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between text-white z-10">
                    <div className="flex items-center gap-1.5 min-w-0 pr-1">
                      <Camera size={13} className="text-white shrink-0 opacity-90" />
                      <span className="text-xs sm:text-[13px] font-bold tracking-tight truncate drop-shadow">
                        {card.title}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-300 shrink-0">
                        ({card.count})
                      </span>
                    </div>
                  </div>

                  {/* Hover Expand Icon */}
                  <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 hover:bg-[#FD6200] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={12} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Active filter reset notice */}
              <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs">
                <span className="text-slate-600">
                  Showing <strong className="text-slate-900">{filteredPhotos.length}</strong> photos in{" "}
                  <span className="text-[#FD6200] font-bold">{activeCategory}</span>
                  {searchQuery && ` matching "${searchQuery}"`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-[#FD6200] hover:underline font-bold text-[11px]"
                >
                  Show All 10 Showcase Categories &rarr;
                </button>
              </div>

              {/* Photos Grid */}
              {filteredPhotos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredPhotos.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => openLightboxByItemId(item.id)}
                      className="group relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-0.5"
                    >
                      <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Top Spec Badge */}
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#0A222D]/90 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                          {item.badge}
                        </div>

                        {/* Hover Expand Icon */}
                        <div className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#FD6200] text-white flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                          <Maximize2 size={14} />
                        </div>
                      </div>

                      <div className="p-3 bg-white flex flex-col justify-between flex-1">
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FD6200] block mb-1">
                            {item.spec}
                          </span>
                          <h3 className="text-xs sm:text-sm font-bold text-[#0A222D] group-hover:text-[#FD6200] transition-colors leading-snug line-clamp-2">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
                  <Camera size={36} className="mx-auto text-slate-300 mb-2" />
                  <h4 className="text-sm font-bold text-slate-700">No matching photos found</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Try adjusting your search terms or selecting another category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FD6200] text-white text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            3. LOWER SPLIT SECTION: Working Videos (Left) & Full Plant Film (Right)
            ══════════════════════════════════════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 pt-6 border-t border-slate-200">
          {/* LEFT COLUMN: VIDEOS (4 Working Movable Videos) */}
          <div ref={videosRef} id="section-videos" className="lg:col-span-7 flex flex-col gap-5">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-1.5 h-5 bg-[#FD6200] rounded-full inline-block" />
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A222D]">Videos</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-500">
                  Watch our processes, machinery in action and quality checks.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAllVideosModalOpen(true)}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#FD6200] hover:text-[#E55500] hover:underline cursor-pointer shrink-0"
              >
                <span>View All Videos</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* 4 Working Movable Video Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {galleryVideoCards.map((vid) => (
                <WorkingVideoCard
                  key={vid.id}
                  title={vid.title}
                  duration={vid.duration}
                  videoSrc={vid.videoSrc}
                  poster={vid.poster}
                  category={vid.category}
                  onOpenModal={() => handleOpenVideo(vid.videoId)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: FULL PLANT FILM (Cinematic Wide Player Card) */}
          <div ref={filmRef} id="section-plant-film" className="lg:col-span-5 flex flex-col gap-5">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="w-1.5 h-5 bg-[#FD6200] rounded-full inline-block" />
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A222D]">Full Plant Film</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-500">
                  A complete tour of our plant, facilities, machinery and operations.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleOpenVideo("full-combined-tour")}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#FD6200] hover:text-[#E55500] hover:underline cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Featured Wide Working Video Card */}
            <div className="flex-1">
              <WorkingVideoCard
                title={fullPlantFilmCard.title}
                duration={fullPlantFilmCard.duration}
                videoSrc={fullPlantFilmCard.videoSrc}
                poster={fullPlantFilmCard.poster}
                category="Complete Tour"
                onOpenModal={() => handleOpenVideo(fullPlantFilmCard.videoId)}
                aspectRatio="wide"
                isFeatured
              />
            </div>
          </div>
        </section>
      </Container>

      {/* ══════════════════════════════════════════════════════════════════
          4. ALL VIDEOS BROWSER MODAL (12 Multilingual Reels)
          ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {allVideosModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setAllVideosModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden bg-[#0A222D] border border-white/20 shadow-2xl text-white"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-[#061720]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FD6200] text-white flex items-center justify-center">
                    <Film size={18} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      All Plant Videos &amp; Operation Reels
                    </h3>
                    <p className="text-xs text-slate-400">
                      Watch all {videosList.length} video reels with multilingual narration (English, Gujarati, Hindi).
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAllVideosModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FD6200] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Videos Grid */}
              <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {videosList.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => {
                      setAllVideosModalOpen(false);
                      handleOpenVideo(video.id);
                    }}
                    className="group relative rounded-xl overflow-hidden bg-[#0F303F] border border-white/10 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-video w-full bg-black overflow-hidden">
                      <Image
                        src={`/images/${video.category === "cnc-profile-cutting" ? "heavy-plate-cutting" : video.category === "transport" ? "dispatch" : video.category === "ut-testing" ? "ut-testing" : video.category === "steel-yard" ? "steel-yard" : "facility"}.jpg`}
                        alt={video.title}
                        fill
                        className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-[#FD6200] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play size={16} fill="currentColor" className="ml-0.5" />
                        </div>
                      </div>

                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-white">
                        {video.duration}
                      </span>

                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#0A222D]/90 text-[10px] font-bold text-[#FD6200] uppercase tracking-wider border border-white/10">
                        {video.badge}
                      </span>
                    </div>

                    <div className="p-3 bg-[#0A222D] flex-1 flex flex-col justify-between">
                      <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#FD6200] transition-colors line-clamp-1">
                        {video.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {video.screenText}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════════
          5. LIGHTBOX MODAL (Image Zoom & Navigation)
          ══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setLightboxIndex(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden bg-[#0A222D] border border-white/20 shadow-2xl text-white"
            >
              {/* Image Preview Box */}
              <div className="relative aspect-video sm:aspect-[16/10] w-full bg-black">
                <Image
                  src={galleryItems[lightboxIndex].image}
                  alt={galleryItems[lightboxIndex].title}
                  fill
                  priority
                  className="object-contain"
                />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/70 hover:bg-[#FD6200] text-white transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Prev / Next Buttons */}
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-black/60 hover:bg-[#FD6200] text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-black/60 hover:bg-[#FD6200] text-white transition-colors cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Caption & Specs */}
              <div className="p-4 sm:p-5 bg-[#0F303F] border-t border-[#143B4E]">
                <div className="flex items-center justify-between gap-3 mb-1.5 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FD6200]">
                    {galleryItems[lightboxIndex].badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {lightboxIndex + 1} of {galleryItems.length}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                  {galleryItems[lightboxIndex].title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {galleryItems[lightboxIndex].description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════════
          6. MULTILINGUAL VIDEO PLAYER MODAL
          ══════════════════════════════════════════════════════════════════ */}
      <VideoPlayerModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        activeVideoId={selectedVideoId}
      />
    </div>
  );
}
