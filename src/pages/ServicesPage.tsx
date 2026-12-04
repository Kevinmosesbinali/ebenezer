import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';

export function ServicesPage() {
  const { settings, services } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category)));
    return ['All', ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <>
      <SeoHead
        title={`Our Services | ${settings.businessName}`}
        description="Screen printing in Malawi, embroidery services in Lilongwe, vocational skills development, entrepreneurship training, business support, and product supply."
      />

      <section className="bg-[#0B1D3A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
            Our Services
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Commercial Production, Training & Enterprise Support
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Explore our core capabilities in Lilongwe, Malawi—from screen printing and embroidery to skills development, entrepreneurship advisory, and procurement.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Service categories">
            {categories.map((cat) => (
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

          {/* Service Detail Cards */}
          <div className="space-y-8">
            {filteredServices.map((service, index) => (
              <article
                key={service.id}
                id={service.slug}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 min-h-[240px] bg-slate-100">
                  <MediaFrame
                    src={service.imageUrl}
                    alt={`${service.title} — Ebenezer Investments`}
                    title={service.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-mono tabular-nums font-semibold text-[#A98218]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1D3A]">{service.title}</h2>
                    <p className="mt-3 text-base text-slate-600 leading-relaxed">{service.description}</p>

                    {service.benefits.length > 0 && (
                      <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                          Key Benefits
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                              <Check className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Enquire About This Service
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
