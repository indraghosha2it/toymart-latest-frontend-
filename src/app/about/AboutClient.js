'use client';

import Image from 'next/image';
import {
  ArrowRight, ArrowLeft, Leaf, Heart, Sparkles, Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const BRAND = '#CC1D34';
const CAROUSEL_INTERVAL = 3500; // 3.5s
const GALLERY_PER_PAGE = 6;

const ICONS = { FaLeaf: Leaf, FaHeart: Heart, FaUsers: Users, FaStar: Sparkles };

export default function AboutClient() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [storyIdx, setStoryIdx] = useState(0);
  const [journeyIdx, setJourneyIdx] = useState(0);

  // ---- gallery state ----
  const [galleryPage, setGalleryPage] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null); // null = closed

  // ---- fetch data ----
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/about/page`);
        const json = await res.json();
        if (!cancelled && json.success) setData(json.data);
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const storyImages = data?.brandStory?.images || [];

  // ---- auto-rotate brand story carousel ----
  useEffect(() => {
    if (storyImages.length < 2) return;
    const t = setInterval(() => {
      setStoryIdx((p) => (p + 1) % storyImages.length);
    }, CAROUSEL_INTERVAL);
    return () => clearInterval(t);
  }, [storyImages.length]);

  // ---- lightbox keyboard + body scroll lock ----
  useEffect(() => {
    if (lightboxIdx === null) return;
    const imgs = data?.gallery?.images || [];
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((p) => (p + 1) % imgs.length);
      if (e.key === 'ArrowLeft')  setLightboxIdx((p) => (p - 1 + imgs.length) % imgs.length);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIdx, data]);

  // ---- smooth scroll helper ----
  const handleHeroButton = (e, link) => {
    const target = link || '#brand-story';
    if (target.startsWith('#')) {
      e.preventDefault();
      document.getElementById(target.slice(1))?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center bg-[#f7f4ef]">
          <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#879681] border-t-transparent" />
        </div>
        <Footer />
      </>
    );
  }
  if (!data) return null;

  const { hero, brandStory, journey, craftsmanship, artisan, gallery, cta } = data;
  const journeyItems = journey?.items || [];
  const currentJourney = journeyItems[journeyIdx] || journeyItems[0];

  const nextStory = () => storyImages.length > 1 && setStoryIdx((p) => (p + 1) % storyImages.length);
  const prevStory = () => storyImages.length > 1 && setStoryIdx((p) => (p - 1 + storyImages.length) % storyImages.length);

  const nextJourney = () => setJourneyIdx((p) => (p + 1) % Math.max(journeyItems.length, 1));
  const prevJourney = () => setJourneyIdx((p) => (p - 1 + journeyItems.length) % Math.max(journeyItems.length, 1));

  return (
    <>
      <Navbar />

      <main className="relative z-10 min-h-screen bg-[#f7f4ef] text-[#29362f]">

        {/* =====================================================
            HERO
        ===================================================== */}
        <section className="relative overflow-hidden -mt-16 ">
          <div className="relative min-h-[300px] sm:min-h-[340px] md:min-h-[380px]">
            {hero?.image && (
              <Image src={hero.image} alt={hero.imageAlt || ''} fill priority className="object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#f7f4ef]/95 via-[#f7f4ef]/75 to-transparent" />

            <div className="relative z-10 mx-auto flex min-h-[300px] max-w-7xl items-center px-4 py-8 sm:min-h-[340px] sm:px-6 sm:py-10  md:min-h-[380px] md:px-10">
              <div className="max-w-lg">
                {hero?.badge && (
                  <p className="mb-2 text-[10px] font-medium tracking-[0.18em] text-[#7e897e] sm:text-[11px]">
                    {hero.badge}
                  </p>
                )}

                <h1 className="font-serif text-xl leading-[1.15] text-[#29362f] sm:text-2xl md:text-4xl">
                  {hero?.title}
                  {hero?.highlightedText && (
                    <>
                      <br />
                      <span style={{ color: BRAND }}>{hero.highlightedText}</span>
                    </>
                  )}
                </h1>

                {hero?.description && (
                  <p className="mt-2.5 max-w-md text-[11px] leading-5 text-[#687169] sm:mt-3 sm:text-xs sm:leading-6 md:text-sm">
                    {hero.description}
                  </p>
                )}

                {hero?.primaryButton?.isActive !== false && hero?.primaryButton?.text && (
                  <a
                    href={hero.primaryButton.link || '#brand-story'}
                    onClick={(e) => handleHeroButton(e, hero.primaryButton.link)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] text-white transition hover:opacity-90 sm:px-5 sm:py-2.5 sm:text-xs"
                    style={{ backgroundColor: BRAND }}
                  >
                    {hero.primaryButton.text}
                    <ArrowRight size={13} />
                  </a>
                )}
              </div>
            </div>

            <div className="absolute bottom-5 left-8 hidden md:block" style={{ color: '#8B9D83' }}>
              <Leaf size={38} strokeWidth={1} />
            </div>
          </div>
        </section>


        {/* =====================================================
            BRAND STORY — auto carousel
        ===================================================== */}
        <section id="brand-story" className="px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-14">
          <div className="mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-2 md:gap-12">

            {/* Carousel */}
            <div className="relative">
              <div className="relative h-[220px] w-full overflow-hidden rounded-lg sm:h-[280px] md:h-[320px]">
                {storyImages.length > 0 ? (
                  <>
                    {storyImages.map((img, i) => (
                      <div
                        key={i}
                        className={`absolute inset-0 transition-opacity duration-700 ${
                          i === storyIdx ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <Image src={img.url} alt={img.alt || ''} fill className="object-cover" />
                      </div>
                    ))}

                    {/* Per-image caption badge */}
                    {(storyImages[storyIdx]?.caption || storyImages[storyIdx]?.alt) && (
                      <div className="pointer-events-none absolute bottom-3 left-3 bg-[#f7f4ef]/90 px-3 py-1.5 backdrop-blur-sm sm:px-4 sm:py-2">
                        <p className="text-[9px] tracking-wider text-[#7e897e] sm:text-[10px]">
                          {storyImages[storyIdx]?.caption || storyImages[storyIdx]?.alt}
                        </p>
                      </div>
                    )}

                    {/* Arrows */}
                    {storyImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={prevStory}
                          aria-label="Previous image"
                          className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] transition hover:scale-110 sm:left-3 sm:h-10 sm:w-10"
                        >
                          <ArrowLeft size={20} strokeWidth={2} />
                        </button>
                        <button
                          type="button"
                          onClick={nextStory}
                          aria-label="Next image"
                          className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] transition hover:scale-110 sm:right-3 sm:h-10 sm:w-10"
                        >
                          <ArrowRight size={20} strokeWidth={2} />
                        </button>

                        {/* Dots */}
                        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5">
                          {storyImages.map((_, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setStoryIdx(i)}
                              aria-label={`Go to image ${i + 1}`}
                              className={`h-1.5 rounded-full transition-all ${
                                i === storyIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/60'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#e6e2da] text-xs text-[#7e897e]">
                    No images
                  </div>
                )}
              </div>
            </div>

            {/* Text */}
            <div>
              {brandStory?.badge && (
                <p className="text-[10px] font-medium tracking-[0.2em] text-[#7e897e]">
                  {brandStory.badge}
                </p>
              )}

              <h2 className="mt-2 font-serif text-xl leading-tight text-[#29362f] sm:text-2xl md:text-3xl">
                {brandStory?.title}
                {brandStory?.highlightedText && (
                  <>
                    <br />
                    <span style={{ color: BRAND }}>{brandStory.highlightedText}</span>
                  </>
                )}
              </h2>

              {brandStory?.description && (
                <p className="mt-3 text-[11px] leading-5 text-[#687169] sm:mt-4 sm:text-xs sm:leading-6 md:text-sm">
                  {brandStory.description}
                </p>
              )}

              {(brandStory?.features || []).length > 0 && (
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#e2ddd4] pt-4 sm:gap-3 sm:pt-5">
                  {brandStory.features.map((f, i) => {
                    const Icon = ICONS[f.icon] || Leaf;
                    return (
                      <div key={i}>
                        <Icon size={16} strokeWidth={1.4} style={{ color: BRAND }} />
                        <p className="mt-1 text-[10px] font-medium sm:mt-1.5 sm:text-[11px]">
                          {f.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>


        {/* =====================================================
            JOURNEY
        ===================================================== */}
        {journey && journeyItems.length > 0 && (
          <section className="bg-[#edf1ea] px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-14">
            <div className="mx-auto max-w-7xl">
              <div className="mb-6 grid gap-4 md:mb-8 md:grid-cols-[220px_1fr] md:gap-8">
                <div>
                  {journey.badge && (
                    <p className="text-[10px] tracking-[0.2em] text-[#7e897e]">{journey.badge}</p>
                  )}
                  <h2 className="mt-2 font-serif text-xl leading-tight sm:text-2xl md:text-3xl">
                    {journey.title}
                    {journey.highlightedText && (
                      <>
                        <br />
                        <span style={{ color: BRAND }}>{journey.highlightedText}</span>
                      </>
                    )}
                  </h2>
                  {journey.description && (
                    <p className="mt-2.5 text-[11px] leading-5 text-[#687169] sm:mt-3 sm:text-xs sm:leading-6">
                      {journey.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 md:hidden">
                  <button
                    onClick={prevJourney}
                    aria-label="Previous"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c5d5be] bg-white"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <span className="text-[10px] text-[#7e897e]">
                    {journeyIdx + 1} / {journeyItems.length}
                  </span>
                  <button
                    onClick={nextJourney}
                    aria-label="Next"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c5d5be] bg-white"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              <div className="relative hidden md:block">
                <div className="absolute left-0 right-0 top-[26px] h-px bg-[#c5d5be]" />
                <div
                  className="grid gap-5"
                  style={{ gridTemplateColumns: `repeat(${journeyItems.length}, minmax(0,1fr))` }}
                >
                  {journeyItems.map((item, i) => (
                    <button key={i} onClick={() => setJourneyIdx(i)} className="group text-left">
                      <div
                        className={`relative z-10 mb-3 flex h-[52px] w-[52px] items-center justify-center overflow-hidden rounded-full border-[3px] bg-white shadow-sm transition-all ${
                          journeyIdx === i
                            ? 'border-[#CC1D34] ring-2 ring-[#CC1D34]/20'
                            : 'border-[#edf1ea]'
                        }`}
                      >
                        {item.image && (
                          <Image src={item.image} alt={item.year || ''} fill className="object-cover" />
                        )}
                      </div>
                      <p className={`font-serif text-base ${journeyIdx === i ? 'text-[#CC1D34]' : 'text-[#29362f]'}`}>
                        {item.year}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#29362f]">{item.title}</p>
                      <p className="mt-1.5 text-[10px] leading-4 text-[#687169]">{item.text}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:hidden">
                {currentJourney && (
                  <div className="rounded-lg border border-[#d4ded1] bg-white p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-[3px] border-[#CC1D34]">
                        {currentJourney.image && (
                          <Image src={currentJourney.image} alt={currentJourney.year || ''} fill className="object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-serif text-lg text-[#CC1D34]">{currentJourney.year}</p>
                        <p className="text-[11px] font-semibold text-[#29362f]">{currentJourney.title}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-[11px] leading-5 text-[#687169]">{currentJourney.text}</p>

                    <div className="mt-4 flex items-center justify-center gap-1.5">
                      {journeyItems.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setJourneyIdx(i)}
                          aria-label={`Go to item ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all ${
                            journeyIdx === i ? 'w-5 bg-[#CC1D34]' : 'w-1.5 bg-[#c5d5be]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}


        {/* =====================================================
            CRAFTSMANSHIP
        ===================================================== */}
       {craftsmanship && (craftsmanship.cards || []).length > 0 && (
  <section className="px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-14">
    <div className="mx-auto max-w-7xl">
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-8">
        <div>
          {craftsmanship.badge && (
            <p className="text-[10px] tracking-[0.2em] text-[#7e897e]">{craftsmanship.badge}</p>
          )}
          <h2 className="mt-2 font-serif text-xl leading-tight sm:text-2xl md:text-3xl">
            {craftsmanship.title}
            {craftsmanship.highlightedText && (
              <>
                <br />
                <span style={{ color: BRAND }}>{craftsmanship.highlightedText}</span>
              </>
            )}
          </h2>
          {craftsmanship.description && (
            <p className="mt-3 max-w-md text-[11px] leading-5 text-[#687169] sm:mt-4 sm:text-xs sm:leading-6">
              {craftsmanship.description}
            </p>
          )}
          {craftsmanship.button?.isActive !== false && craftsmanship.button?.text && (
            <a
              href={craftsmanship.button.link || '#'}
              className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] text-white transition hover:opacity-90 sm:px-5 sm:py-2.5"
              style={{ backgroundColor: BRAND }}
            >
              {craftsmanship.button.text}
              <ArrowRight size={13} />
            </a>
          )}
        </div>

        {/* 3 cards per row on all screens */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {craftsmanship.cards.map((c, i) => (
            <div key={i} className="group">
              <div className="relative aspect-square overflow-hidden rounded-lg">
                {c.image && (
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <h3 className="mt-2 font-serif text-[11px] sm:text-xs md:text-base">{c.title}</h3>
              <p className="mt-0.5 text-[9px] leading-4 text-[#7e897e] md:text-[11px]">{c.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)}


        {/* =====================================================
            ARTISAN
        ===================================================== */}
        {artisan && (
          <section className="bg-[#F2EFE6] px-4 py-5 sm:px-6 sm:py-6 md:px-10 md:py-8 lg:py-10">
            <div className="mx-auto grid max-w-7xl items-center gap-4 sm:gap-5 md:grid-cols-[0.85fr_1.35fr_0.75fr] md:gap-7 lg:gap-10">

              <div className="flex flex-col justify-center">
                {artisan.badge && (
                  <p className="text-[8px] font-medium tracking-[0.16em] text-[#73766E] sm:text-[9px]">
                    {artisan.badge}
                  </p>
                )}

                <h2 className="mt-1.5 font-serif text-[17px] leading-[1.15] text-[#30352F] sm:text-xl md:text-[22px] lg:text-2xl">
                  {artisan.title}
                  {artisan.highlightedText && (
                    <>
                      <br />
                      <span className="text-[#405348]">{artisan.highlightedText}</span>
                    </>
                  )}
                </h2>

                {artisan.description && (
                  <p className="mt-2 max-w-sm text-[9px] leading-[1.5] text-[#73766E] sm:text-[10px] md:text-[11px]">
                    {artisan.description}
                  </p>
                )}

                {artisan.button?.isActive !== false && artisan.button?.text && (
                  <a
                    href={artisan.button.link || '#'}
                    className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#CC1D34] px-3 py-1.5 text-[8px] font-medium text-white transition hover:bg-[#D03347] sm:px-4 sm:py-2 sm:text-[9px]"
                  >
                    {artisan.button.text}
                    <ArrowRight size={10} />
                  </a>
                )}
              </div>

              <div className="relative h-[115px] overflow-hidden sm:h-[140px] md:h-[155px] lg:h-[175px]">
                {artisan.image && (
                  <Image
                    src={artisan.image}
                    alt={artisan.imageAlt || ''}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                )}
              </div>

              <div className="relative flex min-h-[115px] items-center bg-[#F7F4EC] px-4 py-4 sm:min-h-[140px] sm:px-5 md:min-h-[155px] md:px-6 lg:min-h-[175px]">
                <Leaf
                  className="absolute right-3 top-3"
                  style={{ color: 'rgba(113,129,111,0.45)' }}
                  size={25}
                  strokeWidth={1}
                />

                <div className="pr-5">
                  {artisan.quote && (
                    <p className="font-serif text-[10px] leading-[1.65] text-[#30352F] sm:text-[11px] md:text-xs lg:text-[13px]">
                      “{artisan.quote}”
                    </p>
                  )}

                  {artisan.quoteAuthor && (
                    <p className="mt-2 text-[8px] text-[#73766E] sm:text-[9px]">
                      — {artisan.quoteAuthor}
                    </p>
                  )}
                </div>
              </div>

            </div>
          </section>
        )}


        {/* =====================================================
            GALLERY — 6 per page + lightbox
        ===================================================== */}
        {gallery && (gallery.images || []).length > 0 && (() => {
          const galleryImages = gallery.images || [];
          const totalPages = Math.ceil(galleryImages.length / GALLERY_PER_PAGE);
          const start = galleryPage * GALLERY_PER_PAGE;
          const pageImages = galleryImages.slice(start, start + GALLERY_PER_PAGE);

          const nextPage = () => setGalleryPage((p) => (p + 1) % totalPages);
          const prevPage = () => setGalleryPage((p) => (p - 1 + totalPages) % totalPages);

          return (
            <section className="px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-14">
              <div className="mx-auto max-w-7xl">
                {/* Header row with desktop arrows */}
                <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
                  <div>
                    {gallery.badge && (
                      <p className="text-[10px] tracking-[0.2em] text-[#7e897e]">
                        {gallery.badge}
                      </p>
                    )}
                    <h2 className="mt-1.5 font-serif text-xl sm:text-2xl md:text-3xl">
                      {gallery.title}
                    </h2>
                  </div>

                  {totalPages > 1 && (
                    <div className="hidden shrink-0 items-center gap-2 md:flex">
                      <button
                        type="button"
                        onClick={prevPage}
                        aria-label="Previous images"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c5d5be] bg-white text-[#29362f] transition hover:bg-[#edf1ea]"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={nextPage}
                        aria-label="Next images"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c5d5be] bg-white text-[#29362f] transition hover:bg-[#edf1ea]"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Uniform grid — all aspect-square */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-6">
                  {pageImages.map((img, i) => {
                    const globalIdx = start + i;
                    return (
                      <button
                        key={globalIdx}
                        type="button"
                        onClick={() => setLightboxIdx(globalIdx)}
                        className="group relative aspect-square overflow-hidden rounded-md focus:outline-none focus:ring-2 focus:ring-[#CC1D34]"
                        aria-label={`Open image ${globalIdx + 1}`}
                      >
                        <Image
                          src={img.url}
                          alt={img.alt || `Our work ${globalIdx + 1}`}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Mobile arrows */}
                {totalPages > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-2 md:hidden">
                    <button
                      type="button"
                      onClick={prevPage}
                      aria-label="Previous images"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c5d5be] bg-white text-[#29362f]"
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={nextPage}
                      aria-label="Next images"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c5d5be] bg-white text-[#29362f]"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}

                {/* Page dots */}
                {totalPages > 1 && (
                  <div className="mt-3 flex items-center justify-center gap-1.5">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setGalleryPage(i)}
                        aria-label={`Go to page ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === galleryPage ? 'w-5 bg-[#CC1D34]' : 'w-1.5 bg-[#c5d5be]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* ============ LIGHTBOX ============ */}
              {lightboxIdx !== null && (
                <div
                  className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm mt-12"
                  onClick={() => setLightboxIdx(null)}
                >
                  {/* Close */}
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="Close"
                    className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white backdrop-blur-md transition hover:bg-white/20 sm:right-5 sm:top-5"
                  >
                    ×
                  </button>

                  {/* Counter */}
                  <div className="absolute left-3 top-3 z-10 rounded-full bg-white/10 px-3 py-1 text-[11px] text-white backdrop-blur-md sm:left-5 sm:top-5 sm:text-xs">
                    {lightboxIdx + 1} / {galleryImages.length}
                  </div>

                  {/* Prev */}
                  {galleryImages.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx((p) =>
                          (p - 1 + galleryImages.length) % galleryImages.length
                        );
                      }}
                      aria-label="Previous image"
                      className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] transition hover:scale-110 sm:left-5 sm:h-14 sm:w-14"
                    >
                      <ArrowLeft size={28} />
                    </button>
                  )}

                  {/* Image */}
                  <div
                    className="relative h-[70vh] w-[92vw] max-w-5xl sm:h-[80vh]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={galleryImages[lightboxIdx]?.url}
                      alt={galleryImages[lightboxIdx]?.alt || ''}
                      fill
                      className="object-contain"
                      sizes="100vw"
                      priority
                    />
                  </div>

                  {/* Next */}
                  {galleryImages.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx((p) => (p + 1) % galleryImages.length);
                      }}
                      aria-label="Next image"
                      className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] transition hover:scale-110 sm:right-5 sm:h-14 sm:w-14"
                    >
                      <ArrowRight size={28} />
                    </button>
                  )}
                </div>
              )}
            </section>
          );
        })()}


        {/* =====================================================
            CTA
        ===================================================== */}
      {cta && (
  <section className="relative overflow-hidden">
    <div className="relative min-h-[180px] sm:min-h-[200px] md:min-h-[240px]">
      {cta.backgroundImage && (
        <Image src={cta.backgroundImage} alt={cta.title || ''} fill className="object-cover" />
      )}

      {/* Cream overlay */}
      <div className="absolute inset-0 bg-[#F1EFE3]/70" />

      <div className="relative z-10 flex min-h-[180px] items-center justify-center px-4 text-center sm:min-h-[200px] sm:px-5 md:min-h-[240px]">
        <div className="max-w-xl text-[#29362f]">
          <Sparkles className="mx-auto mb-2.5 opacity-70 sm:mb-3" size={18} strokeWidth={1.2} />
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl">{cta.title}</h2>
          {cta.description && (
            <p className="mx-auto mt-2.5 max-w-md text-[11px] leading-5 text-[#5a6660] sm:mt-3 sm:text-xs md:text-sm">
              {cta.description}
            </p>
          )}
          {cta.primaryButton?.isActive !== false && cta.primaryButton?.text && (
            <a
              href={cta.primaryButton.link || '#'}
              className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium text-white transition hover:opacity-90 sm:px-5 sm:py-2.5"
              style={{ backgroundColor: BRAND }}
            >
              {cta.primaryButton.text}
              <ArrowRight size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  </section>
)}

      </main>

      <Footer />
    </>
  );
}