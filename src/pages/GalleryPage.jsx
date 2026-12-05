import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { GALLERY_ITEMS } from '../data/gallery';
import { apiRequest, getMediaUrl } from '../lib/api';

const DEFAULT_IMAGE_ITEMS = GALLERY_ITEMS.filter((item) => Boolean(item.image));

export default function GalleryPage() {
  const [galleryItems, setGalleryItems] = useState(DEFAULT_IMAGE_ITEMS);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let cancelled = false;
    apiRequest('/api/gallery')
      .then(({ ok, payload }) => {
        if (!cancelled && ok && Array.isArray(payload?.items)) {
          setGalleryItems(payload.items.filter((item) => Boolean(item.image)));
        }
      })
      .catch(() => {
        // Fallback to static image items if backend/MongoDB is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedItem = lightboxIndex !== null ? galleryItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null || galleryItems.length === 0) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % galleryItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, galleryItems.length]);

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Photo gallery showcasing documented community gatherings, women's skill training, and civic outreach of GREENS OF SOCIAL SOCIETY."
      />

      {/* Hero */}
      <section className="brand-gradient py-7 text-white sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#83C900]">
              Visual Archive
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Photo Gallery
            </h1>
          </div>
        </div>
      </section>

      {/* Responsive Image-Only Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {galleryItems.map((item, idx) => (
              <article
                key={item._id || item.id}
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Preview gallery photo"
                className="group break-inside-avoid overflow-hidden rounded-3xl border border-[#006B32]/12 bg-[#F4FAF3] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#006B32] cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={getMediaUrl(item.image)}
                    alt={item.title || 'GREENS OF SOCIAL SOCIETY gallery photo'}
                    className="w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-[#004D26]/0 opacity-0 transition duration-300 group-hover:bg-[#004D26]/35 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#004D26] shadow-md">
                      <ZoomIn className="h-4 w-4" />
                      View Larger
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal (Image Only) */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#004D26]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo preview"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#0c1b12] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/95 p-2 text-[#004D26] shadow-md transition hover:bg-[#F4FAF3] cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={getMediaUrl(selectedItem.image)}
              alt={selectedItem.title || 'Gallery photo'}
              className="max-h-[78vh] w-full object-contain"
            />

            <div className="flex items-center justify-center gap-3 bg-white/95 px-6 py-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + galleryItems.length) % galleryItems.length
                  )
                }
                className="rounded-full border border-[#006B32]/20 p-2 text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="px-2 text-xs font-semibold text-[#004D26]">
                {lightboxIndex + 1} / {galleryItems.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryItems.length)}
                className="rounded-full border border-[#006B32]/20 p-2 text-[#004D26] transition hover:bg-[#F4FAF3] cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
