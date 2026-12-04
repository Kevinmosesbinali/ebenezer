import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target, ShieldCheck, UserCheck } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  const { settings } = useCms();

  return (
    <>
      <SeoHead
        title={`About Us | ${settings.businessName}`}
        description={`Learn about ${settings.businessName} in Area 6, Lilongwe, Malawi, led by Executive Director ${settings.directorName}.`}
      />

      {/* Page Header */}
      <section className="bg-[#0B1D3A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
            About Ebenezer Investments
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Building Sustainable Enterprise & Skills Across Malawi
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {settings.aboutIntro}
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border border-slate-200 bg-[#F8F9FB]">
              <div className="w-10 h-10 rounded-lg bg-[#0B1D3A] flex items-center justify-center mb-5">
                <Compass className="w-5 h-5 text-[#C59B27]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B1D3A]">Our Vision</h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{settings.vision}</p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-200 bg-[#F8F9FB]">
              <div className="w-10 h-10 rounded-lg bg-[#0B1D3A] flex items-center justify-center mb-5">
                <Target className="w-5 h-5 text-[#C59B27]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B1D3A]">Our Mission</h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{settings.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-2">
              Guiding Principles
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
              Company Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {settings.values.map((val, idx) => (
              <div
                key={`${val}-${idx}`}
                className="p-6 rounded-xl border border-slate-200 bg-white flex items-start gap-4"
              >
                <ShieldCheck className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-400 tabular-nums mb-1">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="font-display text-base font-semibold text-[#0B1D3A]">{val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Leadership & Company History */}
      <section className="py-16 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Leadership */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-8 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-4">
                    Leadership
                  </p>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-xl bg-[#0B1D3A] text-[#C59B27] flex items-center justify-center shrink-0">
                      <UserCheck className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#0B1D3A]">
                        {settings.directorName}
                      </h2>
                      <p className="text-sm font-medium text-[#A98218]">{settings.directorTitle}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{settings.directorNote}</p>
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500">
                  Office Location: {settings.officeAddress}
                </div>
              </div>
            </div>

            {/* Company History */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-2xl p-8 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-3">
                    Background
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#0B1D3A] mb-4">
                    Company History & Operating Model
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed whitespace-pre-line">
                    {settings.historySummary}
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] text-white text-sm font-semibold rounded-lg hover:bg-[#132C54] transition-colors"
                  >
                    Explore Our Services
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 text-[#0B1D3A] text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Contact Office
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
