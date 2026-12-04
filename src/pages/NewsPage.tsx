import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calendar, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';
import { NewsArticle } from '../types/cms';

const NEWS_CATEGORIES = [
  'All',
  'Company Announcement',
  'New Project',
  'Training Opportunity',
  'Business Update',
  'Community Activity',
];

export function NewsPage() {
  const { settings, news } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const publishedNews = useMemo(() => {
    const items = news.filter((n) => n.published);
    if (selectedCategory === 'All') return items;
    return items.filter((n) => n.category === selectedCategory);
  }, [news, selectedCategory]);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <>
      <SeoHead
        title={`News & Updates | ${settings.businessName}`}
        description="Official announcements, training opportunities, new projects, and community updates from Ebenezer Investments in Lilongwe, Malawi."
      />

      <section className="bg-[#0B1D3A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
            News & Updates
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Announcements, Training Notices & Updates
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Stay informed on new programmes, vocational training opportunities, and company news from Ebenezer Investments.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="News categories">
            {NEWS_CATEGORIES.map((cat) => (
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

          {publishedNews.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-base font-semibold text-[#0B1D3A]">No published updates in this category</p>
              <p className="text-sm text-slate-600 mt-1">Select another category or check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedNews.map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
                >
                  {article.imageUrl && (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <MediaFrame
                        src={article.imageUrl}
                        alt={article.title}
                        title={article.title}
                        className="w-full h-full"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                      <span className="font-medium text-[#A98218]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {article.publishedDate}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#0B1D3A] leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {article.summary}
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#A98218] transition-colors"
                      >
                        Read full update
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <span className="font-medium text-[#A98218]">{selectedArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedArticle.publishedDate}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {selectedArticle.imageUrl && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <MediaFrame
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  title={selectedArticle.title}
                  className="w-full h-full"
                />
              </div>
            )}
            <div className="p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">{selectedArticle.title}</h2>
              <p className="mt-3 text-sm font-medium text-slate-600">{selectedArticle.summary}</p>
              <div className="mt-6 pt-6 border-t border-slate-100 text-base text-slate-700 leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
