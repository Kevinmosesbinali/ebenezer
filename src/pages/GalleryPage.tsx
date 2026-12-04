import { useEffect, useMemo, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';
import { GalleryItem } from '../types/cms';

const GALLERY_CATEGORIES = [
  'All',
  'Screen Printing',
  'Embroidery',
  'Training Activities',
  'Business Operations',
  'Projects & Events',
];

export function GalleryPage() {
  const { settings, gallery } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((g) => g.category === selectedCategory);
  }, [gallery, selectedCategory]);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <>
      <SeoHead
        title={`Gallery | ${settings.businessName}`}
        description="Photo gallery featuring screen printing, embroidery, vocational training activities, business operations, and community projects in Lilongwe, Malawi."
      />

      <section className="bg-[#0B1D3A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
            Visual Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Operations, Craft & Community Gallery
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Photographs from our screen printing press, embroidery machines, training workshops, supply operations, and sports skills activities.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#0B1D3A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#C59B27]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-base font-semibold text-[#0B1D3A]">No photographs in this category</p>
              <p className="text-sm text-slate-600 mt-1">Photographs uploaded via the Admin CMS will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#C59B27] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <MediaFrame
                      src={item.imageUrl}
                      alt={item.title}
                      title={item.title}
                      className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1D3A]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#A98218] font-medium mb-1">{item.category}</p>
                    <h2 className="font-display text-base font-bold text-[#0B1D3A]">{item.title}</h2>
                    {item.caption && (
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{item.caption}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#A98218]">{activePhoto.category}</p>
                <h3 className="font-display text-lg font-bold text-[#0B1D3A]">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 max-h-[65vh] flex items-center justify-center overflow-hidden">
              <MediaFrame
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                title={activePhoto.title}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>
            {activePhoto.caption && (
              <div className="px-6 py-4 bg-white border-t border-slate-100">
                <p className="text-sm text-slate-600">{activePhoto.caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
